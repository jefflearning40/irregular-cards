"use strict";

const crypto =
    require("crypto");


/* ==========================================================
   CLÉ DE CHIFFREMENT
========================================================== */

function getLicenseEncryptionKey()
{
    const secret =
        process.env.TOTP_ENCRYPTION_KEY;


    if (
        !secret ||
        !/^[a-fA-F0-9]{64}$/.test(secret)
    )
    {
        throw new Error(
            "Clé de chiffrement non configurée."
        );
    }


    return crypto
        .createHmac(
            "sha256",
            Buffer.from(secret, "hex")
        )
        .update("irregular-cards:license-key:v1")
        .digest();
}


/* ==========================================================
   GÉNÉRATION D'UNE CLÉ DE LICENCE
========================================================== */

function generateLicenseKey()
{
    const alphabet =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";


    let key =
        "";


    for (let index = 0; index < 16; index++)
    {
        key += alphabet[
            crypto.randomInt(alphabet.length)
        ];
    }


    return key.match(/.{4}/g).join("-");
}


/* ==========================================================
   HASH DE LA CLÉ
========================================================== */

function hashLicenseKey(key)
{
    return crypto
        .createHash("sha256")
        .update(key.trim().toUpperCase())
        .digest("hex");
}


/* ==========================================================
   CHIFFREMENT DE LA CLÉ
========================================================== */

function encryptLicenseKey(key)
{
    const iv =
        crypto.randomBytes(12);


    const cipher =
        crypto.createCipheriv(
            "aes-256-gcm",
            getLicenseEncryptionKey(),
            iv
        );


    const encrypted =
        Buffer.concat([
            cipher.update(key, "utf8"),
            cipher.final()
        ]);


    const tag =
        cipher.getAuthTag();


    return [
        iv.toString("hex"),
        tag.toString("hex"),
        encrypted.toString("hex")
    ].join(":");
}


/* ==========================================================
   DÉCHIFFREMENT DE LA CLÉ
========================================================== */

function decryptLicenseKey(value)
{
    if (!value)
    {
        return null;
    }


    const [iv, tag, encrypted] =
        value.split(":");


    const decipher =
        crypto.createDecipheriv(
            "aes-256-gcm",
            getLicenseEncryptionKey(),
            Buffer.from(iv, "hex")
        );


    decipher.setAuthTag(
        Buffer.from(tag, "hex")
    );


    return Buffer.concat([
        decipher.update(
            Buffer.from(encrypted, "hex")
        ),
        decipher.final()
    ]).toString("utf8");
}


/* ==========================================================
   EXPORTS
========================================================== */

module.exports = {
    generateLicenseKey,
    hashLicenseKey,
    encryptLicenseKey,
    decryptLicenseKey
};