"use strict";

/* ==========================================================
   IMPORTS
========================================================== */

const crypto = require("node:crypto");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

const database = require("../database");

const {
    generateEmailCode
} = require("./two-factor");

/* ==========================================================
   CONFIGURATION DE SÉCURITÉ
========================================================== */

const CHALLENGE_DURATION = 5 * 60 * 1000;

const MAX_ATTEMPTS = 5;

const BLOCK_DURATION_MINUTES = 15;

const MAX_CHALLENGES_PER_10_MINUTES = 5;

/* ==========================================================
   CONFIGURATION E-MAIL
========================================================== */

const mailTransporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,

    port: Number(
        process.env.MAIL_PORT || 587
    ),

    secure:
        Number(process.env.MAIL_PORT) === 465,

    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD
    }
});

/* ==========================================================
   GÉNÉRATION D'UN TOKEN ALÉATOIRE
========================================================== */

function generateToken()
{
    return crypto
        .randomBytes(32)
        .toString("hex");
}

/* ==========================================================
   HASH SHA-256 DES TOKENS
========================================================== */

function hashToken(token)
{
    return crypto
        .createHash("sha256")
        .update(String(token))
        .digest("hex");
}

/* ==========================================================
   CLÉ INDÉPENDANTE DES DÉFIS DE LICENCE
========================================================== */

function getChallengeKey()
{
    const key =
        process.env.TOTP_ENCRYPTION_KEY;

    if (!/^[a-f0-9]{64}$/i.test(key || ""))
    {
        throw new Error(
            "Clé de sécurité invalide."
        );
    }

    return crypto
        .createHmac(
            "sha256",
            Buffer.from(key, "hex")
        )
        .update(
            "irregular-cards:license-security:v1"
        )
        .digest();
}

/* ==========================================================
   HASH DES CODES DE VÉRIFICATION
========================================================== */

function hashVerificationCode(code, tokenHash)
{
    return crypto
        .createHmac(
            "sha256",
            getChallengeKey()
        )
        .update(
            `${tokenHash}:${String(code)}`
        )
        .digest("hex");
}

/* ==========================================================
   COMPARAISON SÉCURISÉE DES HASH
========================================================== */

function compareHashes(actual, expected)
{
    if (
        typeof actual !== "string" ||
        typeof expected !== "string" ||
        !/^[a-f0-9]{64}$/i.test(actual) ||
        !/^[a-f0-9]{64}$/i.test(expected)
    )
    {
        return false;
    }

    return crypto.timingSafeEqual(
        Buffer.from(actual, "hex"),
        Buffer.from(expected, "hex")
    );
}

/* ==========================================================
   IDENTIFICATION DE LA SESSION ADMINISTRATEUR
========================================================== */

function getSessionHash(request)
{
    const authorization =
        request.headers.authorization;

    if (
        !authorization ||
        !/^Bearer\s+\S+$/i.test(authorization)
    )
    {
        throw new Error(
            "Session administrateur invalide."
        );
    }

    const token =
        authorization.split(/\s+/)[1];

    return hashToken(token);
}

/* ==========================================================
   ERREURS DE SÉCURITÉ
========================================================== */

function securityError(message, status)
{
    const error = new Error(message);

    error.status = status;

    return error;
}

/* ==========================================================
   GESTION DES TRANSACTIONS MYSQL
========================================================== */

async function withTransaction(callback)
{
    let connection =
        await database.promise().getConnection();

    try
    {
        await connection.beginTransaction();

        const result =
            await callback(connection);

        await connection.commit();

        return result;
    }
    catch (error)
    {
        try
        {
            await connection.rollback();
        }
        catch (rollbackError)
        {
            connection.destroy();

            connection = null;

            throw rollbackError;
        }

        throw error;
    }
    finally
    {
        if (connection)
        {
            connection.release();
        }
    }
}

/* ==========================================================
   VERROUILLAGE DU COMPTE ADMINISTRATEUR
========================================================== */

async function lockAdministrator(connection, adminId)
{
    const [rows] = await connection.query(
        `
            SELECT
                id,
                nom,
                prenom,
                email,
                mot_de_passe

            FROM administrateur

            WHERE id = ?

            FOR UPDATE
        `,
        [adminId]
    );

    if (rows.length === 0)
    {
        throw securityError(
            "Administrateur introuvable.",
            403
        );
    }

    return rows[0];
}

/* ==========================================================
   RÉCUPÉRATION DE LA CONFIGURATION DE SÉCURITÉ
========================================================== */

async function getSecurityConfiguration(
    connection,
    adminId
)
{
    const [rows] = await connection.query(
        `
            SELECT *,
                (
                    date_blocage_jusqua IS NOT NULL
                    AND date_blocage_jusqua > NOW()
                ) AS est_bloque

            FROM securite_licence_admin

            WHERE administrateur_id = ?

            FOR UPDATE
        `,
        [adminId]
    );

    return rows[0] || null;
}

/* ==========================================================
   LIMITATION DES DEMANDES DE DÉFIS
========================================================== */

async function checkChallengeLimit(
    connection,
    adminId
)
{
    const [rows] = await connection.query(
        `
            SELECT COUNT(*) AS total

            FROM defi_securite_licence

            WHERE administrateur_id = ?

              AND type_defi IN (
                  'configuration_email',
                  'generation_email'
              )

              AND date_creation >
                  DATE_SUB(NOW(), INTERVAL 10 MINUTE)
        `,
        [adminId]
    );

    if (
        Number(rows[0].total) >=
        MAX_CHALLENGES_PER_10_MINUTES
    )
    {
        throw securityError(
            "Trop de demandes de sécurité. Réessaie plus tard.",
            429
        );
    }
}

/* ==========================================================
   INVALIDATION DES ANCIENS DÉFIS
========================================================== */

async function invalidateChallenges(
    connection,
    adminId,
    challengeType
)
{
    await connection.query(
        `
            UPDATE defi_securite_licence

            SET date_utilisation = NOW()

            WHERE administrateur_id = ?
              AND type_defi = ?
              AND date_utilisation IS NULL
        `,
        [
            adminId,
            challengeType
        ]
    );
}

/* ==========================================================
   CRÉATION D'UN DÉFI DE SÉCURITÉ
========================================================== */

async function createChallenge(
    connection,
    adminId,
    sessionHash,
    challengeType,
    code = null,
    operationData = null
)
{
    if (challengeType !== "generation")
    {
        await checkChallengeLimit(
            connection,
            adminId
        );
    }

    await invalidateChallenges(
        connection,
        adminId,
        challengeType
    );

    const token = generateToken();

    const tokenHash = hashToken(token);

    const codeHash =
        code === null
            ? null
            : hashVerificationCode(
                code,
                tokenHash
            );

    const expiration = new Date(
        Date.now() + CHALLENGE_DURATION
    );

    const [result] = await connection.query(
        `
            INSERT INTO defi_securite_licence
            (
                administrateur_id,
                type_defi,
                token_hash,
                session_hash,
                code_hash,
                donnees_operation,
                date_expiration
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
        [
            adminId,
            challengeType,
            tokenHash,
            sessionHash,
            codeHash,
            operationData === null
                ? null
                : JSON.stringify(operationData),
            expiration
        ]
    );

    return {
        id: result.insertId,
        token: token
    };
}

/* ==========================================================
   RÉCUPÉRATION D'UN DÉFI VALIDE
========================================================== */

async function getChallenge(
    connection,
    adminId,
    sessionHash,
    challengeType,
    token
)
{
    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/i.test(token)
    )
    {
        throw securityError(
            "Défi de sécurité invalide.",
            401
        );
    }

    const [rows] = await connection.query(
        `
            SELECT *

            FROM defi_securite_licence

            WHERE administrateur_id = ?
              AND session_hash = ?
              AND type_defi = ?
              AND token_hash = ?
              AND date_utilisation IS NULL
              AND date_expiration > NOW()
              AND nombre_tentatives < ?

            FOR UPDATE
        `,
        [
            adminId,
            sessionHash,
            challengeType,
            hashToken(token),
            MAX_ATTEMPTS
        ]
    );

    if (rows.length === 0)
    {
        throw securityError(
            "Défi invalide, expiré ou déjà utilisé.",
            401
        );
    }

    return rows[0];
}

/* ==========================================================
   ENREGISTREMENT D'UNE TENTATIVE
========================================================== */

async function incrementChallengeAttempts(
    connection,
    challengeId
)
{
    const [result] = await connection.query(
        `
            UPDATE defi_securite_licence

            SET nombre_tentatives =
                nombre_tentatives + 1

            WHERE id = ?
              AND date_utilisation IS NULL
              AND date_expiration > NOW()
              AND nombre_tentatives < ?
        `,
        [
            challengeId,
            MAX_ATTEMPTS
        ]
    );

    return result.affectedRows === 1;
}

/* ==========================================================
   CONSOMMATION D'UN DÉFI
========================================================== */

async function consumeChallenge(
    connection,
    challengeId
)
{
    const [result] = await connection.query(
        `
            UPDATE defi_securite_licence

            SET date_utilisation = NOW()

            WHERE id = ?
              AND date_utilisation IS NULL
              AND date_expiration > NOW()
              AND nombre_tentatives <= ?
        `,
        [
            challengeId,
            MAX_ATTEMPTS
        ]
    );

    if (result.affectedRows !== 1)
    {
        throw securityError(
            "Défi déjà utilisé ou expiré.",
            401
        );
    }
}

/* ==========================================================
   ENVOI DU CODE DE CONFIGURATION PAR E-MAIL
========================================================== */

async function sendConfigurationEmail(email, code)
{
    await mailTransporter.sendMail({
        from: process.env.MAIL_FROM,

        to: email,

        subject:
            "Irregular Cards - Sécurisation des licences",

        text:
            "Une demande de configuration de la sécurité par e-mail " +
            "pour la génération des licences a été effectuée.\n\n" +

            `Votre code de sécurité est : ${code}\n\n` +

            "Ce code est valable pendant 5 minutes.\n\n" +

            "Si vous n'êtes pas à l'origine de cette demande, " +
            "ne communiquez pas ce code et vérifiez " +
            "la sécurité de votre compte."
    });
}

/* ==========================================================
   INITIALISATION DE LA CONFIGURATION DE SÉCURITÉ
========================================================== */

async function initializeSecurityConfiguration(
    connection,
    adminId
)
{
    let configuration =
        await getSecurityConfiguration(
            connection,
            adminId
        );

    if (!configuration)
    {
        await connection.query(
            `
                INSERT INTO securite_licence_admin
                (
                    administrateur_id,
                    secret_chiffre,
                    est_active,
                    nombre_tentatives
                )
                VALUES (?, '', 0, 0)
            `,
            [adminId]
        );

        configuration =
            await getSecurityConfiguration(
                connection,
                adminId
            );
    }

    return configuration;
}

/* ==========================================================
   VÉRIFICATION DU BLOCAGE DE SÉCURITÉ
========================================================== */

function checkSecurityBlock(configuration)
{
    if (configuration.est_bloque)
    {
        throw securityError(
            "Trop de tentatives. Réessaie dans 15 minutes.",
            429
        );
    }
}

/* ==========================================================
   EMPREINTE DES IDENTIFIANTS ADMINISTRATEUR
========================================================== */

function getAdministratorFingerprint(admin)
{
    return crypto
        .createHmac(
            "sha256",
            getChallengeKey()
        )
        .update(
            JSON.stringify([
                admin.id,
                admin.email,
                admin.mot_de_passe
            ])
        )
        .digest("hex");
}

/* ==========================================================
   VÉRIFICATION DES IDENTIFIANTS DU DÉFI
========================================================== */

function verifyAdministratorFingerprint(
    admin,
    challenge
)
{
    const data =
        typeof challenge.donnees_operation === "string"
            ? JSON.parse(challenge.donnees_operation)
            : challenge.donnees_operation;

    if (
        !data ||
        !compareHashes(
            getAdministratorFingerprint(admin),
            data.administrator_fingerprint
        )
    )
    {
        throw securityError(
            "Les identifiants administrateur ont changé. Recommence la demande de sécurité.",
            403
        );
    }
}

/* ==========================================================
   ENREGISTREMENT DES ÉCHECS DE SÉCURITÉ
========================================================== */

async function registerSecurityFailure(
    connection,
    adminId
)
{
    const configuration =
        await initializeSecurityConfiguration(
            connection,
            adminId
        );

    checkSecurityBlock(configuration);

    const previousAttempts =
        configuration.date_blocage_jusqua !== null
            ? 0
            : Number(configuration.nombre_tentatives);

    const attempts =
        previousAttempts + 1;

    const mustBlock =
        attempts >= MAX_ATTEMPTS;

    await connection.query(
        `
            UPDATE securite_licence_admin

            SET nombre_tentatives = ?,

                date_blocage_jusqua =
                    CASE
                        WHEN ? = 1
                        THEN DATE_ADD(
                            NOW(),
                            INTERVAL ? MINUTE
                        )
                        ELSE NULL
                    END

            WHERE administrateur_id = ?
        `,
        [
            attempts,
            mustBlock ? 1 : 0,
            BLOCK_DURATION_MINUTES,
            adminId
        ]
    );

    if (mustBlock)
    {
        await invalidateChallenges(
            connection,
            adminId,
            "configuration_email"
        );

        await invalidateChallenges(
            connection,
            adminId,
            "configuration_totp"
        );

        await invalidateChallenges(
            connection,
            adminId,
            "generation_email"
        );

        await invalidateChallenges(
            connection,
            adminId,
            "generation"
        );
    }

    return mustBlock;
}

/* ==========================================================
   DÉMARRAGE DE LA CONFIGURATION DE SÉCURITÉ PAR E-MAIL
========================================================== */

async function beginLicenseSecurityConfiguration(request)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const password =
        request.body?.mot_de_passe;

    if (
        typeof password !== "string" ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72
    )
    {
        throw securityError(
            "Mot de passe invalide.",
            400
        );
    }

    const result = await withTransaction(
        async (connection) =>
        {
            const admin =
                await lockAdministrator(
                    connection,
                    adminId
                );

            const configuration =
                await initializeSecurityConfiguration(
                    connection,
                    adminId
                );

            if (configuration.est_active)
            {
                throw securityError(
                    "La sécurité des licences est déjà active.",
                    409
                );
            }

            checkSecurityBlock(configuration);

            await checkChallengeLimit(
                connection,
                adminId
            );

            const passwordIsValid =
                await bcrypt.compare(
                    password,
                    admin.mot_de_passe
                );

            if (!passwordIsValid)
            {
                const blocked =
                    await registerSecurityFailure(
                        connection,
                        adminId
                    );

                return {
                    passwordIsValid: false,
                    blocked: blocked
                };
            }

            await invalidateChallenges(
                connection,
                adminId,
                "configuration_totp"
            );

            await connection.query(
                `
                    UPDATE securite_licence_admin

                    SET secret_chiffre = '',
                        dernier_compteur_totp = NULL

                    WHERE administrateur_id = ?
                      AND est_active = 0
                `,
                [adminId]
            );

            const code =
                generateEmailCode();

            const challenge =
                await createChallenge(
                    connection,
                    adminId,
                    sessionHash,
                    "configuration_email",
                    code,
                    {
                        administrator_fingerprint:
                            getAdministratorFingerprint(admin)
                    }
                );

            return {
                passwordIsValid: true,
                email: admin.email,
                code: code,
                challenge: challenge
            };
        }
    );

    if (!result.passwordIsValid)
    {
        if (result.blocked)
        {
            throw securityError(
                "Trop de tentatives. Réessaie dans 15 minutes.",
                429
            );
        }

        throw securityError(
            "Mot de passe incorrect.",
            401
        );
    }

    try
    {
        await sendConfigurationEmail(
            result.email,
            result.code
        );
    }
    catch (error)
    {
        await withTransaction(
            async (connection) =>
            {
                await lockAdministrator(
                    connection,
                    adminId
                );

                await connection.query(
                    `
                        UPDATE defi_securite_licence

                        SET date_utilisation = NOW()

                        WHERE id = ?
                          AND administrateur_id = ?
                          AND date_utilisation IS NULL
                    `,
                    [
                        result.challenge.id,
                        adminId
                    ]
                );
            }
        );

        throw securityError(
            "Impossible d'envoyer le code de sécurité.",
            503
        );
    }

    return {
        message:
            "Un code de sécurité a été envoyé par e-mail.",

        challenge_token:
            result.challenge.token,

        expires_in: 300
    };
}

/* ==========================================================
   VÉRIFICATION DU CODE E-MAIL DE CONFIGURATION
========================================================== */

async function verifyLicenseConfigurationEmail(request)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const token =
        request.body?.challenge_token;

    const code = String(
        request.body?.code || ""
    ).trim();

    if (!/^\d{6}$/.test(code))
    {
        throw securityError(
            "Le code doit contenir 6 chiffres.",
            400
        );
    }

    const result = await withTransaction(
        async (connection) =>
        {
            const admin =
                await lockAdministrator(
                    connection,
                    adminId
                );

            const configuration =
                await getSecurityConfiguration(
                    connection,
                    adminId
                );

            if (!configuration)
            {
                throw securityError(
                    "Configuration de sécurité introuvable.",
                    404
                );
            }

            if (configuration.est_active)
            {
                throw securityError(
                    "La sécurité des licences est déjà active.",
                    409
                );
            }

            checkSecurityBlock(configuration);

            const challenge =
                await getChallenge(
                    connection,
                    adminId,
                    sessionHash,
                    "configuration_email",
                    token
                );

            verifyAdministratorFingerprint(
                admin,
                challenge
            );

            const attemptRegistered =
                await incrementChallengeAttempts(
                    connection,
                    challenge.id
                );

            if (!attemptRegistered)
            {
                throw securityError(
                    "Nombre maximal de tentatives atteint.",
                    429
                );
            }

            const actualHash =
                hashVerificationCode(
                    code,
                    challenge.token_hash
                );

            const codeIsValid =
                compareHashes(
                    actualHash,
                    challenge.code_hash
                );

            if (!codeIsValid)
            {
                const blocked =
                    await registerSecurityFailure(
                        connection,
                        adminId
                    );

                return {
                    valid: false,
                    blocked: blocked
                };
            }

            await consumeChallenge(
                connection,
                challenge.id
            );

            await connection.query(
                `
                    UPDATE securite_licence_admin

                    SET est_active = 1,
                        secret_chiffre = '',
                        nombre_tentatives = 0,
                        date_blocage_jusqua = NULL,
                        dernier_compteur_totp = NULL,
                        date_activation = NOW()

                    WHERE administrateur_id = ?
                `,
                [adminId]
            );

            await invalidateChallenges(
                connection,
                adminId,
                "configuration_email"
            );

            await invalidateChallenges(
                connection,
                adminId,
                "configuration_totp"
            );

            return {
                valid: true
            };
        }
    );

    if (!result.valid)
    {
        if (result.blocked)
        {
            throw securityError(
                "Trop de tentatives. Réessaie dans 15 minutes.",
                429
            );
        }

        throw securityError(
            "Code de sécurité incorrect.",
            401
        );
    }

    return {
        message:
            "La sécurité des licences par e-mail est maintenant active.",

        method: "email",

        est_active: true
    };
}



/* ==========================================================
   ÉTAT DE LA PROTECTION DES LICENCES
========================================================== */

async function getLicenseSecurityStatus(request)
{
    const adminId = request.user.id;

    const [rows] = await database.promise().query(
        `
            SELECT
                est_active,
                date_activation,
                date_blocage_jusqua,

                (
                    date_blocage_jusqua IS NOT NULL
                    AND date_blocage_jusqua > NOW()
                ) AS est_bloque

            FROM securite_licence_admin

            WHERE administrateur_id = ?
        `,
        [adminId]
    );

    const configuration = rows[0];

    return {
        est_active:
            Boolean(configuration?.est_active),

        est_bloque:
            Boolean(configuration?.est_bloque),

        date_activation:
            configuration?.date_activation || null,

        date_blocage_jusqua:
            configuration?.date_blocage_jusqua || null
    };
}

/* ==========================================================
   VALIDATION DES DONNÉES DE GÉNÉRATION
========================================================== */

function validateGenerationData(data)
{
    const {
        produit_id,
        professeur_id,
        type_licence = "eleve",
        quantite,
        periodicite
    } = data || {};

    if (
        !Number.isInteger(produit_id) ||
        produit_id <= 0 ||
        !Number.isInteger(professeur_id) ||
        professeur_id <= 0
    )
    {
        throw securityError(
            "Produit ou professeur invalide.",
            400
        );
    }

    if (
        !["eleve", "pro"].includes(type_licence)
    )
    {
        throw securityError(
            "Le type de licence doit être eleve ou pro.",
            400
        );
    }

    if (
        !Number.isInteger(quantite) ||
        quantite < 1 ||
        quantite > 100
    )
    {
        throw securityError(
            "Le nombre de licences doit être compris entre 1 et 100.",
            400
        );
    }

    if (
        !["mensuelle", "annuelle"].includes(periodicite)
    )
    {
        throw securityError(
            "La périodicité doit être mensuelle ou annuelle.",
            400
        );
    }

    return {
        produit_id,
        professeur_id,
        type_licence,
        quantite,
        periodicite
    };
}

/* ==========================================================
   DEMANDE DU CODE E-MAIL DE GÉNÉRATION DES LICENCES
========================================================== */

async function requestLicenseGenerationEmail(request)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const operationData =
        validateGenerationData(
            request.body
        );

    const result = await withTransaction(
        async (connection) =>
        {
            const admin =
                await lockAdministrator(
                    connection,
                    adminId
                );

            const configuration =
                await getSecurityConfiguration(
                    connection,
                    adminId
                );

            if (
                !configuration ||
                !configuration.est_active
            )
            {
                throw securityError(
                    "La sécurité des licences doit être activée.",
                    403
                );
            }

            checkSecurityBlock(configuration);

            await checkChallengeLimit(
                connection,
                adminId
            );

            await invalidateChallenges(
                connection,
                adminId,
                "generation"
            );

            const code =
                generateEmailCode();

            const challenge =
                await createChallenge(
                    connection,
                    adminId,
                    sessionHash,
                    "generation_email",
                    code,
                    {
                        ...operationData,

                        administrator_fingerprint:
                            getAdministratorFingerprint(admin)
                    }
                );

            return {
                email: admin.email,
                code: code,
                challenge: challenge
            };
        }
    );

    try
    {
        await mailTransporter.sendMail({
            from: process.env.MAIL_FROM,

            to: result.email,

            subject:
                "Irregular Cards - Code de génération des licences",

            text:
                "Une demande de génération de licences " +
                "a été effectuée.\n\n" +

                `Votre code de sécurité est : ${result.code}\n\n` +

                `Type de licence : ${operationData.type_licence === "pro" ? "PRO" : "ÉLÈVE"}\n` +

                `Nombre de licences : ${operationData.quantite}\n` +

                `Périodicité : ${operationData.periodicite}\n\n` +

                "Ce code est valable pendant 5 minutes " +
                "et ne peut être utilisé qu'une seule fois.\n\n" +

                "Si vous n'êtes pas à l'origine de cette demande, " +
                "ne communiquez pas ce code et vérifiez " +
                "la sécurité de votre compte."
        });
    }
    catch (error)
    {
        await withTransaction(
            async (connection) =>
            {
                await lockAdministrator(
                    connection,
                    adminId
                );

                await connection.query(
                    `
                        UPDATE defi_securite_licence

                        SET date_utilisation = NOW()

                        WHERE id = ?
                          AND administrateur_id = ?
                          AND date_utilisation IS NULL
                    `,
                    [
                        result.challenge.id,
                        adminId
                    ]
                );
            }
        );

        throw securityError(
            "Impossible d'envoyer le code de sécurité.",
            503
        );
    }

    return {
        message:
            "Un code de sécurité a été envoyé par e-mail.",

        challenge_token:
            result.challenge.token,

        expires_in: 300
    };
}

/* ==========================================================
   AUTORISATION DE GÉNÉRATION DES LICENCES
========================================================== */

async function authorizeLicenseGeneration(request)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const operationData =
        validateGenerationData(
            request.body
        );

    const token =
        request.body?.challenge_token;

    const code = String(
        request.body?.code || ""
    ).trim();

    if (!/^\d{6}$/.test(code))
    {
        throw securityError(
            "Le code doit contenir 6 chiffres.",
            400
        );
    }

    const result = await withTransaction(
        async (connection) =>
        {
            const admin =
                await lockAdministrator(
                    connection,
                    adminId
                );

            const configuration =
                await getSecurityConfiguration(
                    connection,
                    adminId
                );

            if (
                !configuration ||
                !configuration.est_active
            )
            {
                throw securityError(
                    "La sécurité des licences doit être activée.",
                    403
                );
            }

            checkSecurityBlock(configuration);

            const challenge =
                await getChallenge(
                    connection,
                    adminId,
                    sessionHash,
                    "generation_email",
                    token
                );

            verifyAdministratorFingerprint(
                admin,
                challenge
            );

            const storedData =
                typeof challenge.donnees_operation === "string"
                    ? JSON.parse(challenge.donnees_operation)
                    : challenge.donnees_operation;

            if (
                !storedData ||

                storedData.produit_id !==
                    operationData.produit_id ||

                storedData.professeur_id !==
                    operationData.professeur_id ||

                storedData.type_licence !==
                    operationData.type_licence ||

                storedData.quantite !==
                    operationData.quantite ||

                storedData.periodicite !==
                    operationData.periodicite
            )
            {
                throw securityError(
                    "Les paramètres de génération ont été modifiés.",
                    403
                );
            }

            const attemptRegistered =
                await incrementChallengeAttempts(
                    connection,
                    challenge.id
                );

            if (!attemptRegistered)
            {
                throw securityError(
                    "Nombre maximal de tentatives atteint.",
                    429
                );
            }

            const actualHash =
                hashVerificationCode(
                    code,
                    challenge.token_hash
                );

            const codeIsValid =
                compareHashes(
                    actualHash,
                    challenge.code_hash
                );

            if (!codeIsValid)
            {
                const blocked =
                    await registerSecurityFailure(
                        connection,
                        adminId
                    );

                return {
                    valid: false,
                    blocked: blocked
                };
            }

            await consumeChallenge(
                connection,
                challenge.id
            );

            await connection.query(
                `
                    UPDATE securite_licence_admin

                    SET nombre_tentatives = 0,
                        date_blocage_jusqua = NULL

                    WHERE administrateur_id = ?
                `,
                [adminId]
            );

            const authorization =
                await createChallenge(
                    connection,
                    adminId,
                    sessionHash,
                    "generation",
                    null,
                    {
                        ...operationData,

                        administrator_fingerprint:
                            getAdministratorFingerprint(admin)
                    }
                );

            return {
                valid: true,

                authorization_token:
                    authorization.token
            };
        }
    );

    if (!result.valid)
    {
        if (result.blocked)
        {
            throw securityError(
                "Trop de tentatives. Réessaie dans 15 minutes.",
                429
            );
        }

        throw securityError(
            "Code de sécurité incorrect.",
            401
        );
    }

    return {
        message:
            "Génération des licences autorisée.",

        authorization_token:
            result.authorization_token,

        expires_in: 300
    };
}

/* ==========================================================
   CONSOMMATION DE L'AUTORISATION DE GÉNÉRATION
========================================================== */

async function consumeLicenseGenerationAuthorization(
    connection,
    request
)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const token =
        request.body?.authorization_token;

    const operationData =
        validateGenerationData(
            request.body
        );

    const admin =
        await lockAdministrator(
            connection,
            adminId
        );

    const configuration =
        await getSecurityConfiguration(
            connection,
            adminId
        );

    if (
        !configuration ||
        !configuration.est_active ||
        configuration.est_bloque
    )
    {
        throw securityError(
            "La génération des licences n'est pas autorisée.",
            403
        );
    }

    const challenge = await getChallenge(
        connection,
        adminId,
        sessionHash,
        "generation",
        token
    );

    verifyAdministratorFingerprint(
        admin,
        challenge
    );

    const storedData =
        typeof challenge.donnees_operation === "string"
            ? JSON.parse(challenge.donnees_operation)
            : challenge.donnees_operation;

    if (
        !storedData ||

        storedData.produit_id !==
            operationData.produit_id ||

        storedData.professeur_id !==
            operationData.professeur_id ||

        storedData.type_licence !==
            operationData.type_licence ||

        storedData.quantite !==
            operationData.quantite ||

        storedData.periodicite !==
            operationData.periodicite
    )
    {
        throw securityError(
            "Les paramètres de génération ont été modifiés.",
            403
        );
    }

    await consumeChallenge(
        connection,
        challenge.id
    );

    return operationData;
}

/* ==========================================================
   NOTIFICATION DE GÉNÉRATION DES LICENCES
========================================================== */

async function sendLicenseGenerationNotification(
    adminId,
    generationData
)
{
    const [rows] = await database.promise().query(
        `
            SELECT
                nom,
                prenom,
                email

            FROM administrateur

            WHERE id = ?
        `,
        [adminId]
    );

    if (rows.length === 0)
    {
        throw new Error(
            "Administrateur introuvable."
        );
    }

    const admin = rows[0];

    await mailTransporter.sendMail({
        from: process.env.MAIL_FROM,

        to: admin.email,

        subject:
            "Irregular Cards - Génération de licences",

        text:
            `Bonjour ${admin.prenom} ${admin.nom},\n\n` +

            "Une génération administrative de licences " +
            "vient d'être effectuée.\n\n" +

            `Produit : ${generationData.produit.nom}\n` +

            `Professeur : ${generationData.professeur.prenom} ` +
            `${generationData.professeur.nom}\n` +

            `Type de licence : ${generationData.type_licence === "pro" ? "PRO" : "ÉLÈVE"}\n` +

            `Nombre de licences : ${generationData.nombre_licences}\n` +

            `Périodicité : ${generationData.periodicite}\n` +

            `Identifiants des licences : ${generationData.licences.join(", ")}\n\n` +

            `Date : ${new Date().toISOString()}\n\n` +

            "Cette opération a été autorisée par un code de sécurité reçu par e-mail.\n\n" +

            "Si vous n'êtes pas à l'origine de cette opération, " +
            "vérifiez immédiatement la sécurité de votre compte."
    });
}

/* ==========================================================
   EXPORTS
========================================================== */

module.exports = {
    beginLicenseSecurityConfiguration,
    verifyLicenseConfigurationEmail,
    getLicenseSecurityStatus,
    requestLicenseGenerationEmail,
    authorizeLicenseGeneration,
    consumeLicenseGenerationAuthorization,
    sendLicenseGenerationNotification
};