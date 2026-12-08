"use strict";

/* ==========================================================
   IMPORTS
========================================================== */

const crypto = require("node:crypto");
const bcrypt = require("bcrypt");
const qrcode = require("qrcode");
const nodemailer = require("nodemailer");

const database = require("../database");

const {
    encryptSecret,
    decryptSecret,
    generateTotpSecret,
    verifyTotpCounter,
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
            "TOTP_ENCRYPTION_KEY invalide."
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
    const connection =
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

            throw rollbackError;
        }

        throw error;
    }
    finally
    {
        connection.release();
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
   RÉCUPÉRATION DE LA CONFIGURATION TOTP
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
    await checkChallengeLimit(
        connection,
        adminId
    );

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