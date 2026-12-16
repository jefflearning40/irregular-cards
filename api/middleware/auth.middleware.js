"use strict";


/* ==========================================================
   IMPORTS
========================================================== */

const jwt = require("jsonwebtoken");
const database = require("../database");


/* ==========================================================
   VÉRIFICATION DU TOKEN JWT
========================================================== */

async function verifyToken(
    request,
    response,
    next
)
{
    const authorizationHeader =
        request.headers.authorization;

    if (
        !authorizationHeader ||
        !/^Bearer\s+\S+$/i.test(authorizationHeader)
    )
    {
        return response.status(401).json({
            error: "Token manquant ou mal formé"
        });
    }

    const token =
        authorizationHeader.split(/\s+/)[1];

    let decoded;

    try
    {
        decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET,
                {
                    algorithms: ["HS256"]
                }
            );
    }
    catch (error)
    {
        return response.status(401).json({
            error: "Token invalide ou expiré"
        });
    }

    if (
        !decoded ||
        typeof decoded !== "object" ||
        !Number.isInteger(decoded.id) ||
        decoded.id <= 0 ||
        ![
            "eleve",
            "professeur",
            "administrateur"
        ].includes(decoded.role) ||
        (
            decoded.token_type !== undefined &&
            decoded.token_type !== "access"
        )
    )
    {
        return response.status(401).json({
            error: "Token non autorisé"
        });
    }


    /* ======================================================
       VÉRIFICATION DE LA SESSION ADMINISTRATEUR
    ====================================================== */

    if (decoded.role === "administrateur")
    {
        if (
            decoded.token_type !== "access" ||
            !Number.isInteger(decoded.version_session) ||
            decoded.version_session < 0
        )
        {
            return response.status(401).json({
                error: "Session administrateur invalide"
            });
        }

        try
        {
            const [rows] =
                await database.promise().query(
                    `SELECT version_session
                     FROM administrateur
                     WHERE id = ?
                     LIMIT 1`,
                    [decoded.id]
                );

            if (
                rows.length === 0 ||
                Number(rows[0].version_session) !==
                    decoded.version_session
            )
            {
                return response.status(401).json({
                    error:
                        "Session révoquée. Veuillez vous reconnecter."
                });
            }
        }
        catch (error)
        {
            console.error(
                "Erreur de vérification de session :",
                error.code || error.name
            );

            return response.status(503).json({
                error:
                    "Impossible de vérifier la session actuellement."
            });
        }
    }

    request.user =
        decoded;

    next();
}


/* ==========================================================
   AUTORISATION PROFESSEUR
========================================================== */

function requireProfessor(
    request,
    response,
    next
)
{
    if (
        !request.user ||
        request.user.role !== "professeur"
    )
    {
        return response.status(403).json({
            error: "Accès réservé aux professeurs"
        });
    }

    next();
}


/* ==========================================================
   AUTORISATION ÉLÈVE
========================================================== */

function requireStudent(
    request,
    response,
    next
)
{
    if (
        !request.user ||
        request.user.role !== "eleve"
    )
    {
        return response.status(403).json({
            error: "Accès réservé aux élèves"
        });
    }

    next();
}


/* ==========================================================
   AUTORISATION ADMINISTRATEUR
========================================================== */

function requireAdmin(
    request,
    response,
    next
)
{
    if (
        !request.user ||
        request.user.role !== "administrateur"
    )
    {
        return response.status(403).json({
            error: "Accès réservé aux administrateurs"
        });
    }

    next();
}


/* ==========================================================
   EXPORTS
========================================================== */

module.exports = {
    verifyToken,
    requireProfessor,
    requireStudent,
    requireAdmin
};