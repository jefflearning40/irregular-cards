"use strict";


/* ==========================================================
   IMPORTS
========================================================== */

const express =
    require("express");

const bcrypt =
    require("bcrypt");

const PDFDocument =
    require("pdfkit");

const fs =
    require("fs");

const path =
    require("path");

const database =
    require("../database");

const {
    verifyToken,
    requireAdmin
} =
    require("../middleware/auth.middleware");

const {
    beginLicenseSecurityConfiguration,
    verifyLicenseConfigurationEmail,
    getLicenseSecurityStatus,
    requestLicenseGenerationEmail,
    authorizeLicenseGeneration,
    consumeLicenseGenerationAuthorization,
    sendLicenseGenerationNotification
} =
    require("../services/license-security");

    const {
    generateLicenseKey,
    hashLicenseKey,
    encryptLicenseKey,
    decryptLicenseKey
} =
    require("../services/license-key");

const {
    beginAccountSecurity,
    confirmAccountSecurity,
    beginAdminTotpConfiguration,
    prepareAdminTotpConfiguration,
    activateAdminTotpConfiguration,
    beginAdminEmailConfiguration,
    activateAdminEmailConfiguration
} =
    require("../services/account-security");
/* ==========================================================
   ROUTER
========================================================== */

const router =
    express.Router();


/* ==========================================================
   CONSTANTES DE VALIDATION
========================================================== */

const namePattern =
    /^[\p{L}\p{M}' -]+$/u;

const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* ==========================================================
   TEST ACCÈS ADMINISTRATEUR
========================================================== */

router.get(
    "/test",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        response.status(200).json({
            message:
                "Accès administrateur autorisé",

            administrateur_id:
                request.user.id,

            role:
                request.user.role
        });
    }
);


/* ==========================================================
   LISTE DES PRODUITS
========================================================== */

router.get(
    "/produits",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        database.query(
            `
                SELECT
                    p.id,
                    p.reference,
                    p.nom,
                    p.description,
                    p.est_disponible,

                    CASE
                        WHEN p.reference = 'TOME-01'
                            THEN 1

                        WHEN COUNT(t.id) > 0
                            AND MIN(t.est_termine) = 1
                            THEN 1

                        ELSE 0
                    END AS generation_autorisee

                FROM produit AS p

                LEFT JOIN produit_tome AS pt
                    ON pt.produit_id = p.id

                LEFT JOIN tome AS t
                    ON t.id = pt.tome_id

                GROUP BY
                    p.id,
                    p.reference,
                    p.nom,
                    p.description,
                    p.est_disponible

                ORDER BY
                    p.id ASC
            `,
            (error, products) =>
            {
                if (error)
                {
                    console.error(error);

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }

                response.status(200).json({
                    produits:
                        products
                });
            }
        );
    }
);

/* ==========================================================
   GESTION DES RÉPONSES DE SÉCURITÉ DES LICENCES
========================================================== */

function licenseSecurityHandler(handler)
{
    return async (request, response) =>
    {
        response.set("Cache-Control", "no-store");

        try
        {
            const result = await handler(request);

            return response.status(200).json(result);
        }
        catch (error)
        {
            if (
                Number.isInteger(error.status) &&
                error.status >= 400 &&
                error.status < 600
            )
            {
                return response.status(error.status).json({
                    error: error.message
                });
            }

            console.error(
                "Erreur de sécurité des licences :",
                error.code || error.name
            );

            return response.status(500).json({
                error:
                    "Erreur interne de sécurité des licences."
            });
        }
    };
}

/* ==========================================================
   ÉTAT DE LA SÉCURITÉ DES LICENCES
========================================================== */

router.get(
    "/licences/securite/statut",
    verifyToken,
    requireAdmin,
    licenseSecurityHandler(
        getLicenseSecurityStatus
    )
);

/* ==========================================================
   CONFIGURATION DE LA SÉCURITÉ DES LICENCES PAR E-MAIL
   VÉRIFICATION DU MOT DE PASSE
========================================================== */

router.post(
    "/licences/securite/configuration",
    verifyToken,
    requireAdmin,
    licenseSecurityHandler(
        beginLicenseSecurityConfiguration
    )
);

/* ==========================================================
   CONFIGURATION DE LA SÉCURITÉ DES LICENCES PAR E-MAIL
   VÉRIFICATION DU CODE ET ACTIVATION
========================================================== */

router.post(
    "/licences/securite/verification-email",
    verifyToken,
    requireAdmin,
    licenseSecurityHandler(
        verifyLicenseConfigurationEmail
    )
);

/* ==========================================================
   DEMANDE DU CODE E-MAIL DE GÉNÉRATION DES LICENCES
========================================================== */

router.post(
    "/licences/securite/generation-email",
    verifyToken,
    requireAdmin,
    licenseSecurityHandler(
        requestLicenseGenerationEmail
    )
);

/* ==========================================================
   AUTORISATION DE GÉNÉRATION DES LICENCES
========================================================== */

router.post(
    "/licences/securite/autorisation",
    verifyToken,
    requireAdmin,
    licenseSecurityHandler(
        authorizeLicenseGeneration
    )
);

/* ==========================================================
   GÉNÉRATION ADMINISTRATIVE DES LICENCES
========================================================== */

router.post(
    "/licences",
    verifyToken,
    requireAdmin,
    async (request, response) =>
    {
        const {
            produit_id,
            professeur_id,
            type_licence = "eleve",
            quantite,
            periodicite
        } = request.body || {};

        const administrateurId =
            request.user.id;

        response.set("Cache-Control", "no-store");


        /* ==================================================
           VALIDATION DES DONNÉES
        ================================================== */

        if (
            !Number.isInteger(produit_id) ||
            produit_id <= 0 ||
            !Number.isInteger(professeur_id) ||
            professeur_id <= 0
        )
        {
            return response.status(400).json({
                error:
                    "Produit ou professeur invalide"
            });
        }


        if (
            !Number.isInteger(quantite) ||
            quantite < 1 ||
            quantite > 100
        )
        {
            return response.status(400).json({
                error:
                    "Le nombre de licences doit être compris entre 1 et 100"
            });
        }


        if (
            ![
                "mensuelle",
                "annuelle"
            ].includes(periodicite)
        )
        {
            return response.status(400).json({
                error:
                    "La périodicité doit être mensuelle ou annuelle"
            });
        }


        let connection;

        let transactionStarted =
            false;


        try
        {
            /* ==============================================
               CONNEXION DÉDIÉE
            ============================================== */

            connection =
                await database.promise().getConnection();


            await connection.beginTransaction();


            transactionStarted =
                true;


            /* ==============================================
               VÉRIFICATION ET CONSOMMATION
               DE L'AUTORISATION DE GÉNÉRATION
            ============================================== */

            await consumeLicenseGenerationAuthorization(
                connection,
                request
            );


            /* ==============================================
               VÉRIFICATION DU PRODUIT
            ============================================== */

            const [produits] =
                await connection.query(
                    `
                        SELECT
                            id,
                            reference,
                            nom

                        FROM produit

                        WHERE id = ?

                        FOR SHARE
                    `,
                    [
                        produit_id
                    ]
                );


            if (produits.length === 0)
            {
                await connection.rollback();

                transactionStarted =
                    false;

                return response.status(404).json({
                    error:
                        "Produit introuvable"
                });
            }


            const produit =
                produits[0];


            /* ==============================================
               VÉRIFICATION DES TOMES ASSOCIÉS
            ============================================== */

            const [tomes] =
                await connection.query(
                    `
                        SELECT
                            t.id,
                            t.est_termine

                        FROM produit_tome AS pt

                        INNER JOIN tome AS t
                            ON t.id = pt.tome_id

                        WHERE pt.produit_id = ?

                        FOR SHARE
                    `,
                    [
                        produit_id
                    ]
                );


            const generationAutorisee =
                produit.reference === "TOME-01" ||
                (
                    tomes.length > 0 &&
                    tomes.every(
                        (tome) =>
                            Number(tome.est_termine) === 1
                    )
                );


            if (!generationAutorisee)
            {
                await connection.rollback();

                transactionStarted =
                    false;

                return response.status(409).json({
                    error:
                        "La génération de licences pour ce produit n'est pas encore autorisée"
                });
            }


            /* ==============================================
               VÉRIFICATION DU PROFESSEUR
            ============================================== */

            const [professeurs] =
                await connection.query(
                    `
                        SELECT
                            id,
                            nom,
                            prenom

                        FROM professeur

                        WHERE id = ?

                        FOR SHARE
                    `,
                    [
                        professeur_id
                    ]
                );


            if (professeurs.length === 0)
            {
                await connection.rollback();

                transactionStarted =
                    false;

                return response.status(404).json({
                    error:
                        "Professeur introuvable"
                });
            }


            const professeur =
                professeurs[0];


            /* ==============================================
               GÉNÉRATION DES LICENCES
            ============================================== */

            const licencesCreees =
                [];


            for (
                let index = 0;
                index < quantite;
                index++
            )
            {
                const cleLicence =
                    generateLicenseKey();


                const cleHash =
                    hashLicenseKey(
                        cleLicence
                    );


                const cleChiffree =
                    encryptLicenseKey(
                        cleLicence
                    );


                const [resultat] =
                    await connection.query(
                        `
                            INSERT INTO licence
                            (
                                produit_id,
                                type_licence,
                                administrateur_id,
                                professeur_id,
                                eleve_id,
                                cle_hash,
                                cle_chiffree,
                                origine,
                                periodicite,
                                statut
                            )

                            VALUES
                            (
                                ?,
                                ?,
                                ?,
                                ?,
                                NULL,
                                ?,
                                ?,
                                'administrative',
                                ?,
                                'disponible'
                            )
                        `,
                        [
                            produit_id,
                            type_licence,
                            administrateurId,
                            professeur_id,
                            cleHash,
                            cleChiffree,
                            periodicite
                        ]
                    );


                const licenceId =
                    resultat.insertId;


                licencesCreees.push(
                    licenceId
                );


                /* ==========================================
                   HISTORIQUE DE CRÉATION
                ========================================== */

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
                            'creation',
                            'administrateur',
                            ?,
                            NULL,
                            'disponible',
                            ?
                        )
                    `,
                    [
                        licenceId,
                        administrateurId,
                        `Création administrative : ${produit.nom} - Licence ${periodicite}`
                    ]
                );


                /* ==========================================
                   HISTORIQUE D'ATTRIBUTION AU PROFESSEUR
                ========================================== */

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
                            'attribution_professeur',
                            'administrateur',
                            ?,
                            'disponible',
                            'disponible',
                            ?
                        )
                    `,
                    [
                        licenceId,
                        administrateurId,
                        `Licence attribuée au professeur ${professeur.prenom} ${professeur.nom} (ID : ${professeur.id})`
                    ]
                );
            }


            /* ==============================================
               VALIDATION DE LA TRANSACTION
            ============================================== */

            await connection.commit();


            transactionStarted =
                false;


            /* ==============================================
               LIBÉRATION DE LA CONNEXION SQL
            ============================================== */

            connection.release();

            connection = null;


                      /* ==============================================
               PRÉPARATION DE LA RÉPONSE
            ============================================== */

            const generationData = {
                message:
                    `${quantite} licence(s) générée(s) avec succès`,

                nombre_licences:
                    licencesCreees.length,

                produit:
                    produit,

                professeur:
                    professeur,

                type_licence:
                    type_licence,

                periodicite:
                    periodicite,

                licences:
                    licencesCreees
            };


            /* ==============================================
               NOTIFICATION DE SÉCURITÉ PAR E-MAIL
            ============================================== */

            let notificationEnvoyee =
                false;


            try
            {
                await sendLicenseGenerationNotification(
                    administrateurId,
                    generationData
                );

                notificationEnvoyee =
                    true;
            }
            catch (notificationError)
            {
                console.error(
                    "Échec de la notification de génération des licences :",
                    notificationError.code ||
                    notificationError.name
                );
            }


            /* ==============================================
               RÉPONSE AU CLIENT
            ============================================== */

            return response.status(201).json({
                ...generationData,

                notification_email:
                    notificationEnvoyee,

                avertissement:
                    notificationEnvoyee
                        ? null
                        : "Les licences ont été générées, mais la notification par e-mail n'a pas pu être envoyée."
            });
        }
        catch (error)
        {
            /* ==============================================
               ANNULATION DE LA TRANSACTION
            ============================================== */

            if (
                connection &&
                transactionStarted
            )
            {
                try
                {
                    await connection.rollback();
                }
                catch (rollbackError)
                {
                    console.error(
                        "Erreur lors de l'annulation :",
                        rollbackError.code ||
                        rollbackError.name
                    );

                    connection.destroy();

                    connection =
                        null;
                }
            }


            /* ==============================================
               ERREURS DE SÉCURITÉ
            ============================================== */

            if (
                Number.isInteger(error.status) &&
                error.status >= 400 &&
                error.status < 600
            )
            {
                return response.status(error.status).json({
                    error:
                        error.message
                });
            }


            /* ==============================================
               ERREURS INTERNES
            ============================================== */

            console.error(
                "Erreur de génération des licences :",
                error.code || error.name
            );


            return response.status(500).json({
                error:
                    "Impossible de générer les licences"
            });
        }
        finally
        {
            /* ==============================================
               LIBÉRATION DE LA CONNEXION
            ============================================== */

            if (connection)
            {
                connection.release();
            }
        }
    }
);

/* ==========================================================
   LISTE DES LICENCES
========================================================== */

router.get(
    "/licences",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        response.set("Cache-Control", "no-store");

        database.query(
            `
                SELECT
                    l.id,
                    l.produit_id,
                    l.type_licence,
                    l.administrateur_id,
                    l.professeur_id,
                    l.eleve_id,
                    l.cle_chiffree,
                    l.origine,
                    l.periodicite,
                    l.statut,

                    p.reference AS produit_reference,
                    p.nom AS produit_nom,

                    pr.nom AS professeur_nom,
                    pr.prenom AS professeur_prenom,

                    e.nom AS eleve_nom,
                    e.prenom AS eleve_prenom

                FROM licence AS l

                LEFT JOIN produit AS p
                    ON p.id = l.produit_id

                LEFT JOIN professeur AS pr
                    ON pr.id = l.professeur_id

                LEFT JOIN eleve AS e
                    ON e.id = l.eleve_id

                ORDER BY
                    l.id DESC
            `,
            (error, licences) =>
            {
                if (error)
                {
                    console.error(error);

                    return response.status(500).json({
                        error:
                            "Impossible de récupérer les licences"
                    });
                }


                try
                {
                    const licencesAvecCles =
                        licences.map(
                            (licence) =>
                            {
                                const {
                                    cle_chiffree,
                                    ...donnees
                                } = licence;


                                return {
                                    ...donnees,

                                    cle_licence:
                                        decryptLicenseKey(
                                            cle_chiffree
                                        )
                                };
                            }
                        );


                    return response.status(200).json({
                        licences:
                            licencesAvecCles
                    });
                }
                catch (error)
                {
                    console.error(
                        "Erreur de déchiffrement des licences :",
                        error.name
                    );


                    return response.status(500).json({
                        error:
                            "Impossible de déchiffrer les licences"
                    });
                }
            }
        );
    }
);

/* ==========================================================
   LISTE DES PROFESSEURS
========================================================== */

router.get(
    "/professeurs",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        database.query(
            `
                SELECT
                    professeur.id,
                    professeur.nom,
                    professeur.prenom,
                    professeur.email,
                    professeur.date_creation,
                    COUNT(eleve.id) AS nombre_eleves

                FROM professeur

                LEFT JOIN eleve
                    ON eleve.professeur_id =
                       professeur.id

                GROUP BY
                    professeur.id,
                    professeur.nom,
                    professeur.prenom,
                    professeur.email,
                    professeur.date_creation

                ORDER BY
                    professeur.nom ASC,
                    professeur.prenom ASC
            `,
            (error, professors) =>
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


                response.status(200).json({
                    professeurs:
                        professors
                });
            }
        );
    }
);


/* ==========================================================
   CRÉATION D'UN PROFESSEUR
========================================================== */

router.post(
    "/professeurs",
    verifyToken,
    requireAdmin,
    async (request, response) =>
    {
        let {
            nom,
            prenom,
            email,
            mot_de_passe
        } = request.body;


        /* ==================================================
           CHAMPS OBLIGATOIRES
        ================================================== */

        if (
            typeof nom !== "string" ||
            typeof prenom !== "string" ||
            typeof email !== "string" ||
            typeof mot_de_passe !== "string"
        )
        {
            response.status(400).json({
                error:
                    "Tous les champs sont obligatoires"
            });

            return;
        }


        nom =
            nom.trim();

        prenom =
            prenom.trim();

        email =
            email.trim().toLowerCase();


        if (
            !nom ||
            !prenom ||
            !email ||
            !mot_de_passe
        )
        {
            response.status(400).json({
                error:
                    "Tous les champs sont obligatoires"
            });

            return;
        }


        /* ==================================================
           VALIDATION DU NOM
        ================================================== */

        if (
            nom.length < 2 ||
            nom.length > 50
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide : entre 2 et 50 caractères"
            });

            return;
        }


        if (
            !namePattern.test(
                nom
            )
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide : lettres, espaces, apostrophes et tirets uniquement"
            });

            return;
        }


        /* ==================================================
           VALIDATION DU PRÉNOM
        ================================================== */

        if (
            prenom.length < 2 ||
            prenom.length > 50
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide : entre 2 et 50 caractères"
            });

            return;
        }


        if (
            !namePattern.test(
                prenom
            )
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide : lettres, espaces, apostrophes et tirets uniquement"
            });

            return;
        }


        /* ==================================================
           VALIDATION DE L'E-MAIL
        ================================================== */

        if (
            email.length > 254 ||
            !emailPattern.test(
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


        /* ==================================================
           VALIDATION DU MOT DE PASSE
        ================================================== */

        if (
            mot_de_passe.length < 8 ||
            mot_de_passe.length > 72
        )
        {
            response.status(400).json({
                error:
                    "Le mot de passe doit contenir entre 8 et 72 caractères"
            });

            return;
        }


        const passwordHasLetter =
            /\p{L}/u.test(
                mot_de_passe
            );

        const passwordHasNumber =
            /\d/.test(
                mot_de_passe
            );


        if (
            !passwordHasLetter ||
            !passwordHasNumber
        )
        {
            response.status(400).json({
                error:
                    "Le mot de passe doit contenir au moins une lettre et un chiffre"
            });

            return;
        }


        /* ==================================================
           VÉRIFICATION DE L'E-MAIL
        ================================================== */

        database.query(
            `
                SELECT email
                FROM professeur
                WHERE email = ?

                UNION ALL

                SELECT email
                FROM eleve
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
                            "Cette adresse e-mail est déjà utilisée"
                    });

                    return;
                }


                /* ==========================================
                   HASH DU MOT DE PASSE
                ========================================== */

                let hashedPassword;


                try
                {
                    hashedPassword =
                        await bcrypt.hash(
                            mot_de_passe,
                            12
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


                    return;
                }


                /* ==========================================
                   INSERTION DU PROFESSEUR
                ========================================== */

                database.query(
                    `
                        INSERT INTO professeur
                        (
                            nom,
                            prenom,
                            email,
                            mot_de_passe
                        )
                        VALUES (?, ?, ?, ?)
                    `,
                    [
                        nom,
                        prenom,
                        email,
                        hashedPassword
                    ],
                    (
                        insertError,
                        result
                    ) =>
                    {
                        if (insertError)
                        {
                            console.error(
                                insertError
                            );


                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });


                            return;
                        }


                        response.status(201).json({
                            message:
                                "Professeur créé",

                            professeur: {
                                id:
                                    result.insertId,

                                nom:
                                    nom,

                                prenom:
                                    prenom,

                                email:
                                    email
                            }
                        });
                    }
                );
            }
        );
    }
);


/* ==========================================================
   MODIFICATION D'UN PROFESSEUR
========================================================== */

router.put(
    "/professeurs/:professeurId",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const professeurId =
            Number(
                request.params.professeurId
            );


        let {
            nom,
            prenom,
            email
        } = request.body;


        /* ==================================================
           VALIDATION DE L'IDENTIFIANT
        ================================================== */

        if (
            !Number.isInteger(
                professeurId
            ) ||
            professeurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant professeur invalide"
            });

            return;
        }


        /* ==================================================
           CHAMPS OBLIGATOIRES
        ================================================== */

        if (
            typeof nom !== "string" ||
            typeof prenom !== "string" ||
            typeof email !== "string"
        )
        {
            response.status(400).json({
                error:
                    "Nom, prénom et adresse e-mail obligatoires"
            });

            return;
        }


        nom =
            nom.trim();

        prenom =
            prenom.trim();

        email =
            email
                .trim()
                .toLowerCase();


        if (
            !nom ||
            !prenom ||
            !email
        )
        {
            response.status(400).json({
                error:
                    "Nom, prénom et adresse e-mail obligatoires"
            });

            return;
        }


        /* ==================================================
           VALIDATION DU NOM
        ================================================== */

        if (
            nom.length < 2 ||
            nom.length > 50
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide : entre 2 et 50 caractères"
            });

            return;
        }


        if (
            !namePattern.test(
                nom
            )
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide : lettres, espaces, apostrophes et tirets uniquement"
            });

            return;
        }


        /* ==================================================
           VALIDATION DU PRÉNOM
        ================================================== */

        if (
            prenom.length < 2 ||
            prenom.length > 50
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide : entre 2 et 50 caractères"
            });

            return;
        }


        if (
            !namePattern.test(
                prenom
            )
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide : lettres, espaces, apostrophes et tirets uniquement"
            });

            return;
        }


        /* ==================================================
           VALIDATION DE L'E-MAIL
        ================================================== */

        if (
            email.length > 254 ||
            !emailPattern.test(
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


        /* ==================================================
           VÉRIFICATION DU PROFESSEUR
        ================================================== */

        database.query(
            `
                SELECT id

                FROM professeur

                WHERE id = ?
            `,
            [
                professeurId
            ],
            (
                teacherError,
                teachers
            ) =>
            {
                if (teacherError)
                {
                    console.error(
                        teacherError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    teachers.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Professeur introuvable"
                    });

                    return;
                }


                /* ==========================================
                   VÉRIFICATION DE L'ADRESSE E-MAIL
                ========================================== */

                database.query(
                    `
                        SELECT id

                        FROM professeur

                        WHERE email = ?
                        AND id <> ?

                        UNION ALL

                        SELECT id

                        FROM eleve

                        WHERE email = ?

                        UNION ALL

                        SELECT id

                        FROM administrateur

                        WHERE email = ?
                    `,
                    [
                        email,
                        professeurId,
                        email,
                        email
                    ],
                    (
                        emailError,
                        existingTeachers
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
                            existingTeachers.length > 0
                        )
                        {
                            response.status(409).json({
                                error:
                                    "Cette adresse e-mail est déjà utilisée"
                            });

                            return;
                        }


                        /* ==================================
                           MODIFICATION DU PROFESSEUR
                        ================================== */

                        database.query(
                            `
                                UPDATE professeur

                                SET
                                    nom = ?,
                                    prenom = ?,
                                    email = ?

                                WHERE id = ?
                            `,
                            [
                                nom,
                                prenom,
                                email,
                                professeurId
                            ],
                            (
                                updateError
                            ) =>
                            {
                                if (updateError)
                                {
                                    console.error(
                                        updateError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                response.status(200).json({
                                    message:
                                        "Professeur modifié avec succès",

                                    professeur: {
                                        id:
                                            professeurId,

                                        nom:
                                            nom,

                                        prenom:
                                            prenom,

                                        email:
                                            email
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    }
);


/* ==========================================================
   LISTE GLOBALE DES ÉLÈVES
========================================================== */

router.get(
    "/eleves",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        database.query(
            `
                SELECT
                    eleve.id,
                    eleve.nom,
                    eleve.prenom,
                    eleve.email,
                    eleve.professeur_id,

                    professeur.nom AS professeur_nom,
                    professeur.prenom AS professeur_prenom,
                    professeur.email AS professeur_email

                FROM eleve

                LEFT JOIN professeur
                    ON professeur.id =
                       eleve.professeur_id

                ORDER BY
                    eleve.nom ASC,
                    eleve.prenom ASC
            `,
            (error, students) =>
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


                response.status(200).json({
                    eleves:
                        students
                });
            }
        );
    }
);

/* ==========================================================
   MODIFICATION D'UN ÉLÈVE
========================================================== */

router.put(
    "/eleves/:eleveId",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const eleveId =
            Number(
                request.params.eleveId
            );


        let {
            nom,
            prenom,
            email
        } = request.body;


        /* ==================================================
           VALIDATION DE L'IDENTIFIANT
        ================================================== */

        if (
            !Number.isInteger(
                eleveId
            ) ||
            eleveId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant élève invalide"
            });

            return;
        }


        /* ==================================================
           CHAMPS OBLIGATOIRES
        ================================================== */

        if (
            typeof nom !== "string" ||
            typeof prenom !== "string" ||
            typeof email !== "string"
        )
        {
            response.status(400).json({
                error:
                    "Nom, prénom et adresse e-mail obligatoires"
            });

            return;
        }


        nom =
            nom.trim();

        prenom =
            prenom.trim();

        email =
            email
                .trim()
                .toLowerCase();


        if (
            !nom ||
            !prenom ||
            !email
        )
        {
            response.status(400).json({
                error:
                    "Nom, prénom et adresse e-mail obligatoires"
            });

            return;
        }


        /* ==================================================
           VALIDATION DU NOM
        ================================================== */

        if (
            nom.length < 2 ||
            nom.length > 50
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide : entre 2 et 50 caractères"
            });

            return;
        }


        if (
            !namePattern.test(
                nom
            )
        )
        {
            response.status(400).json({
                error:
                    "Nom invalide : lettres, espaces, apostrophes et tirets uniquement"
            });

            return;
        }


        /* ==================================================
           VALIDATION DU PRÉNOM
        ================================================== */

        if (
            prenom.length < 2 ||
            prenom.length > 50
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide : entre 2 et 50 caractères"
            });

            return;
        }


        if (
            !namePattern.test(
                prenom
            )
        )
        {
            response.status(400).json({
                error:
                    "Prénom invalide : lettres, espaces, apostrophes et tirets uniquement"
            });

            return;
        }


        /* ==================================================
           VALIDATION DE L'E-MAIL
        ================================================== */

        if (
            email.length > 254 ||
            !emailPattern.test(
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


        /* ==================================================
           VÉRIFICATION DE L'ÉLÈVE
        ================================================== */

        database.query(
            `
                SELECT
                    id

                FROM eleve

                WHERE id = ?
            `,
            [
                eleveId
            ],
            (
                studentError,
                students
            ) =>
            {
                if (studentError)
                {
                    console.error(
                        studentError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    students.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Élève introuvable"
                    });

                    return;
                }


                /* ==========================================
                   VÉRIFICATION DE L'ADRESSE E-MAIL
                ========================================== */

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
                        eleveId,
                        email,
                        email
                    ],
                    (
                        emailError,
                        existingStudents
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
                            existingStudents.length > 0
                        )
                        {
                            response.status(409).json({
                                error:
                                    "Cette adresse e-mail est déjà utilisée"
                            });

                            return;
                        }


                        /* ==================================
                           MODIFICATION DE L'ÉLÈVE
                        ================================== */

                        database.query(
                            `
                                UPDATE eleve

                                SET
                                    nom = ?,
                                    prenom = ?,
                                    email = ?

                                WHERE id = ?
                            `,
                            [
                                nom,
                                prenom,
                                email,
                                eleveId
                            ],
                            (
                                updateError
                            ) =>
                            {
                                if (updateError)
                                {
                                    console.error(
                                        updateError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                response.status(200).json({
                                    message:
                                        "Élève modifié avec succès",

                                    eleve: {
                                        id:
                                            eleveId,

                                        nom:
                                            nom,

                                        prenom:
                                            prenom,

                                        email:
                                            email
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    }
);


/* ==========================================================
   LISTE DES ÉLÈVES D'UN PROFESSEUR
========================================================== */

router.get(
    "/professeurs/:professeurId/eleves",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const professeurId =
            Number(
                request.params.professeurId
            );


        /* ==================================================
           VALIDATION DE L'ID
        ================================================== */

        if (
            !Number.isInteger(
                professeurId
            ) ||
            professeurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant professeur invalide"
            });

            return;
        }


        /* ==================================================
           VÉRIFICATION DU PROFESSEUR
        ================================================== */

        database.query(
            `
                SELECT
                    id,
                    nom,
                    prenom,
                    email

                FROM professeur

                WHERE id = ?
            `,
            [
                professeurId
            ],
            (
                teacherError,
                teachers
            ) =>
            {
                if (teacherError)
                {
                    console.error(
                        teacherError
                    );


                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });


                    return;
                }


                if (
                    teachers.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Professeur introuvable"
                    });

                    return;
                }


                const teacher =
                    teachers[0];


                /* ==========================================
                   RÉCUPÉRATION DES ÉLÈVES
                ========================================== */

                database.query(
                    `
                        SELECT
                            id,
                            nom,
                            prenom,
                            email

                        FROM eleve

                        WHERE professeur_id = ?

                        ORDER BY
                            nom ASC,
                            prenom ASC
                    `,
                    [
                        professeurId
                    ],
                    (
                        studentError,
                        students
                    ) =>
                    {
                        if (studentError)
                        {
                            console.error(
                                studentError
                            );


                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });


                            return;
                        }


                        response.status(200).json({
                            professeur: {
                                id:
                                    teacher.id,

                                nom:
                                    teacher.nom,

                                prenom:
                                    teacher.prenom,

                                email:
                                    teacher.email
                            },

                            eleves:
                                students
                        });
                    }
                );
            }
        );
    }
);


/* ==========================================================
   ARCHIVE COMPLÈTE D'UN ÉLÈVE
========================================================== */

router.get(
    "/eleves/:eleveId/archive",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const eleveId =
            Number(
                request.params.eleveId
            );


        if (
            !Number.isInteger(eleveId) ||
            eleveId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant élève invalide"
            });

            return;
        }


        database.query(
            `
                SELECT
                    eleve.id,
                    eleve.nom,
                    eleve.prenom,
                    eleve.email,
                    eleve.professeur_id,

                    professeur.nom AS professeur_nom,
                    professeur.prenom AS professeur_prenom,
                    professeur.email AS professeur_email

                FROM eleve

                LEFT JOIN professeur
                    ON professeur.id =
                       eleve.professeur_id

                WHERE eleve.id = ?
            `,
            [
                eleveId
            ],
            (studentError, students) =>
            {
                if (studentError)
                {
                    console.error(
                        studentError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    students.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Élève introuvable"
                    });

                    return;
                }


                const student =
                    students[0];


                database.query(
                    `
                        SELECT
                            id,
                            eleve_id,
                            date_session,
                            difficulte,
                            type_quiz,
                            score,
                            nombre_questions,
                            duree

                        FROM session_quiz

                        WHERE eleve_id = ?

                        ORDER BY
                            date_session ASC
                    `,
                    [
                        eleveId
                    ],
                    (sessionError, sessions) =>
                    {
                        if (sessionError)
                        {
                            console.error(
                                sessionError
                            );

                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        database.query(
                            `
                                SELECT
                                    erreur_quiz.id,
                                    erreur_quiz.session_quiz_id,
                                    erreur_quiz.infinitif,
                                    erreur_quiz.reponse_attendue,
                                    erreur_quiz.reponse_eleve

                                FROM erreur_quiz

                                INNER JOIN session_quiz
                                    ON session_quiz.id =
                                       erreur_quiz.session_quiz_id

                                WHERE session_quiz.eleve_id = ?

                                ORDER BY
                                    erreur_quiz.id ASC
                            `,
                            [
                                eleveId
                            ],
                            (quizError, quizErrors) =>
                            {
                                if (quizError)
                                {
                                    console.error(
                                        quizError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                database.query(
                                    `
                                        SELECT
                                            id,
                                            eleve_id,
                                            infinitif,
                                            nombre_reussites,
                                            nombre_erreurs,
                                            derniere_revision

                                        FROM progression

                                        WHERE eleve_id = ?

                                        ORDER BY
                                            infinitif ASC
                                    `,
                                    [
                                        eleveId
                                    ],
                                    (
                                        progressionError,
                                        progressions
                                    ) =>
                                    {
                                        if (progressionError)
                                        {
                                            console.error(
                                                progressionError
                                            );

                                            response.status(500).json({
                                                error:
                                                    "Erreur serveur"
                                            });

                                            return;
                                        }


                                        database.query(
                                            `
                                                SELECT
                                                    revision.id,
                                                    revision.progression_id,
                                                    revision.date_revision,
                                                    revision.effectuee

                                                FROM revision

                                                INNER JOIN progression
                                                    ON progression.id =
                                                       revision.progression_id

                                                WHERE progression.eleve_id = ?

                                                ORDER BY
                                                    revision.date_revision ASC
                                            `,
                                            [
                                                eleveId
                                            ],
                                            (
                                                revisionError,
                                                revisions
                                            ) =>
                                            {
                                                if (revisionError)
                                                {
                                                    console.error(
                                                        revisionError
                                                    );

                                                    response.status(500).json({
                                                        error:
                                                            "Erreur serveur"
                                                    });

                                                    return;
                                                }


                                                response.status(200).json({
                                                    eleve:
                                                        student,

                                                    sessions_quiz:
                                                        sessions,

                                                    erreurs_quiz:
                                                        quizErrors,

                                                    progressions:
                                                        progressions,

                                                    revisions:
                                                        revisions
                                                });
                                            }
                                        );
                                    }
                                );
                            }
                        );
                    }
                );
            }
        );
    }
);


/* ==========================================================
   SUPPRESSION D'UN ÉLÈVE
   AVEC ARCHIVAGE PDF
========================================================== */

router.delete(
    "/eleves/:eleveId",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const eleveId =
            Number(
                request.params.eleveId
            );


        if (
            !Number.isInteger(eleveId) ||
            eleveId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant élève invalide"
            });

            return;
        }


        database.query(
            `
                SELECT
                    eleve.id,
                    eleve.nom,
                    eleve.prenom,
                    eleve.email,
                    eleve.professeur_id,

                    professeur.nom AS professeur_nom,
                    professeur.prenom AS professeur_prenom,
                    professeur.email AS professeur_email

                FROM eleve

                LEFT JOIN professeur
                    ON professeur.id =
                       eleve.professeur_id

                WHERE eleve.id = ?
            `,
            [
                eleveId
            ],
            (studentError, students) =>
            {
                if (studentError)
                {
                    console.error(
                        studentError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    students.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Élève introuvable"
                    });

                    return;
                }


                const student =
                    students[0];


                database.query(
                    `
                        SELECT
                            id,
                            date_session,
                            difficulte,
                            type_quiz,
                            score,
                            nombre_questions,
                            duree

                        FROM session_quiz

                        WHERE eleve_id = ?

                        ORDER BY
                            date_session ASC
                    `,
                    [
                        eleveId
                    ],
                    (sessionError, sessions) =>
                    {
                        if (sessionError)
                        {
                            console.error(
                                sessionError
                            );

                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        database.query(
                            `
                                SELECT
                                    erreur_quiz.id,
                                    erreur_quiz.session_quiz_id,
                                    erreur_quiz.infinitif,
                                    erreur_quiz.reponse_attendue,
                                    erreur_quiz.reponse_eleve

                                FROM erreur_quiz

                                INNER JOIN session_quiz
                                    ON session_quiz.id =
                                       erreur_quiz.session_quiz_id

                                WHERE session_quiz.eleve_id = ?

                                ORDER BY
                                    erreur_quiz.id ASC
                            `,
                            [
                                eleveId
                            ],
                            (quizError, quizErrors) =>
                            {
                                if (quizError)
                                {
                                    console.error(
                                        quizError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                database.query(
                                    `
                                        SELECT
                                            id,
                                            infinitif,
                                            nombre_reussites,
                                            nombre_erreurs,
                                            derniere_revision

                                        FROM progression

                                        WHERE eleve_id = ?

                                        ORDER BY
                                            infinitif ASC
                                    `,
                                    [
                                        eleveId
                                    ],
                                    (
                                        progressionError,
                                        progressions
                                    ) =>
                                    {
                                        if (progressionError)
                                        {
                                            console.error(
                                                progressionError
                                            );

                                            response.status(500).json({
                                                error:
                                                    "Erreur serveur"
                                            });

                                            return;
                                        }


                                        database.query(
                                            `
                                                SELECT
                                                    revision.id,
                                                    revision.progression_id,
                                                    revision.date_revision,
                                                    revision.effectuee

                                                FROM revision

                                                INNER JOIN progression
                                                    ON progression.id =
                                                       revision.progression_id

                                                WHERE progression.eleve_id = ?

                                                ORDER BY
                                                    revision.date_revision ASC
                                            `,
                                            [
                                                eleveId
                                            ],
                                            (
                                                revisionError,
                                                revisions
                                            ) =>
                                            {
                                                if (revisionError)
                                                {
                                                    console.error(
                                                        revisionError
                                                    );

                                                    response.status(500).json({
                                                        error:
                                                            "Erreur serveur"
                                                    });

                                                    return;
                                                }


                                                /* ==================================
                                                   PRÉPARATION DE L'ARCHIVE PDF
                                                ================================== */

                                                const archiveDirectory =
                                                    path.join(
                                                        __dirname,
                                                        "..",
                                                        "..",
                                                        "..",
                                                        "irregular-cards-archives",
                                                        "eleves"
                                                    );


                                                try
                                                {
                                                    fs.mkdirSync(
                                                        archiveDirectory,
                                                        {
                                                            recursive:
                                                                true
                                                        }
                                                    );
                                                }
                                                catch (directoryError)
                                                {
                                                    console.error(
                                                        directoryError
                                                    );

                                                    response.status(500).json({
                                                        error:
                                                            "Impossible de créer le dossier d'archive"
                                                    });

                                                    return;
                                                }


                                                const archiveDate =
                                                    new Date();


                                                const datePart =
                                                    archiveDate
                                                        .toISOString()
                                                        .replace(
                                                            /[:.]/g,
                                                            "-"
                                                        );


                                                const safeName =
                                                    `${student.nom}-${student.prenom}`
                                                        .normalize("NFD")
                                                        .replace(
                                                            /[\u0300-\u036f]/g,
                                                            ""
                                                        )
                                                        .replace(
                                                            /[^a-zA-Z0-9_-]/g,
                                                            "-"
                                                        );


                                                const archiveFileName =
                                                    `eleve-${student.id}-${safeName}-${datePart}.pdf`;


                                                const archivePath =
                                                    path.join(
                                                        archiveDirectory,
                                                        archiveFileName
                                                    );


                                                /* ==================================
                                                   CRÉATION DU PDF
                                                ================================== */

                                                const document =
                                                    new PDFDocument({
                                                        size:
                                                            "A4",

                                                        margin:
                                                            50
                                                    });


                                                const output =
                                                    fs.createWriteStream(
                                                        archivePath
                                                    );


                                                let pdfFailed =
                                                    false;


                                                output.on(
                                                    "error",
                                                    (pdfError) =>
                                                    {
                                                        pdfFailed =
                                                            true;

                                                        console.error(
                                                            pdfError
                                                        );


                                                        if (
                                                            !response.headersSent
                                                        )
                                                        {
                                                            response.status(500).json({
                                                                error:
                                                                    "Impossible de créer l'archive PDF"
                                                            });
                                                        }
                                                    }
                                                );


                                                document.on(
                                                    "error",
                                                    (pdfError) =>
                                                    {
                                                        pdfFailed =
                                                            true;

                                                        console.error(
                                                            pdfError
                                                        );
                                                    }
                                                );


                                                document.pipe(
                                                    output
                                                );


                                                document
                                                    .fontSize(20)
                                                    .text(
                                                        "ARCHIVE DE PROGRESSION",
                                                        {
                                                            align:
                                                                "center"
                                                        }
                                                    );


                                                document.moveDown();


                                                document
                                                    .fontSize(12)
                                                    .text(
                                                        `Élève : ${student.prenom} ${student.nom}`
                                                    );


                                                document.text(
                                                    `Identifiant : ${student.id}`
                                                );


                                                document.text(
                                                    `E-mail : ${student.email}`
                                                );


                                                document.text(
                                                    `Professeur : ${student.professeur_prenom || ""} ${student.professeur_nom || ""}`.trim()
                                                );


                                                document.text(
                                                    `E-mail professeur : ${student.professeur_email || "-"}`
                                                );


                                                document.text(
                                                    `Date d'archivage : ${archiveDate.toLocaleString("fr-FR")}`
                                                );


                                                document.moveDown();


                                                /* ==================================
                                                   SESSIONS DE QUIZ
                                                ================================== */

                                                document
                                                    .fontSize(16)
                                                    .text(
                                                        "SESSIONS DE QUIZ"
                                                    );


                                                document.moveDown(0.5);


                                                if (
                                                    sessions.length === 0
                                                )
                                                {
                                                    document
                                                        .fontSize(10)
                                                        .text(
                                                            "Aucune session de quiz."
                                                        );
                                                }
                                                else
                                                {
                                                    sessions.forEach(
                                                        (session) =>
                                                        {
                                                            document
                                                                .fontSize(10)
                                                                .text(
                                                                    `Session #${session.id}`
                                                                );

                                                            document.text(
                                                                `Date : ${session.date_session || "-"}`
                                                            );

                                                            document.text(
                                                                `Difficulté : ${session.difficulte}`
                                                            );

                                                            document.text(
                                                                `Type : ${session.type_quiz}`
                                                            );

                                                            document.text(
                                                                `Score : ${session.score}/${session.nombre_questions}`
                                                            );

                                                            document.text(
                                                                `Durée : ${session.duree ?? "-"} seconde(s)`
                                                            );

                                                            document.moveDown(
                                                                0.5
                                                            );
                                                        }
                                                    );
                                                }


                                                document.moveDown();


                                                /* ==================================
                                                   ERREURS DE QUIZ
                                                ================================== */

                                                document
                                                    .fontSize(16)
                                                    .text(
                                                        "ERREURS DE QUIZ"
                                                    );


                                                document.moveDown(0.5);


                                                if (
                                                    quizErrors.length === 0
                                                )
                                                {
                                                    document
                                                        .fontSize(10)
                                                        .text(
                                                            "Aucune erreur enregistrée."
                                                        );
                                                }
                                                else
                                                {
                                                    quizErrors.forEach(
                                                        (quizError) =>
                                                        {
                                                            document
                                                                .fontSize(10)
                                                                .text(
                                                                    `${quizError.infinitif} | réponse : ${quizError.reponse_eleve || "-"} | attendu : ${quizError.reponse_attendue}`
                                                                );
                                                        }
                                                    );
                                                }


                                                document.moveDown();


                                                /* ==================================
                                                   PROGRESSION
                                                ================================== */

                                                document
                                                    .fontSize(16)
                                                    .text(
                                                        "PROGRESSION"
                                                    );


                                                document.moveDown(0.5);


                                                if (
                                                    progressions.length === 0
                                                )
                                                {
                                                    document
                                                        .fontSize(10)
                                                        .text(
                                                            "Aucune progression enregistrée."
                                                        );
                                                }
                                                else
                                                {
                                                    progressions.forEach(
                                                        (progression) =>
                                                        {
                                                            document
                                                                .fontSize(10)
                                                                .text(
                                                                    `${progression.infinitif} | réussites : ${progression.nombre_reussites} | erreurs : ${progression.nombre_erreurs} | dernière révision : ${progression.derniere_revision || "-"}`
                                                                );
                                                        }
                                                    );
                                                }


                                                document.moveDown();


                                                /* ==================================
                                                   RÉVISIONS
                                                ================================== */

                                                document
                                                    .fontSize(16)
                                                    .text(
                                                        "RÉVISIONS"
                                                    );


                                                document.moveDown(0.5);


                                                if (
                                                    revisions.length === 0
                                                )
                                                {
                                                    document
                                                        .fontSize(10)
                                                        .text(
                                                            "Aucune révision enregistrée."
                                                        );
                                                }
                                                else
                                                {
                                                    revisions.forEach(
                                                        (revision) =>
                                                        {
                                                            document
                                                                .fontSize(10)
                                                                .text(
                                                                    `Révision #${revision.id} | date : ${revision.date_revision} | effectuée : ${revision.effectuee ? "oui" : "non"}`
                                                                );
                                                        }
                                                    );
                                                }


                                                document.end();


                                                /* ==================================
                                                   SUPPRESSION APRÈS CRÉATION DU PDF
                                                ================================== */

                                                output.on(
                                                    "finish",
                                                    () =>
                                                    {
                                                        if (pdfFailed)
                                                        {
                                                            return;
                                                        }


                                                        database.query(
                                                            `
                                                                DELETE FROM eleve

                                                                WHERE id = ?
                                                            `,
                                                            [
                                                                eleveId
                                                            ],
                                                            (deleteError) =>
                                                            {
                                                                if (deleteError)
                                                                {
                                                                    console.error(
                                                                        deleteError
                                                                    );

                                                                    response.status(500).json({
                                                                        error:
                                                                            "Archive créée mais suppression de l'élève impossible",

                                                                        archive_pdf:
                                                                            archiveFileName
                                                                    });

                                                                    return;
                                                                }


                                                                response.status(200).json({
                                                                    message:
                                                                        "Élève archivé et supprimé avec succès",

                                                                    archive_pdf:
                                                                        archiveFileName,

                                                                    eleve: {
                                                                        id:
                                                                            student.id,

                                                                        nom:
                                                                            student.nom,

                                                                        prenom:
                                                                            student.prenom,

                                                                        email:
                                                                            student.email
                                                                    }
                                                                });
                                                            }
                                                        );
                                                    }
                                                );
                                            }
                                        );
                                    }
                                );
                            }
                        );
                    }
                );
            }
        );
    }
);

/* ==========================================================
   TRANSFERT D'UN ÉLÈVE VERS UN AUTRE PROFESSEUR
========================================================== */

router.put(
    "/eleves/:eleveId/transfert",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const eleveId =
            Number(
                request.params.eleveId
            );

        const nouveauProfesseurId =
            Number(
                request.body.nouveau_professeur_id
            );


        if (
            !Number.isInteger(eleveId) ||
            eleveId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant élève invalide"
            });

            return;
        }


        if (
            !Number.isInteger(nouveauProfesseurId) ||
            nouveauProfesseurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant professeur invalide"
            });

            return;
        }


        database.query(
            `
                SELECT
                    id,
                    nom,
                    prenom,
                    professeur_id

                FROM eleve

                WHERE id = ?
            `,
            [
                eleveId
            ],
            (
                studentError,
                students
            ) =>
            {
                if (studentError)
                {
                    console.error(
                        studentError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    students.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Élève introuvable"
                    });

                    return;
                }


                database.query(
                    `
                        SELECT
                            id,
                            nom,
                            prenom

                        FROM professeur

                        WHERE id = ?
                    `,
                    [
                        nouveauProfesseurId
                    ],
                    (
                        teacherError,
                        teachers
                    ) =>
                    {
                        if (teacherError)
                        {
                            console.error(
                                teacherError
                            );

                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        if (
                            teachers.length === 0
                        )
                        {
                            response.status(404).json({
                                error:
                                    "Professeur introuvable"
                            });

                            return;
                        }


                        const teacher =
                            teachers[0];


                        database.query(
                            `
                                UPDATE eleve

                                SET professeur_id = ?

                                WHERE id = ?
                            `,
                            [
                                nouveauProfesseurId,
                                eleveId
                            ],
                            (
                                updateError
                            ) =>
                            {
                                if (updateError)
                                {
                                    console.error(
                                        updateError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                response.status(200).json({
                                    message:
                                        "Élève transféré avec succès",

                                    nouveau_professeur: {
                                        id:
                                            teacher.id,

                                        nom:
                                            teacher.nom,

                                        prenom:
                                            teacher.prenom
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    }
);


/* ==========================================================
   TRANSFERT DE PLUSIEURS ÉLÈVES
========================================================== */

router.put(
    "/eleves/transfert-multiple",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const {
            eleve_ids,
            nouveau_professeur_id
        } = request.body;


        const nouveauProfesseurId =
            Number(
                nouveau_professeur_id
            );


        if (
            !Array.isArray(eleve_ids) ||
            eleve_ids.length === 0
        )
        {
            response.status(400).json({
                error:
                    "Aucun élève sélectionné"
            });

            return;
        }


        const eleveIds =
            eleve_ids.map(
                (id) =>
                    Number(id)
            );


        const invalidStudentId =
            eleveIds.some(
                (id) =>
                    !Number.isInteger(id) ||
                    id <= 0
            );


        if (invalidStudentId)
        {
            response.status(400).json({
                error:
                    "Identifiant élève invalide"
            });

            return;
        }


        if (
            !Number.isInteger(
                nouveauProfesseurId
            ) ||
            nouveauProfesseurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant professeur invalide"
            });

            return;
        }


        database.query(
            `
                SELECT
                    id,
                    nom,
                    prenom

                FROM professeur

                WHERE id = ?
            `,
            [
                nouveauProfesseurId
            ],
            (
                teacherError,
                teachers
            ) =>
            {
                if (teacherError)
                {
                    console.error(
                        teacherError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    teachers.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Professeur introuvable"
                    });

                    return;
                }


                const teacher =
                    teachers[0];


                const placeholders =
                    eleveIds
                        .map(
                            () => "?"
                        )
                        .join(", ");


                database.query(
                    `
                        SELECT id

                        FROM eleve

                        WHERE id IN (${placeholders})
                    `,
                    eleveIds,
                    (
                        studentError,
                        students
                    ) =>
                    {
                        if (studentError)
                        {
                            console.error(
                                studentError
                            );

                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        if (
                            students.length !==
                            eleveIds.length
                        )
                        {
                            response.status(404).json({
                                error:
                                    "Un ou plusieurs élèves sont introuvables"
                            });

                            return;
                        }


                        database.query(
                            `
                                UPDATE eleve

                                SET professeur_id = ?

                                WHERE id IN (${placeholders})
                            `,
                            [
                                nouveauProfesseurId,
                                ...eleveIds
                            ],
                            (
                                updateError,
                                result
                            ) =>
                            {
                                if (updateError)
                                {
                                    console.error(
                                        updateError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                response.status(200).json({
                                    message:
                                        "Élèves transférés avec succès",

                                    nombre_eleves_transferes:
                                        result.affectedRows,

                                    nouveau_professeur: {
                                        id:
                                            teacher.id,

                                        nom:
                                            teacher.nom,

                                        prenom:
                                            teacher.prenom
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    }
);


/* ==========================================================
   SUPPRESSION D'UN PROFESSEUR
========================================================== */

router.delete(
    "/professeurs/:professeurId",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const professeurId =
            Number(
                request.params.professeurId
            );


        if (
            !Number.isInteger(
                professeurId
            ) ||
            professeurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant professeur invalide"
            });

            return;
        }


        database.query(
            `
                SELECT
                    id,
                    nom,
                    prenom,
                    email

                FROM professeur

                WHERE id = ?
            `,
            [
                professeurId
            ],
            (
                teacherError,
                teachers
            ) =>
            {
                if (teacherError)
                {
                    console.error(
                        teacherError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    teachers.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Professeur introuvable"
                    });

                    return;
                }


                const teacher =
                    teachers[0];


                database.query(
                    `
                        SELECT COUNT(*) AS nombre_eleves

                        FROM eleve

                        WHERE professeur_id = ?
                    `,
                    [
                        professeurId
                    ],
                    (
                        studentError,
                        results
                    ) =>
                    {
                        if (studentError)
                        {
                            console.error(
                                studentError
                            );

                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        const nombreEleves =
                            Number(
                                results[0].nombre_eleves
                            );


                        if (
                            nombreEleves > 0
                        )
                        {
                            response.status(409).json({
                                error:
                                    "Impossible de supprimer ce professeur tant que des élèves lui sont rattachés",

                                nombre_eleves:
                                    nombreEleves
                            });

                            return;
                        }


                        database.query(
                            `
                                DELETE FROM professeur

                                WHERE id = ?
                            `,
                            [
                                professeurId
                            ],
                            (deleteError) =>
                            {
                                if (deleteError)
                                {
                                    console.error(
                                        deleteError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                response.status(200).json({
                                    message:
                                        "Professeur supprimé avec succès",

                                    professeur: {
                                        id:
                                            teacher.id,

                                        nom:
                                            teacher.nom,

                                        prenom:
                                            teacher.prenom,

                                        email:
                                            teacher.email
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    }
);


/* ==========================================================
   TRANSFERT COMPLET D'UNE CLASSE
========================================================== */

router.put(
    "/professeurs/transfert-classe",
    verifyToken,
    requireAdmin,
    (request, response) =>
    {
        const ancienProfesseurId =
            Number(
                request.body.ancien_professeur_id
            );

        const nouveauProfesseurId =
            Number(
                request.body.nouveau_professeur_id
            );


        if (
            !Number.isInteger(
                ancienProfesseurId
            ) ||
            ancienProfesseurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant de l'ancien professeur invalide"
            });

            return;
        }


        if (
            !Number.isInteger(
                nouveauProfesseurId
            ) ||
            nouveauProfesseurId <= 0
        )
        {
            response.status(400).json({
                error:
                    "Identifiant du nouveau professeur invalide"
            });

            return;
        }


        if (
            ancienProfesseurId ===
            nouveauProfesseurId
        )
        {
            response.status(400).json({
                error:
                    "Les deux professeurs doivent être différents"
            });

            return;
        }


        database.query(
            `
                SELECT
                    id,
                    nom,
                    prenom

                FROM professeur

                WHERE id = ?
            `,
            [
                ancienProfesseurId
            ],
            (
                oldTeacherError,
                oldTeachers
            ) =>
            {
                if (oldTeacherError)
                {
                    console.error(
                        oldTeacherError
                    );

                    response.status(500).json({
                        error:
                            "Erreur serveur"
                    });

                    return;
                }


                if (
                    oldTeachers.length === 0
                )
                {
                    response.status(404).json({
                        error:
                            "Ancien professeur introuvable"
                    });

                    return;
                }


                const oldTeacher =
                    oldTeachers[0];


                database.query(
                    `
                        SELECT
                            id,
                            nom,
                            prenom

                        FROM professeur

                        WHERE id = ?
                    `,
                    [
                        nouveauProfesseurId
                    ],
                    (
                        newTeacherError,
                        newTeachers
                    ) =>
                    {
                        if (newTeacherError)
                        {
                            console.error(
                                newTeacherError
                            );

                            response.status(500).json({
                                error:
                                    "Erreur serveur"
                            });

                            return;
                        }


                        if (
                            newTeachers.length === 0
                        )
                        {
                            response.status(404).json({
                                error:
                                    "Nouveau professeur introuvable"
                            });

                            return;
                        }


                        const newTeacher =
                            newTeachers[0];


                        database.query(
                            `
                                UPDATE eleve

                                SET professeur_id = ?

                                WHERE professeur_id = ?
                            `,
                            [
                                nouveauProfesseurId,
                                ancienProfesseurId
                            ],
                            (
                                updateError,
                                result
                            ) =>
                            {
                                if (updateError)
                                {
                                    console.error(
                                        updateError
                                    );

                                    response.status(500).json({
                                        error:
                                            "Erreur serveur"
                                    });

                                    return;
                                }


                                response.status(200).json({
                                    message:
                                        "Classe transférée avec succès",

                                    nombre_eleves_transferes:
                                        result.affectedRows,

                                    ancien_professeur: {
                                        id:
                                            oldTeacher.id,

                                        nom:
                                            oldTeacher.nom,

                                        prenom:
                                            oldTeacher.prenom
                                    },

                                    nouveau_professeur: {
                                        id:
                                            newTeacher.id,

                                        nom:
                                            newTeacher.nom,

                                        prenom:
                                            newTeacher.prenom
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    }
);

/* ==========================================================
   GESTION DES ERREURS DE SÉCURITÉ DU COMPTE
========================================================== */

function accountSecurityHandler(handler)
{
    return async (request, response) =>
    {
        response.set(
            "Cache-Control",
            "no-store"
        );

        try
        {
            const result =
                await handler(request);

            return response.status(
                result.challenge_token ? 202 : 200
            ).json(result);
        }
        catch (error)
        {
            if (
                Number.isInteger(error.status) &&
                error.status >= 400 &&
                error.status < 600
            )
            {
                const responseData = {
                    error: error.message
                };

                if (Number.isInteger(error.retry_after))
                {
                    responseData.retry_after =
                        error.retry_after;
                }

                return response.status(
                    error.status
                ).json(responseData);
            }

            if (error.code === "ER_DUP_ENTRY")
            {
                return response.status(409).json({
                    error:
                        "Cette adresse e-mail est déjà utilisée"
                });
            }

            console.error(
                "Erreur de sécurité du compte :",
                error.code || error.name
            );

            return response.status(500).json({
                error:
                    "Erreur interne de sécurité du compte"
            });
        }
    };
}

/* ==========================================================
   CRÉATION D'UNE ERREUR DE COMPTE
========================================================== */

function accountSecurityError(message, status)
{
    const error =
        new Error(message);

    error.status =
        status;

    return error;
}


/* ==========================================================
   VALIDATION DES INFORMATIONS PERSONNELLES
========================================================== */

function validateAdminAccountData(request)
{
    let {
        nom,
        prenom,
        email,
        mot_de_passe_actuel
    } = request.body || {};

    if (
        typeof nom !== "string" ||
        typeof prenom !== "string" ||
        typeof email !== "string" ||
        typeof mot_de_passe_actuel !== "string"
    )
    {
        throw accountSecurityError(
            "Tous les champs sont obligatoires",
            400
        );
    }

    nom =
        nom.trim();

    prenom =
        prenom.trim();

    email =
        email.trim().toLowerCase();

    if (
        nom.length < 2 ||
        nom.length > 50 ||
        !namePattern.test(nom) ||
        prenom.length < 2 ||
        prenom.length > 50 ||
        !namePattern.test(prenom)
    )
    {
        throw accountSecurityError(
            "Nom ou prénom invalide",
            400
        );
    }

    if (
        email.length > 254 ||
        !emailPattern.test(email)
    )
    {
        throw accountSecurityError(
            "Adresse e-mail invalide",
            400
        );
    }

    if (
        !mot_de_passe_actuel ||
        Buffer.byteLength(
            mot_de_passe_actuel,
            "utf8"
        ) > 72
    )
    {
        throw accountSecurityError(
            "Mot de passe actuel invalide",
            400
        );
    }

    return {
        nom,
        prenom,
        email
    };
}


/* ==========================================================
   VÉRIFICATION DE LA DISPONIBILITÉ DE L'ADRESSE E-MAIL
========================================================== */

async function checkAdminEmailAvailability(
    connection,
    email,
    administrateurId
)
{
    const [existingAccounts] =
        await connection.query(
            `
                SELECT id

                FROM administrateur

                WHERE email = ?
                  AND id <> ?

                UNION ALL

                SELECT id

                FROM professeur

                WHERE email = ?

                UNION ALL

                SELECT id

                FROM eleve

                WHERE email = ?
            `,
            [
                email,
                administrateurId,
                email,
                email
            ]
        );

    if (existingAccounts.length > 0)
    {
        throw accountSecurityError(
            "Cette adresse e-mail est déjà utilisée",
            409
        );
    }
}


/* ==========================================================
   MODIFICATION DU COMPTE ADMINISTRATEUR
   DEMANDE DU CODE DE CONFIRMATION
========================================================== */

router.put(
    "/mon-compte",

    verifyToken,

    requireAdmin,

    accountSecurityHandler(
        async (request) =>
        {
            const data =
                validateAdminAccountData(request);

            const administrateurId =
                request.user.id;

            await checkAdminEmailAvailability(
                database.promise(),
                data.email,
                administrateurId
            );

            return await beginAccountSecurity(
                request,
                "modification_email",
                data
            );
        }
    )
);


/* ==========================================================
   MODIFICATION DU COMPTE ADMINISTRATEUR
   CONFIRMATION ET ENREGISTREMENT
========================================================== */

router.post(
    "/mon-compte/confirmation",

    verifyToken,

    requireAdmin,

    accountSecurityHandler(
        async (request) =>
        {
            const data =
                validateAdminAccountData(request);

            return await confirmAccountSecurity(
                request,

                "modification_email",

                data,

                async (connection, admin) =>
                {
                    /* ======================================
                       VÉRIFICATION DE L'ADRESSE E-MAIL
                    ====================================== */

                    await checkAdminEmailAvailability(
                        connection,
                        data.email,
                        admin.id
                    );

                    /* ======================================
                       ENREGISTREMENT DES INFORMATIONS
                    ====================================== */

                    await connection.query(
                        `
                            UPDATE administrateur

                            SET nom = ?,
                                prenom = ?,
                                email = ?

                            WHERE id = ?
                        `,
                        [
                            data.nom,
                            data.prenom,
                            data.email,
                            admin.id
                        ]
                    );

                    return {
                        message:
                            "Informations personnelles modifiées avec succès",

                        administrateur: {
                            id: admin.id,

                            nom: data.nom,

                            prenom: data.prenom,

                            email: data.email
                        }
                    };
                }
            );
        }
    )
);


/* ==========================================================
   VALIDATION DU NOUVEAU MOT DE PASSE
========================================================== */

function validateAdminPasswordData(request)
{
    const {
        mot_de_passe_actuel,
        nouveau_mot_de_passe
    } = request.body || {};

    if (
        typeof mot_de_passe_actuel !== "string" ||
        typeof nouveau_mot_de_passe !== "string"
    )
    {
        throw accountSecurityError(
            "Tous les champs sont obligatoires",
            400
        );
    }

    if (
        !mot_de_passe_actuel ||
        Buffer.byteLength(
            mot_de_passe_actuel,
            "utf8"
        ) > 72
    )
    {
        throw accountSecurityError(
            "Mot de passe actuel invalide",
            400
        );
    }

    if (
        nouveau_mot_de_passe.length < 8 ||
        Buffer.byteLength(
            nouveau_mot_de_passe,
            "utf8"
        ) > 72 ||
        !/\p{L}/u.test(nouveau_mot_de_passe) ||
        !/\d/.test(nouveau_mot_de_passe)
    )
    {
        throw accountSecurityError(
            "Le nouveau mot de passe doit contenir au moins 8 caractères, au moins une lettre et un chiffre, sans dépasser 72 octets",
            400
        );
    }

    if (
        mot_de_passe_actuel ===
        nouveau_mot_de_passe
    )
    {
        throw accountSecurityError(
            "Le nouveau mot de passe doit être différent de l'ancien",
            400
        );
    }

    return {
        nouveau_mot_de_passe
    };
}


/* ==========================================================
   MODIFICATION DU MOT DE PASSE ADMINISTRATEUR
   DEMANDE DU CODE DE CONFIRMATION
========================================================== */

router.put(
    "/mon-compte/mot-de-passe",

    verifyToken,

    requireAdmin,

    accountSecurityHandler(
        async (request) =>
        {
            const data =
                validateAdminPasswordData(request);

            return await beginAccountSecurity(
                request,

                "modification_mot_de_passe",

                data
            );
        }
    )
);


/* ==========================================================
   MODIFICATION DU MOT DE PASSE ADMINISTRATEUR
   CONFIRMATION ET ENREGISTREMENT
========================================================== */

router.post(
    "/mon-compte/mot-de-passe/confirmation",

    verifyToken,

    requireAdmin,

    accountSecurityHandler(
        async (request) =>
        {
            const data =
                validateAdminPasswordData(request);

            return await confirmAccountSecurity(
                request,

                "modification_mot_de_passe",

                data,

                async (connection, admin) =>
                {
                    /* ======================================
                       REFUS DU MOT DE PASSE IDENTIQUE
                    ====================================== */

                    const samePassword =
                        await bcrypt.compare(
                            data.nouveau_mot_de_passe,

                            admin.mot_de_passe
                        );

                    if (samePassword)
                    {
                        throw accountSecurityError(
                            "Le nouveau mot de passe doit être différent de l'ancien",

                            400
                        );
                    }

                    /* ======================================
                       HACHAGE DU NOUVEAU MOT DE PASSE
                    ====================================== */

                    const hashedPassword =
                        await bcrypt.hash(
                            data.nouveau_mot_de_passe,

                            12
                        );

                    /* ======================================
                       ENREGISTREMENT DU MOT DE PASSE
                    ====================================== */

                    await connection.query(
                        `
                            UPDATE administrateur

                            SET mot_de_passe = ?

                            WHERE id = ?
                        `,
                        [
                            hashedPassword,

                            admin.id
                        ]
                    );

                    return {
                        message:
                            "Mot de passe modifié avec succès"
                    };
                }
            );
        }
    )
);

/* ==========================================================
   CONFIGURATION DU TOTP DE CONNEXION
========================================================== */

router.post(
    "/mon-compte/totp/configuration",
    verifyToken,
    requireAdmin,
    accountSecurityHandler(
        beginAdminTotpConfiguration
    )
);


/* ==========================================================
   CONFIRMATION DU CODE EMAIL
========================================================== */

router.post(
    "/mon-compte/totp/confirmation",
    verifyToken,
    requireAdmin,
    accountSecurityHandler(
        prepareAdminTotpConfiguration
    )
);


/* ==========================================================
   ACTIVATION DU TOTP
========================================================== */

router.post(
    "/mon-compte/totp/activation",
    verifyToken,
    requireAdmin,
    accountSecurityHandler(
        activateAdminTotpConfiguration
    )
);

/* ==========================================================
   CONFIGURATION DE L'AUTHENTIFICATION PAR EMAIL
========================================================== */

router.post(
    "/mon-compte/email/configuration",
    verifyToken,
    requireAdmin,
    accountSecurityHandler(
        beginAdminEmailConfiguration
    )
);


/* ==========================================================
   ACTIVATION DE L'AUTHENTIFICATION PAR EMAIL
========================================================== */

router.post(
    "/mon-compte/email/activation",
    verifyToken,
    requireAdmin,
    accountSecurityHandler(
        activateAdminEmailConfiguration
    )
);
/* ==========================================================
   EXPORT
========================================================== */

module.exports =
    router;