"use strict";


/* ==========================================================
   IMPORTS
========================================================== */

const express = require("express");

const bcrypt = require("bcrypt");

const {
    verifyToken,
    requireProfessor,
    requireStudent
} = require("../middleware/auth.middleware");

const database = require("../database");

const {
    hashLicenseKey
} = require("../services/license-key");


/* ==========================================================
   ROUTER
========================================================== */

const router = express.Router();


/* ==========================================================
   VALIDATION DES DONNÉES
========================================================== */

function normalizeText(value)
{
    if (
        typeof value !==
        "string"
    )
    {
        return "";
    }


    return value
        .trim()
        .replace(
            /\s+/g,
            " "
        );
}


function normalizeEmail(value)
{
    if (
        typeof value !==
        "string"
    )
    {
        return "";
    }


    return value
        .trim()
        .toLowerCase();
}


function isValidName(value)
{
    if (
        value.length < 2 ||
        value.length > 50
    )
    {
        return false;
    }


    return /^[\p{L}\p{M}' -]+$/u.test(
        value
    );
}


function isValidEmail(value)
{
    if (
        value.length > 254
    )
    {
        return false;
    }


    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        value
    );
}


function isValidPassword(value)
{
    if (
        typeof value !==
        "string"
    )
    {
        return false;
    }


    if (
        value.length < 8 ||
        value.length > 72
    )
    {
        return false;
    }


    const hasLetter =
        /\p{L}/u.test(
            value
        );

    const hasNumber =
        /\d/.test(
            value
        );


    return (
        hasLetter &&
        hasNumber
    );
}


/* ==========================================================
   LISTE DES ÉLÈVES DU PROFESSEUR
========================================================== */

router.get(
    "/",
    verifyToken,
    requireProfessor,
    (request, response) =>
    {
        const professeurId =
            request.user.id;


        database.query(
            `
                SELECT
                    eleve.id,
                    eleve.professeur_id,
                    eleve.nom,
                    eleve.prenom,
                    eleve.email,
                    eleve.date_creation,

                    COUNT(
                        session_quiz.id
                    ) AS nombre_quiz,

                    ROUND(
                        COALESCE(
                            AVG(
                                CASE
                                    WHEN session_quiz.nombre_questions > 0
                                    THEN
                                        (
                                            session_quiz.score /
                                            session_quiz.nombre_questions
                                        ) * 100
                                    ELSE NULL
                                END
                            ),
                            0
                        ),
                        1
                    ) AS moyenne

                FROM eleve

                LEFT JOIN session_quiz
                    ON session_quiz.eleve_id =
                        eleve.id

                WHERE eleve.professeur_id = ?

                GROUP BY
                    eleve.id,
                    eleve.professeur_id,
                    eleve.nom,
                    eleve.prenom,
                    eleve.email,
                    eleve.date_creation

                ORDER BY
                    eleve.nom ASC,
                    eleve.prenom ASC
            `,
            [professeurId],
            (error, results) =>
            {
                if (error)
                {
                    console.error(
                        error
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                const students =
                    results.map(
                        (student) =>
                        {
                            return {
                                id:
                                    student.id,

                                professeur_id:
                                    student.professeur_id,

                                nom:
                                    student.nom,

                                prenom:
                                    student.prenom,

                                email:
                                    student.email,

                                date_creation:
                                    student.date_creation,

                                nombre_quiz:
                                    Number(
                                        student.nombre_quiz
                                    ),

                                moyenne:
                                    Number(
                                        student.moyenne
                                    )
                            };
                        }
                    );


                response.json(
                    students
                );
            }
        );
    }
);


/* ==========================================================
   AFFICHER UN ÉLÈVE
========================================================== */

router.get(
    "/:id",
    verifyToken,
    requireProfessor,
    (request, response) =>
    {
        const id =
            request.params.id;

        const professeurId =
            request.user.id;


        database.query(
            `
                SELECT
                    id,
                    professeur_id,
                    nom,
                    prenom,
                    email,
                    date_creation

                FROM eleve

                WHERE id = ?
                AND professeur_id = ?
            `,
            [
                id,
                professeurId
            ],
            (error, results) =>
            {
                if (error)
                {
                    console.error(
                        error
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    results.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Élève introuvable"
                    });

                    return;
                }


                response.json(
                    results[0]
                );
            }
        );
    }
);


/* ==========================================================
   CRÉATION D'UN ÉLÈVE
========================================================== */

router.post(
    "/",
    verifyToken,
    requireProfessor,
    async (request, response) =>
    {
        try
        {
            const professeurId =
                request.user.id;


            const nom =
                normalizeText(
                    request.body.nom
                );

            const prenom =
                normalizeText(
                    request.body.prenom
                );

            const email =
                normalizeEmail(
                    request.body.email
                );

            const motDePasse =
                request.body.mot_de_passe;


            /* ==============================================
               CHAMPS OBLIGATOIRES
            ============================================== */

            if (
                !nom ||
                !prenom ||
                !email ||
                !motDePasse
            )
            {
                response.status(400).json({
                    error:
                        "Tous les champs sont obligatoires"
                });

                return;
            }


            /* ==============================================
               NOM
            ============================================== */

            if (
                !isValidName(
                    nom
                )
            )
            {
                response.status(400).json({
                    error:
                        "Nom invalide"
                });

                return;
            }


            /* ==============================================
               PRÉNOM
            ============================================== */

            if (
                !isValidName(
                    prenom
                )
            )
            {
                response.status(400).json({
                    error:
                        "Prénom invalide"
                });

                return;
            }


            /* ==============================================
               E-MAIL
            ============================================== */

            if (
                !isValidEmail(
                    email
                )
            )
            {
                response.status(400).json({
                    error:
                        "Adresse e-mail invalide"
                });

                return;
            }


            /* ==============================================
               MOT DE PASSE
            ============================================== */

            if (
                !isValidPassword(
                    motDePasse
                )
            )
            {
                response.status(400).json({
                    error:
                        "Le mot de passe doit contenir entre 8 et 72 caractères, avec au moins une lettre et un chiffre"
                });

                return;
            }


            /* ==============================================
               VÉRIFICATION DE L'E-MAIL
            ============================================== */

            database.query(
                `
                    SELECT email

                    FROM eleve

                    WHERE email = ?

                    UNION ALL

                    SELECT email

                    FROM professeur

                    WHERE email = ?

                    UNION ALL

                    SELECT email

                    FROM administrateur

                    WHERE email = ?
                `,
                [
                    email,
                    email,
                    email
                ],
                async (
                    emailError,
                    existingAccounts
                ) =>
                {
                    if (emailError)
                    {
                        console.error(
                            emailError
                        );

                        response.status(500).json({
                            error:
                                "Erreur serveur"
                        });

                        return;
                    }


                    if (
                        existingAccounts.length > 0
                    )
                    {
                        response.status(409).json({
                            error:
                                "Cette adresse email est déjà utilisée"
                        });

                        return;
                    }


                    /* ==============================================
                       HACHAGE DU MOT DE PASSE
                    ============================================== */

                    const motDePasseHash =
                        await bcrypt.hash(
                            motDePasse,
                            12
                        );


                    /* ==============================================
                       ENREGISTREMENT
                    ============================================== */

                    database.query(
                        `
                            INSERT INTO eleve
                            (
                                professeur_id,
                                nom,
                                prenom,
                                email,
                                mot_de_passe
                            )
                            VALUES (?, ?, ?, ?, ?)
                        `,
                        [
                            professeurId,
                            nom,
                            prenom,
                            email,
                            motDePasseHash
                        ],
                        (error, result) =>
                        {
                            if (error)
                            {
                                console.error(
                                    error
                                );


                                if (
                                    error.code ===
                                    "ER_DUP_ENTRY"
                                )
                                {
                                    response.status(409).json({
                                        error:
                                            "Cette adresse email est déjà utilisée"
                                    });

                                    return;
                                }


                                response.status(500).json({
                                    error:
                                        "Erreur serveur"
                                });

                                return;
                            }


                            response.status(201).json({
                                id:
                                    result.insertId,

                                professeur_id:
                                    professeurId,

                                nom:
                                    nom,

                                prenom:
                                    prenom,

                                email:
                                    email
                            });
                        }
                    );
                }
            );
        }
        catch (error)
        {
            console.error(
                error
            );

            response.status(500).json({
                error:
                    "Erreur serveur"
            });
        }
    }
);


/* ==========================================================
   MODIFICATION D'UN ÉLÈVE
========================================================== */

router.put(
    "/:id",
    verifyToken,
    requireProfessor,
    (request, response) =>
    {
        const id =
            request.params.id;

        const professeurId =
            request.user.id;


        const nom =
            normalizeText(
                request.body.nom
            );

        const prenom =
            normalizeText(
                request.body.prenom
            );

        const email =
            normalizeEmail(
                request.body.email
            );


        if (
            !nom ||
            !prenom ||
            !email
        )
        {
            response.status(400).json({
                error:
                    "Tous les champs sont obligatoires"
            });

            return;
        }


        if (
            !isValidName(
                nom
            )
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide"
            });

            return;
        }


        if (
            !isValidName(
                prenom
            )
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide"
            });

            return;
        }


        if (
            !isValidEmail(
                email
            )
        )
        {
            response.status(400).json({
                error:
                    "Adresse e-mail invalide"
            });

            return;
        }


        /* ==============================================
           VÉRIFICATION DE L'E-MAIL
        ============================================== */

        database.query(
            `
                SELECT id

                FROM eleve

                WHERE email = ?
                AND id <> ?

                UNION ALL

                SELECT id

                FROM professeur

                WHERE email = ?

                UNION ALL

                SELECT id

                FROM administrateur

                WHERE email = ?
            `,
            [
                email,
                id,
                email,
                email
            ],
            (
                emailError,
                existingAccounts
            ) =>
            {
                if (emailError)
                {
                    console.error(
                        emailError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    existingAccounts.length > 0
                )
                {
                    response.status(409).json({
                        error:
                            "Cette adresse email est déjà utilisée"
                    });

                    return;
                }


                database.query(
                    `
                        UPDATE eleve

                        SET
                            nom = ?,
                            prenom = ?,
                            email = ?

                        WHERE id = ?
                        AND professeur_id = ?
                    `,
                    [
                        nom,
                        prenom,
                        email,
                        id,
                        professeurId
                    ],
                    (error, result) =>
                    {
                        if (error)
                        {
                            console.error(
                                error
                            );


                            if (
                                error.code ===
                                "ER_DUP_ENTRY"
                            )
                            {
                                response.status(409).json({
                                    error:
                                        "Cette adresse email est déjà utilisée"
                                });

                                return;
                            }


                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        if (
                            result.affectedRows === 0
                        )
                        {
                            response.status(404).json({
                                error:
                                    "Élève introuvable"
                            });

                            return;
                        }


                        response.json({
                            id:
                                Number(id),

                            professeur_id:
                                professeurId,

                            nom:
                                nom,

                            prenom:
                                prenom,

                            email:
                                email
                        });
                    }
                );
            }
        );
    }
);

/* ==========================================================
   SUPPRESSION D'UN ÉLÈVE
========================================================== */

router.delete(
    "/:id",
    verifyToken,
    requireProfessor,
    (request, response) =>
    {
        const id =
            request.params.id;

        const professeurId =
            request.user.id;


        database.query(
            `
                DELETE FROM eleve

                WHERE id = ?
                AND professeur_id = ?
            `,
            [
                id,
                professeurId
            ],
            (error, result) =>
            {
                if (error)
                {
                    console.error(
                        error
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    result.affectedRows === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Élève introuvable"
                    });

                    return;
                }


                response.json({
                    message:
                        "Élève supprimé"
                });
            }
        );
    }
);

/* ==========================================================
   ACTIVATION D'UNE LICENCE ÉLÈVE
========================================================== */

router.post(
    "/licences/activation",
    verifyToken,
    requireStudent,
    async (request, response) =>
    {
        response.setHeader(
            "Cache-Control",
            "no-store"
        );


        const eleveId =
            request.user.id;


        const cleLicence =
            typeof request.body?.cle_licence === "string"
                ? request.body.cle_licence.trim().toUpperCase()
                : "";


        if (
            !/^[A-Z0-9]{4}(?:-[A-Z0-9]{4}){3}$/.test(cleLicence)
        )
        {
            return response.status(400).json({
                error: "Format de clé de licence invalide."
            });
        }


        let connection;


        try
        {
            connection =
                await database.promise().getConnection();


            await connection.beginTransaction();


            /* ==============================================
               VÉRIFICATION DE L'ÉLÈVE
            ============================================== */

            const [eleves] =
                await connection.query(
                    `
                        SELECT
                            id,
                            professeur_id
                        FROM eleve
                        WHERE id = ?
                        FOR UPDATE
                    `,
                    [eleveId]
                );


            if (eleves.length === 0)
            {
                await connection.rollback();

                return response.status(404).json({
                    error: "Élève introuvable."
                });
            }


            const professeurId =
                eleves[0].professeur_id;


            /* ==============================================
               RECHERCHE DE LA LICENCE
            ============================================== */

            const cleHash =
                hashLicenseKey(cleLicence);


            const [licences] =
                await connection.query(
                    `
                        SELECT
                            id,
                            produit_id,
                            professeur_id,
                            eleve_id,
                            type_licence,
                            periodicite,
                            statut
                        FROM licence
                        WHERE cle_hash = ?
                        FOR UPDATE
                    `,
                    [cleHash]
                );


            if (licences.length === 0)
            {
                await connection.rollback();

                return response.status(404).json({
                    error: "Clé de licence invalide."
                });
            }


            const licence =
                licences[0];


            /* ==============================================
               VÉRIFICATION DU TYPE ET DU PROFESSEUR
            ============================================== */

            if (
                licence.type_licence !== "eleve" ||
                Number(licence.professeur_id) !==
                    Number(professeurId)
            )
            {
                await connection.rollback();

                return response.status(403).json({
                    error: "Cette licence ne peut pas être utilisée avec votre compte."
                });
            }


            /* ==============================================
               VÉRIFICATION DE LA DISPONIBILITÉ
            ============================================== */

            if (
                !["disponible", "attribuee"].includes(
                    licence.statut
                ) ||
                (
                    licence.eleve_id !== null &&
                    Number(licence.eleve_id) !== eleveId
                )
            )
            {
                await connection.rollback();

                return response.status(409).json({
                    error: "Cette licence n'est plus disponible."
                });
            }


            /* ==============================================
               VÉRIFICATION DES LICENCES EXISTANTES
            ============================================== */

            const [licencesActives] =
                await connection.query(
                    `
                        SELECT id
                        FROM licence
                        WHERE eleve_id = ?
                        AND produit_id = ?
                        AND type_licence = 'eleve'
                        AND statut = 'active'
                        AND date_expiration > NOW()
                        FOR UPDATE
                    `,
                    [
                        eleveId,
                        licence.produit_id
                    ]
                );


            if (licencesActives.length > 0)
            {
                await connection.rollback();

                return response.status(409).json({
                    error: "Vous possédez déjà une licence active pour ce produit."
                });
            }


            /* ==============================================
               ATTRIBUTION À L'ÉLÈVE
            ============================================== */

            await connection.query(
                `
                    UPDATE licence
                    SET
                        eleve_id = ?,
                        date_attribution =
                            COALESCE(date_attribution, NOW()),
                        statut = 'attribuee'
                    WHERE id = ?
                `,
                [
                    eleveId,
                    licence.id
                ]
            );


            /* ==============================================
               HISTORIQUE DE L'ATTRIBUTION
            ============================================== */

            if (
                licence.eleve_id === null ||
                licence.statut === "disponible"
            )
            {
                await connection.query(
                    `
                        INSERT INTO historique_licence
                        (
                            licence_id,
                            action,
                            utilisateur_type,
                            utilisateur_id,
                            ancien_statut,
                            nouveau_statut,
                            commentaire
                        )
                        VALUES
                        (
                            ?,
                            'attribution_eleve',
                            'eleve',
                            ?,
                            ?,
                            'attribuee',
                            ?
                        )
                    `,
                    [
                        licence.id,
                        eleveId,
                        licence.statut,
                        "Attribution par clé de licence."
                    ]
                );
            }


            /* ==============================================
               ACTIVATION ET DATE D'EXPIRATION
            ============================================== */

            await connection.query(
                `
                    UPDATE licence
                    SET
                        statut = 'active',
                        date_activation = NOW(),
                        date_expiration =
                            CASE
                                WHEN periodicite = 'mensuelle'
                                THEN DATE_ADD(
                                    NOW(),
                                    INTERVAL 1 MONTH
                                )
                                WHEN periodicite = 'annuelle'
                                THEN DATE_ADD(
                                    NOW(),
                                    INTERVAL 1 YEAR
                                )
                            END
                    WHERE id = ?
                `,
                [licence.id]
            );


            /* ==============================================
               HISTORIQUE DE L'ACTIVATION
            ============================================== */

            await connection.query(
                `
                    INSERT INTO historique_licence
                    (
                        licence_id,
                        action,
                        utilisateur_type,
                        utilisateur_id,
                        ancien_statut,
                        nouveau_statut,
                        commentaire
                    )
                    VALUES
                    (
                        ?,
                        'activation',
                        'eleve',
                        ?,
                        'attribuee',
                        'active',
                        ?
                    )
                `,
                [
                    licence.id,
                    eleveId,
                    "Activation depuis l'UNLOCKER."
                ]
            );


            /* ==============================================
               RÉCUPÉRATION DE LA LICENCE ACTIVÉE
            ============================================== */

            const [licencesActivees] =
                await connection.query(
                    `
                        SELECT
                            id,
                            produit_id,
                            type_licence,
                            professeur_id,
                            eleve_id,
                            periodicite,
                            statut,
                            date_attribution,
                            date_activation,
                            date_expiration
                        FROM licence
                        WHERE id = ?
                    `,
                    [licence.id]
                );


            await connection.commit();


            return response.status(200).json({
                message: "Votre licence a été activée avec succès.",
                licence: licencesActivees[0]
            });
        }
        catch (error)
        {
            if (connection)
            {
                await connection.rollback();
            }


            console.error(
                "Erreur d'activation de licence :",
                error.code || error.name
            );


            return response.status(500).json({
                error: "Impossible d'activer la licence actuellement."
            });
        }
        finally
        {
            if (connection)
            {
                connection.release();
            }
        }
    }
);
/* ==========================================================
   VÉRIFICATION DE LA LICENCE ÉLÈVE
========================================================== */

router.get(
    "/licences/statut",
    verifyToken,
    requireStudent,
    async (request, response) =>
    {
        response.setHeader(
            "Cache-Control",
            "no-store"
        );


        const eleveId =
            request.user.id;


        const produitId = 1;


        try
        {
            const [licences] =
                await database.promise().query(
                    `
                        SELECT
                            id,
                            produit_id,
                            type_licence,
                            periodicite,
                            statut,
                            date_activation,
                            date_expiration,

                            DATE_FORMAT(
                                date_expiration,
                                '%d/%m/%Y'
                            ) AS date_expiration_formatee,

                            CASE
                                WHEN statut = 'revoquee'
                                    THEN 'revoquee'

                                WHEN statut = 'suspendue'
                                    THEN 'suspendue'

                                WHEN statut = 'expiree'
                                    THEN 'expiree'

                                WHEN statut = 'active'
                                    AND date_expiration <= NOW()
                                    THEN 'expiree'

                                WHEN statut = 'active'
                                    AND date_activation <= NOW()
                                    AND date_expiration > NOW()
                                    THEN 'active'

                                ELSE 'non_active'
                            END AS statut_reel

                        FROM licence

                        WHERE eleve_id = ?
                        AND produit_id = ?
                        AND type_licence = 'eleve'

                        ORDER BY
                            (statut_reel = 'active') DESC,
                            date_activation DESC,
                            date_creation DESC,
                            id DESC

                        LIMIT 1
                    `,
                    [
                        eleveId,
                        produitId
                    ]
                );


            if (licences.length === 0)
            {
                return response.status(200).json({
                    licence_active: false,
                    statut_licence: "aucune",
                    licence: null
                });
            }


            const licence =
                licences[0];


            return response.status(200).json({
                licence_active:
                    licence.statut_reel === "active",

                statut_licence:
                    licence.statut_reel,

                licence:
                    licence
            });
        }
        catch (error)
        {
            console.error(
                "Erreur de vérification de licence :",
                error.code || error.name
            );


            return response.status(500).json({
                error:
                    "Impossible de vérifier la licence actuellement."
            });
        }
    }
);


/* ==========================================================
   EXPORT
========================================================== */

module.exports = router;