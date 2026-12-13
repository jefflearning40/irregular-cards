"use strict";

/* ==========================================================
   IMPORTS
========================================================== */

const crypto = require("node:crypto");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

const database = require("../database");

/* ==========================================================
   CONSTANTES DE SÉCURITÉ
========================================================== */

const MAX_ATTEMPTS = 5;
const BLOCK_DURATION_MINUTES = 15;
const CHALLENGE_DURATION_MINUTES = 5;

/* ==========================================================
   CONFIGURATION SMTP
========================================================== */

const mailTransporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,

    port: Number(process.env.MAIL_PORT || 587),

    secure: Number(process.env.MAIL_PORT) === 465,

    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD
    }
});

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
   CLÉ DE SÉCURITÉ
========================================================== */

function getSecurityKey()
{
    const key = process.env.TOTP_ENCRYPTION_KEY;

    if (!/^[a-f0-9]{64}$/i.test(key || ""))
    {
        throw new Error(
            "TOTP_ENCRYPTION_KEY invalide."
        );
    }

    return crypto
        .createHmac(
            "sha256",
            Buffer.from(key, "hex")
        )
        .update("irregular-cards:account-security:v1")
        .digest();
}

/* ==========================================================
   EMPREINTES CRYPTOGRAPHIQUES
========================================================== */

function hashValue(value)
{
    return crypto
        .createHmac(
            "sha256",
            getSecurityKey()
        )
        .update(String(value))
        .digest("hex");
}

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
   IDENTIFICATION DE LA SESSION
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
        throw securityError(
            "Session administrateur invalide.",
            401
        );
    }

    return hashValue(
        authorization.split(/\s+/)[1]
    );
}

/* ==========================================================
   EMPREINTE DE L'OPÉRATION
========================================================== */

function getOperationHash(admin, type, data)
{
    return hashValue(
        JSON.stringify([
            admin.id,
            admin.email,
            admin.mot_de_passe,
            type,
            data
        ])
    );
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
            "Compte administrateur introuvable.",
            404
        );
    }

    return rows[0];
}

/* ==========================================================
   INITIALISATION DE LA SÉCURITÉ DU COMPTE
========================================================== */

async function getAccountSecurity(connection, adminId)
{
    await connection.query(
        `
            INSERT INTO securite_compte_admin
            (
                administrateur_id
            )
            VALUES (?)

            ON DUPLICATE KEY UPDATE
                administrateur_id = administrateur_id
        `,
        [adminId]
    );

    const [rows] = await connection.query(
        `
            SELECT *,

                (
                    date_blocage_jusqua IS NOT NULL
                    AND date_blocage_jusqua > NOW()
                ) AS est_bloque,

                (
                    date_expiration IS NOT NULL
                    AND date_expiration > NOW()
                ) AS defi_valide,

                (
                    date_derniere_demande IS NOT NULL
                    AND date_derniere_demande >
                        DATE_SUB(NOW(), INTERVAL 60 SECOND)
                ) AS demande_recente

            FROM securite_compte_admin

            WHERE administrateur_id = ?

            FOR UPDATE
        `,
        [adminId]
    );

    return rows[0];
}

/* ==========================================================
   VÉRIFICATION DU BLOCAGE
========================================================== */

function checkSecurityBlock(security)
{
    if (security.est_bloque)
    {
        throw securityError(
            "Trop de tentatives. Réessaie dans 15 minutes.",
            429
        );
    }
}

/* ==========================================================
   INVALIDATION DU DÉFI
========================================================== */

async function invalidateAccountChallenge(
    connection,
    adminId
)
{
    await connection.query(
        `
            UPDATE securite_compte_admin

            SET token_hash = NULL,
                session_hash = NULL,
                code_hash = NULL,
                operation_hash = NULL,
                type_operation = NULL,
                date_expiration = NULL

            WHERE administrateur_id = ?
        `,
        [adminId]
    );
}

/* ==========================================================
   ENREGISTREMENT DES TENTATIVES INCORRECTES
========================================================== */

async function registerFailure(
    connection,
    adminId,
    security
)
{
    const previousAttempts =
        security.date_blocage_jusqua !== null
            ? 0
            : Number(security.nombre_tentatives);

    const attempts =
        previousAttempts + 1;

    const blocked =
        attempts >= MAX_ATTEMPTS;

    await connection.query(
        `
            UPDATE securite_compte_admin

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
            blocked ? 1 : 0,
            BLOCK_DURATION_MINUTES,
            adminId
        ]
    );

    if (blocked)
    {
        await invalidateAccountChallenge(
            connection,
            adminId
        );
    }

    return blocked;
}

/* ==========================================================
   ENVOI DU CODE DE CONFIRMATION
========================================================== */

async function sendAccountSecurityEmail(
    email,
    code,
    type
)
{
    const operation =
        type === "modification_email"
            ? "modification de votre adresse e-mail"
            : "modification de votre mot de passe";

    await mailTransporter.sendMail({
        from: process.env.MAIL_FROM,

        to: email,

        subject:
            "Irregular Cards - Sécurité de votre compte",

        text:
            `Une demande de ${operation} a été effectuée.\n\n` +

            `Votre code de confirmation est : ${code}\n\n` +

            "Ce code est valable pendant 5 minutes.\n\n" +

            "Si vous n'êtes pas à l'origine de cette demande, " +
            "ne communiquez pas ce code."
    });
}

/* ==========================================================
   CRÉATION DU DÉFI DE SÉCURITÉ
========================================================== */

async function beginAccountSecurity(
    request,
    type,
    data
)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const password =
        request.body?.mot_de_passe_actuel;

    if (
        ![
            "modification_email",
            "modification_mot_de_passe"
        ].includes(type)
    )
    {
        throw securityError(
            "Opération invalide.",
            400
        );
    }

    if (
        typeof password !== "string" ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72
    )
    {
        throw securityError(
            "Mot de passe actuel invalide.",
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

            const security =
                await getAccountSecurity(
                    connection,
                    adminId
                );

            checkSecurityBlock(security);

            if (security.demande_recente)
            {
                throw securityError(
                    "Attends 60 secondes avant une nouvelle demande.",
                    429
                );
            }

            const passwordValid =
                await bcrypt.compare(
                    password,
                    admin.mot_de_passe
                );

            if (!passwordValid)
            {
                const blocked =
                    await registerFailure(
                        connection,
                        adminId,
                        security
                    );

                return {
                    valid: false,
                    blocked
                };
            }

            const token =
                crypto.randomBytes(32).toString("hex");

            const code =
                String(
                    crypto.randomInt(0, 1000000)
                ).padStart(6, "0");

            const tokenHash =
                hashValue(token);

            const codeHash =
                hashValue(`${tokenHash}:${code}`);

            const operationHash =
                getOperationHash(
                    admin,
                    type,
                    data
                );

            await connection.query(
                `
                    UPDATE securite_compte_admin

                    SET token_hash = ?,
                        session_hash = ?,
                        code_hash = ?,
                        operation_hash = ?,
                        type_operation = ?,

                        date_expiration =
                            DATE_ADD(
                                NOW(),
                                INTERVAL ? MINUTE
                            ),

                        date_derniere_demande = NOW()

                    WHERE administrateur_id = ?
                `,
                [
                    tokenHash,
                    sessionHash,
                    codeHash,
                    operationHash,
                    type,
                    CHALLENGE_DURATION_MINUTES,
                    adminId
                ]
            );

            return {
                valid: true,
                email: admin.email,
                token,
                tokenHash,
                code
            };
        }
    );

    if (!result.valid)
    {
        throw securityError(
            result.blocked
                ? "Trop de tentatives. Réessaie dans 15 minutes."
                : "Mot de passe actuel incorrect.",
            result.blocked ? 429 : 401
        );
    }

    try
    {
        await sendAccountSecurityEmail(
            result.email,
            result.code,
            type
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

                const security =
                    await getAccountSecurity(
                        connection,
                        adminId
                    );

                if (
                    compareHashes(
                        security.token_hash,
                        result.tokenHash
                    )
                )
                {
                    await invalidateAccountChallenge(
                        connection,
                        adminId
                    );
                }
            }
        );

        throw securityError(
            "Impossible d'envoyer le code de confirmation.",
            503
        );
    }

    return {
        message:
            "Un code de confirmation a été envoyé à ton adresse e-mail actuelle.",

        challenge_token:
            result.token,

        expires_in: 300
    };
}

/* ==========================================================
   INVALIDATION DES DÉFIS DE SÉCURITÉ DES LICENCES
========================================================== */

async function invalidateLicenseChallenges(
    connection,
    adminId
)
{
    await connection.query(
        `
            UPDATE defi_securite_licence

            SET date_utilisation = NOW()

            WHERE administrateur_id = ?
              AND date_utilisation IS NULL
        `,
        [adminId]
    );
}

/* ==========================================================
   CONFIRMATION ET EXÉCUTION DE L'OPÉRATION
========================================================== */

async function confirmAccountSecurity(
    request,
    type,
    data,
    operation
)
{
    const adminId =
        request.user.id;

    const sessionHash =
        getSessionHash(request);

    const token =
        request.body?.challenge_token;

    const code =
        String(request.body?.code ?? "").trim();

    const password =
        request.body?.mot_de_passe_actuel;

    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/i.test(token) ||
        !/^\d{6}$/.test(code)
    )
    {
        throw securityError(
            "Code ou défi de sécurité invalide.",
            400
        );
    }

    if (
        typeof password !== "string" ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72
    )
    {
        throw securityError(
            "Mot de passe actuel invalide.",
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

            const security =
                await getAccountSecurity(
                    connection,
                    adminId
                );

            checkSecurityBlock(security);

            const tokenHash =
                hashValue(token);

            if (
                !security.defi_valide ||
                security.type_operation !== type ||
                !compareHashes(
                    security.token_hash,
                    tokenHash
                ) ||
                !compareHashes(
                    security.session_hash,
                    sessionHash
                )
            )
            {
                throw securityError(
                    "Défi de sécurité invalide ou expiré.",
                    401
                );
            }

            const operationHash =
                getOperationHash(
                    admin,
                    type,
                    data
                );

            if (
                !compareHashes(
                    security.operation_hash,
                    operationHash
                )
            )
            {
                throw securityError(
                    "Les paramètres de l'opération ont changé.",
                    403
                );
            }

            const passwordValid =
                await bcrypt.compare(
                    password,
                    admin.mot_de_passe
                );

            const codeValid =
                compareHashes(
                    security.code_hash,
                    hashValue(`${tokenHash}:${code}`)
                );

            if (!passwordValid || !codeValid)
            {
                const blocked =
                    await registerFailure(
                        connection,
                        adminId,
                        security
                    );

                return {
                    valid: false,
                    blocked
                };
            }

            const operationResult =
                await operation(
                    connection,
                    admin
                );

            await invalidateAccountChallenge(
                connection,
                adminId
            );

            await invalidateLicenseChallenges(
                connection,
                adminId
            );

            await connection.query(
                `
                    UPDATE securite_compte_admin

                    SET nombre_tentatives = 0,
                        date_blocage_jusqua = NULL

                    WHERE administrateur_id = ?
                `,
                [adminId]
            );

            return {
                valid: true,
                previousEmail: admin.email,
                operationResult
            };
        }
    );

    if (!result.valid)
    {
        throw securityError(
            result.blocked
                ? "Trop de tentatives. Réessaie dans 15 minutes."
                : "Mot de passe ou code de confirmation incorrect.",
            result.blocked ? 429 : 401
        );
    }

    let notificationEnvoyee = false;

    try
    {
        await mailTransporter.sendMail({
            from: process.env.MAIL_FROM,

            to: result.previousEmail,

            subject:
                "Irregular Cards - Modification de votre compte",

            text:
                "Une modification de sécurité de ton compte " +
                "administrateur vient d'être effectuée.\n\n" +

                `Opération : ${
                    type === "modification_email"
                        ? "Modification de l'adresse e-mail"
                        : "Modification du mot de passe"
                }\n\n` +

                `Date : ${new Date().toISOString()}\n\n` +

                "Si tu n'es pas à l'origine de cette opération, " +
                "vérifie immédiatement la sécurité de ton compte."
        });

        notificationEnvoyee = true;
    }
    catch (error)
    {
        console.error(
            "Échec de la notification de sécurité :",
            error.code || error.name
        );
    }

    return {
        ...result.operationResult,

        notification_email:
            notificationEnvoyee
    };
}

/* ==========================================================
   EXPORTS
========================================================== */

module.exports = {
    beginAccountSecurity,
    confirmAccountSecurity
};