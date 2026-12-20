"use strict";


/* ==========================================================
   CONFIGURATION API
========================================================== */

const API_URL =
    "http://localhost:3000/api";


/* ==========================================================
   AUTHENTIFICATION
========================================================== */

let apiToken =
    null;

let currentUser =
    null;

let currentRole =
    null;


/* ==========================================================
   COMPATIBILITÉ ÉLÈVE
========================================================== */

let currentStudent =
    null;


/* ==========================================================
   DÉCONNEXION
========================================================== */

function logoutUser()
{
    apiToken =
        null;

    currentUser =
        null;

    currentRole =
        null;

    currentStudent =
        null;
}


/* ==========================================================
   COMPATIBILITÉ ANCIENNE DÉCONNEXION
========================================================== */

function logoutStudent()
{
    logoutUser();
}


/* ==========================================================
   CONNEXION
========================================================== */

async function loginUser(
    email,
    password
)
{
    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/auth/login`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            email:
                                email,

                            mot_de_passe:
                                password
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "INVALID_CREDENTIALS"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "LOGIN_ERROR"
        );
    }


    const data =
        await response.json();


    apiToken =
        data.token;

    currentRole =
        data.role;

    currentUser =
        data.utilisateur;


    if (
        currentRole ===
        "eleve"
    )
    {
        currentStudent =
            currentUser;
    }
    else
    {
        currentStudent =
            null;
    }


    return {
        role:
            currentRole,

        utilisateur:
            currentUser
    };
}
/* ==========================================================
   DEMANDE DE RÉINITIALISATION DU MOT DE PASSE
========================================================== */

async function requestPasswordReset(
    email
)
{
    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/auth/mot-de-passe-oublie`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            email:
                                email
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "PASSWORD_RESET_REQUEST_ERROR"
        );
    }


    return data;
}
/* ==========================================================
   VÉRIFICATION DU TOKEN DE RÉINITIALISATION
========================================================== */

async function verifyPasswordResetToken(
    token
)
{
    let response;

    try
    {
        response =
            await fetch(
                `${API_URL}/auth/verifier-token-reinitialisation`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            token:
                                token
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};

    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (
        response.status === 400
    )
    {
        throw new Error(
            "INVALID_RESET_TOKEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "TOKEN_VERIFICATION_ERROR"
        );
    }


    return data;
}
/* ==========================================================
   RÉINITIALISATION DU MOT DE PASSE
========================================================== */

async function resetUserPassword(
    token,
    password
)
{
    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/auth/reinitialiser-mot-de-passe`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            token:
                                token,

                            mot_de_passe:
                                password
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "PASSWORD_RESET_ERROR"
        );
    }


    return data;
}
/* ==========================================================
   CRÉATION D'UNE SESSION DE QUIZ
========================================================== */

async function createQuizSession(
    difficulty,
    quizType,
    score,
    questionCount,
    duration
)
{
    if (
        !apiToken ||
        currentRole !== "eleve"
    )
    {
        throw new Error(
            "Accès réservé aux élèves."
        );
    }


    const response =
        await fetch(
            `${API_URL}/sessions-quiz`,
            {
                method:
                    "POST",

                headers: {
                    "Content-Type":
                        "application/json",

                    "Authorization":
                        `Bearer ${apiToken}`
                },

                body:
                    JSON.stringify({
                        difficulte:
                            difficulty,

                        type_quiz:
                            quizType,

                        score:
                            score,

                        nombre_questions:
                            questionCount,

                        duree:
                            duration
                    })
            }
        );


    if (!response.ok)
    {
        throw new Error(
            "Impossible d'enregistrer la session de quiz."
        );
    }


    return await response.json();
}


/* ==========================================================
   ENREGISTREMENT D'UNE ERREUR DE QUIZ
========================================================== */

async function createQuizError(
    sessionId,
    error
)
{
    if (
        !apiToken ||
        currentRole !== "eleve"
    )
    {
        throw new Error(
            "Accès réservé aux élèves."
        );
    }


    const response =
        await fetch(
            `${API_URL}/erreurs-quiz`,
            {
                method:
                    "POST",

                headers: {
                    "Content-Type":
                        "application/json",

                    "Authorization":
                        `Bearer ${apiToken}`
                },

                body:
                    JSON.stringify({
                        session_quiz_id:
                            sessionId,

                        infinitif:
                            error.verb,

                        reponse_attendue:
                            error.correctAnswer,

                        reponse_eleve:
                            error.answer
                    })
            }
        );


    if (!response.ok)
    {
        throw new Error(
            "Impossible d'enregistrer l'erreur du quiz."
        );
    }


    return await response.json();
}


/* ==========================================================
   ENREGISTREMENT DES ERREURS DU QUIZ
========================================================== */

async function createQuizErrors(
    sessionId,
    errors
)
{
    for (
        const error of errors
    )
    {
        await createQuizError(
            sessionId,
            error
        );
    }
}


/* ==========================================================
   RÉCUPÉRATION DES ERREURS DE L'ÉLÈVE
========================================================== */

async function getQuizErrors()
{
    if (
        !apiToken ||
        currentRole !== "eleve"
    )
    {
        throw new Error(
            "Accès réservé aux élèves."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/erreurs-quiz`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les erreurs du quiz."
        );
    }


    return await response.json();
}
/* ==========================================================
   RÉCUPÉRATION DES ÉLÈVES DU PROFESSEUR
========================================================== */

async function getTeacherStudents()
{
    if (
        !apiToken ||
        currentRole !== "professeur"
    )
    {
        throw new Error(
            "Accès réservé aux professeurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/eleves`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les élèves."
        );
    }


    return await response.json();
}
/* ==========================================================
   RÉCUPÉRATION DES STATISTIQUES DU PROFESSEUR
========================================================== */

async function getTeacherStatistics()
{
    if (
        !apiToken ||
        currentRole !== "professeur"
    )
    {
        throw new Error(
            "Accès réservé aux professeurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/statistiques/professeur`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les statistiques du professeur."
        );
    }


    return await response.json();
}
/* ==========================================================
   RÉCUPÉRATION DES STATISTIQUES D'UN ÉLÈVE
   PAR SON PROFESSEUR
========================================================== */

async function getTeacherStudentStatistics(
    studentId
)
{
    if (
        !apiToken ||
        currentRole !== "professeur"
    )
    {
        throw new Error(
            "Accès réservé aux professeurs."
        );
    }


    if (
        !Number.isInteger(
            Number(studentId)
        ) ||
        Number(studentId) <= 0
    )
    {
        throw new Error(
            "Identifiant élève invalide."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/statistiques/professeur/eleve/${studentId}`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (response.status === 404)
    {
        throw new Error(
            "STUDENT_NOT_FOUND"
        );
    }


    if (response.status === 403)
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les statistiques de l'élève."
        );
    }


    return await response.json();
}
/* ==========================================================
   CRÉATION D'UN ÉLÈVE PAR LE PROFESSEUR
========================================================== */

async function createTeacherStudent(
    nom,
    prenom,
    email,
    motDePasse
)
{
    if (
        !apiToken ||
        currentRole !== "professeur"
    )
    {
        throw new Error(
            "Accès réservé aux professeurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/eleves`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            nom:
                                nom,

                            prenom:
                                prenom,

                            email:
                                email,

                            mot_de_passe:
                                motDePasse
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    const data =
        await response.json();


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "Impossible de créer l'élève."
        );
    }


    return data;
}
/* ==========================================================
   SUPPRESSION D'UN ÉLÈVE PAR LE PROFESSEUR
========================================================== */

async function deleteTeacherStudent(
    studentId
)
{
    if (
        !apiToken ||
        currentRole !== "professeur"
    )
    {
        throw new Error(
            "Accès réservé aux professeurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/eleves/${studentId}`,
                {
                    method:
                        "DELETE",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "STUDENT_NOT_FOUND"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de supprimer l'élève."
        );
    }


    return await response.json();
}

/* ==========================================================
   CRÉATION D'UN PROFESSEUR PAR L'ADMINISTRATEUR
========================================================== */

async function createAdminTeacher(
    nom,
    prenom,
    email,
    motDePasse
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/professeurs`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            nom:
                                nom,

                            prenom:
                                prenom,

                            email:
                                email,

                            mot_de_passe:
                                motDePasse
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    const data =
        await response.json();


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "Impossible de créer le professeur."
        );
    }


    return data;
}

/* ==========================================================
   RÉCUPÉRATION DES PRODUITS PAR L'ADMINISTRATEUR
========================================================== */

async function getAdminProducts()
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/produits`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les produits."
        );
    }


    return await response.json();
}

/* ==========================================================
   RÉCUPÉRATION DES PROFESSEURS PAR L'ADMINISTRATEUR
========================================================== */

async function getAdminTeachers()
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/professeurs`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les professeurs."
        );
    }


    return await response.json();
}
/* ==========================================================
   RÉCUPÉRATION DE TOUS LES ÉLÈVES
   PAR L'ADMINISTRATEUR
========================================================== */

async function getAdminStudents()
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/eleves`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les élèves."
        );
    }


    return await response.json();
}

/* ==========================================================
   RÉCUPÉRATION DES ÉLÈVES D'UN PROFESSEUR
   PAR L'ADMINISTRATEUR
========================================================== */

async function getAdminTeacherStudents(
    teacherId
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/professeurs/${teacherId}/eleves`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "TEACHER_NOT_FOUND"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les élèves du professeur."
        );
    }


    return await response.json();
}


/* ==========================================================
   SUPPRESSION D'UN PROFESSEUR PAR L'ADMINISTRATEUR
========================================================== */

async function deleteAdminTeacher(
    teacherId
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/professeurs/${teacherId}`,
                {
                    method:
                        "DELETE",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "TEACHER_NOT_FOUND"
        );
    }


    if (
        response.status === 409
    )
    {
        throw new Error(
            "TEACHER_HAS_STUDENTS"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "DELETE_TEACHER_ERROR"
        );
    }


    return data;
}

/* ==========================================================
   RÉCUPÉRATION DE L'ARCHIVE D'UN ÉLÈVE
   PAR L'ADMINISTRATEUR
========================================================== */

async function getAdminStudentArchive(
    studentId
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/eleves/${studentId}/archive`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "STUDENT_NOT_FOUND"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "STUDENT_ARCHIVE_ERROR"
        );
    }


    return await response.json();
}
/* ==========================================================
   MODIFICATION D'UN ÉLÈVE
   PAR L'ADMINISTRATEUR
========================================================== */

async function updateAdminStudent(
    studentId,
    nom,
    prenom,
    email
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/eleves/${studentId}`,
                {
                    method:
                        "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            nom:
                                nom,

                            prenom:
                                prenom,

                            email:
                                email
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "STUDENT_NOT_FOUND"
        );
    }


    if (
        response.status === 409
    )
    {
        throw new Error(
            "EMAIL_ALREADY_USED"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "UPDATE_STUDENT_ERROR"
        );
    }


    return data;
}
/* ==========================================================
   MODIFICATION D'UN PROFESSEUR
   PAR L'ADMINISTRATEUR
========================================================== */

async function updateAdminTeacher(
    teacherId,
    nom,
    prenom,
    email
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/professeurs/${teacherId}`,
                {
                    method:
                        "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            nom:
                                nom,

                            prenom:
                                prenom,

                            email:
                                email
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "TEACHER_NOT_FOUND"
        );
    }


    if (
        response.status === 409
    )
    {
        throw new Error(
            "EMAIL_ALREADY_USED"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "UPDATE_TEACHER_ERROR"
        );
    }


    return data;
}

/* ==========================================================
   SUPPRESSION D'UN ÉLÈVE
   PAR L'ADMINISTRATEUR
========================================================== */

async function deleteAdminStudent(
    studentId
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/eleves/${studentId}`,
                {
                    method:
                        "DELETE",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "STUDENT_NOT_FOUND"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "DELETE_STUDENT_ERROR"
        );
    }


    return data;
}


/* ==========================================================
   TRANSFERT D'UN ÉLÈVE PAR L'ADMINISTRATEUR
========================================================== */

async function transferAdminStudent(
    studentId,
    newTeacherId
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/eleves/${studentId}/transfert`,
                {
                    method:
                        "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            nouveau_professeur_id:
                                Number(newTeacherId)
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "STUDENT_NOT_FOUND"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de transférer l'élève."
        );
    }


    return await response.json();
}


/* ==========================================================
   TRANSFERT COMPLET D'UNE CLASSE PAR L'ADMINISTRATEUR
========================================================== */

async function transferAdminClass(
    oldTeacherId,
    newTeacherId
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/professeurs/transfert-classe`,
                {
                    method:
                        "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            ancien_professeur_id:
                                Number(oldTeacherId),

                            nouveau_professeur_id:
                                Number(newTeacherId)
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (
        response.status === 404
    )
    {
        throw new Error(
            "TEACHER_NOT_FOUND"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "TRANSFER_CLASS_ERROR"
        );
    }


    return await response.json();
}
/* ==========================================================
   RÉCUPÉRATION DES DESTINATAIRES DE LA MESSAGERIE
========================================================== */

async function getMessageRecipients()
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages/destinataires`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les destinataires."
        );
    }


    return await response.json();
}


/* ==========================================================
   RÉCUPÉRATION DES MESSAGES REÇUS
========================================================== */

async function getReceivedMessages()
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages/recus`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les messages reçus."
        );
    }


    return await response.json();
}


/* ==========================================================
   RÉCUPÉRATION DES MESSAGES ENVOYÉS
========================================================== */

async function getSentMessages()
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages/envoyes`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les messages envoyés."
        );
    }


    return await response.json();
}


/* ==========================================================
   ENVOI D'UN MESSAGE
========================================================== */

async function sendMessage(
    recipientType,
    recipientId,
    subject,
    content
)
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            destinataire_type:
                                recipientType,

                            destinataire_id:
                                Number(recipientId),

                            objet:
                                subject,

                            contenu:
                                content
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "Impossible d'envoyer le message."
        );
    }


    return data;
}


/* ==========================================================
   MARQUER UN MESSAGE COMME LU
========================================================== */

async function markMessageAsRead(
    messageId
)
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages/${messageId}/lu`,
                {
                    method:
                        "PUT",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    }
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de marquer le message comme lu."
        );
    }


    return await response.json();
}
/* ==========================================================
   SUPPRESSION DE MESSAGES REÇUS
========================================================== */

async function deleteReceivedMessages(
    messageIds
)
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages/recus`,
                {
                    method:
                        "DELETE",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            ids:
                                messageIds
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "Impossible de supprimer les messages."
        );
    }


    return data;
}
/* ==========================================================
   SUPPRESSION DE MESSAGES ENVOYÉS
========================================================== */

async function deleteSentMessages(
    messageIds
)
{
    if (!apiToken)
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/messages/envoyes`,
                {
                    method:
                        "DELETE",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    body:
                        JSON.stringify({
                            ids:
                                messageIds
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    let data = {};


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        data = {};
    }


    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "Impossible de supprimer les messages envoyés."
        );
    }


    return data;
}

/* ==========================================================
   MODIFICATION DES INFORMATIONS DU COMPTE ADMINISTRATEUR
========================================================== */

async function updateAdminAccount(
    nom,
    prenom,
    email,
    motDePasseActuel
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error("UNAUTHORIZED");
    }

    let response;

    try
    {
        response = await fetch(
            `${API_URL}/administrateur/mon-compte`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiToken}`
                },

                body: JSON.stringify({
                    nom: nom,
                    prenom: prenom,
                    email: email,
                    mot_de_passe_actuel: motDePasseActuel
                })
            }
        );
    }
    catch (error)
    {
        throw new Error("SERVER_UNAVAILABLE");
    }

    let data = {};

    try
    {
        data = await response.json();
    }
    catch (error)
    {
        data = {};
    }

    if (!response.ok)
    {
        throw new Error(
            data.error ||
            "Impossible de modifier les informations du compte."
        );
    }

    if (currentUser)
    {
        currentUser.nom = data.administrateur.nom;
        currentUser.prenom = data.administrateur.prenom;
        currentUser.email = data.administrateur.email;
    }

    return data;
}

/* ==========================================================
   SÉCURITÉ DU COMPTE ADMINISTRATEUR — REQUÊTE API
========================================================== */

async function requestAdminAccountSecurity(
    path,
    method,
    payload
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Session administrateur invalide"
        );
    }


    let response;


    try
    {
        response = await fetch(
            `${API_URL}/administrateur/mon-compte${path}`,
            {
                method: method,

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiToken}`
                },

                cache: "no-store",

                body: JSON.stringify(payload)
            }
        );
    }
    catch (error)
    {
        throw new Error(
            "Serveur indisponible"
        );
    }


    let data;


    try
    {
        data = await response.json();
    }
    catch (error)
    {
        throw new Error(
            "Réponse du serveur invalide"
        );
    }


       if (!response.ok)
    {
        const error = new Error(
            data.error ||
            "Impossible de poursuivre cette opération."
        );

        error.status =
            response.status;

        error.retry_after =
            Number(data.retry_after) || 0;

        throw error;
    }


   const expectedStatuses =
    method === "PUT"
        ? [202]
        : (
            path === "/totp/configuration" ||
            path === "/totp/confirmation" ||
            path === "/email/configuration"
        )
            ? [200, 202]
            : [200];


if (!expectedStatuses.includes(response.status))
{
    throw new Error(
        "Réponse inattendue du serveur."
    );
}


    if (
        method === "PUT" &&
        (
            typeof data.challenge_token !== "string" ||
            !data.challenge_token ||
            !Number.isFinite(data.expires_in) ||
            data.expires_in <= 0
        )
    )
    {
        throw new Error(
            "Demande de confirmation invalide."
        );
    }


    return data;
}


/* ==========================================================
   DEMANDE DE MODIFICATION DES INFORMATIONS PERSONNELLES
========================================================== */

async function updateAdminAccount(
    nom,
    prenom,
    email,
    motDePasseActuel
)
{
    return await requestAdminAccountSecurity(
        "",
        "PUT",
        {
            nom: nom,

            prenom: prenom,

            email: email,

            mot_de_passe_actuel:
                motDePasseActuel
        }
    );
}


/* ==========================================================
   CONFIRMATION DES INFORMATIONS PERSONNELLES
========================================================== */

async function confirmAdminAccount(
    nom,
    prenom,
    email,
    motDePasseActuel,
    challengeToken,
    code,
    nouveauCode = null
)
{
    const payload = {
        nom: nom,

        prenom: prenom,

        email: email,

        mot_de_passe_actuel:
            motDePasseActuel,

        challenge_token:
            challengeToken,

        code: code
    };


    if (nouveauCode !== null)
    {
        payload.nouveau_code =
            nouveauCode;
    }


    const data =
        await requestAdminAccountSecurity(
            "/confirmation",
            "POST",
            payload
        );


    if (
        currentUser &&
        data.administrateur
    )
    {
        currentUser.nom =
            data.administrateur.nom;

        currentUser.prenom =
            data.administrateur.prenom;

        currentUser.email =
            data.administrateur.email;
    }


    return data;
}


/* ==========================================================
   DEMANDE DE MODIFICATION DU MOT DE PASSE
========================================================== */

async function updateAdminPassword(
    motDePasseActuel,
    nouveauMotDePasse
)
{
    return await requestAdminAccountSecurity(
        "/mot-de-passe",
        "PUT",
        {
            mot_de_passe_actuel:
                motDePasseActuel,

            nouveau_mot_de_passe:
                nouveauMotDePasse
        }
    );
}


/* ==========================================================
   CONFIRMATION DE LA MODIFICATION DU MOT DE PASSE
========================================================== */

async function confirmAdminPassword(
    motDePasseActuel,
    nouveauMotDePasse,
    challengeToken,
    code
)
{
    return await requestAdminAccountSecurity(
        "/mot-de-passe/confirmation",
        "POST",
        {
            mot_de_passe_actuel:
                motDePasseActuel,

            nouveau_mot_de_passe:
                nouveauMotDePasse,

            challenge_token:
                challengeToken,

            code: code
        }
    );
}
/* ==========================================================
   STATUT DE LA DOUBLE AUTHENTIFICATION ADMINISTRATEUR
========================================================== */

async function getAdminTwoFactorStatus()
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Session administrateur invalide"
        );
    }


    let response;


    try
    {
        response = await fetch(
            `${API_URL}/auth/2fa/statut`,
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${apiToken}`
                },

                cache: "no-store"
            }
        );
    }
    catch (error)
    {
        throw new Error(
            "Serveur indisponible"
        );
    }


    let data;


    try
    {
        data = await response.json();
    }
    catch (error)
    {
        throw new Error(
            "Réponse du serveur invalide"
        );
    }


    if (!response.ok)
    {
        const error = new Error(
            data.error ||
            "Impossible de récupérer le statut 2FA."
        );

        error.status =
            response.status;

        throw error;
    }


    return data;
}
/* ==========================================================
   DEMANDE DE CONFIGURATION DU TOTP DE CONNEXION
========================================================== */

async function requestAdminTotpConfiguration(
    motDePasseActuel
)
{
    return await requestAdminAccountSecurity(
        "/totp/configuration",
        "POST",
        {
            mot_de_passe_actuel:
                motDePasseActuel
        }
    );
}


/* ==========================================================
   CONFIRMATION DU CODE EMAIL ET RÉCUPÉRATION DU SECRET TOTP
========================================================== */

async function confirmAdminTotpConfiguration(
    challengeToken,
    code
)
{
    return await requestAdminAccountSecurity(
        "/totp/confirmation",
        "POST",
        {
            challenge_token:
                challengeToken,

            code:
                code
        }
    );
}


/* ==========================================================
   ACTIVATION DU TOTP DE CONNEXION
========================================================== */

async function activateAdminTotp(
    challengeToken,
    code
)
{
    return await requestAdminAccountSecurity(
        "/totp/activation",
        "POST",
        {
            challenge_token:
                challengeToken,

            code:
                code
        }
    );
}
/* ==========================================================
   DEMANDE DE RETOUR À LA DOUBLE AUTHENTIFICATION PAR EMAIL
========================================================== */

async function requestAdminEmailConfiguration(
    motDePasseActuel
)
{
    return await requestAdminAccountSecurity(
        "/email/configuration",
        "POST",
        {
            mot_de_passe_actuel:
                motDePasseActuel
        }
    );
}


/* ==========================================================
   ACTIVATION DE LA DOUBLE AUTHENTIFICATION PAR EMAIL
========================================================== */

async function activateAdminEmail(
    motDePasseActuel,
    challengeToken,
    code
)
{
    return await requestAdminAccountSecurity(
        "/email/activation",
        "POST",
        {
            mot_de_passe_actuel:
                motDePasseActuel,

            challenge_token:
                challengeToken,

            code:
                code
        }
    );
}
/* ==========================================================
   SÉCURITÉ DES LICENCES — REQUÊTE API
========================================================== */

async function requestAdminLicenseSecurity(
    path,
    payload
)
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Session administrateur invalide"
        );
    }


    let response;


    try
    {
        response = await fetch(
            `${API_URL}/administrateur/licences${path}`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiToken}`
                },

                cache: "no-store",

                body: JSON.stringify(payload)
            }
        );
    }
    catch (error)
    {
        throw new Error(
            "Serveur indisponible"
        );
    }


    let data;


    try
    {
        data = await response.json();
    }
    catch (error)
    {
        throw new Error(
            "Réponse du serveur invalide"
        );
    }


    if (!response.ok)
    {
        const error = new Error(
            data.error ||
            "Impossible de poursuivre cette opération."
        );

        error.status =
            response.status;

        error.retry_after =
            Number(data.retry_after) || 0;

        throw error;
    }


    return data;
}


/* ==========================================================
   DEMANDE DU CODE E-MAIL DE GÉNÉRATION DES LICENCES
========================================================== */

async function requestAdminLicenseGenerationEmail(
    produitId,
    professeurId,
    typeLicence,
    quantite,
    periodicite
)
{
    return await requestAdminLicenseSecurity(
        "/securite/generation-email",
        {
            produit_id:
                Number(produitId),

            professeur_id:
                Number(professeurId),

            type_licence:
                typeLicence,

            quantite:
                Number(quantite),

            periodicite:
                periodicite
        }
    );
}


/* ==========================================================
   AUTORISATION DE GÉNÉRATION DES LICENCES PAR CODE E-MAIL
========================================================== */

async function authorizeAdminLicenseGeneration(
    produitId,
    professeurId,
    typeLicence,
    quantite,
    periodicite,
    challengeToken,
    code
)
{
    return await requestAdminLicenseSecurity(
        "/securite/autorisation",
        {
            produit_id:
                Number(produitId),

            professeur_id:
                Number(professeurId),

            type_licence:
                typeLicence,

            quantite:
                Number(quantite),

            periodicite:
                periodicite,

            challenge_token:
                challengeToken,

            code:
                code
        }
    );
}


/* ==========================================================
   GÉNÉRATION ADMINISTRATIVE DES LICENCES
========================================================== */

async function generateAdminLicenses(
    produitId,
    professeurId,
    typeLicence,
    quantite,
    periodicite,
    authorizationToken
)
{
    return await requestAdminLicenseSecurity(
        "",
        {
            produit_id:
                Number(produitId),

            professeur_id:
                Number(professeurId),

            type_licence:
                typeLicence,

            quantite:
                Number(quantite),

            periodicite:
                periodicite,

            authorization_token:
                authorizationToken
        }
    );
}
/* ==========================================================
   STATUT DE LA SÉCURITÉ DE GÉNÉRATION DES LICENCES
========================================================== */

async function getAdminLicenseSecurityStatus()
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Session administrateur invalide"
        );
    }


    let response;


    try
    {
        response = await fetch(
            `${API_URL}/administrateur/licences/securite/statut`,
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${apiToken}`
                },

                cache: "no-store"
            }
        );
    }
    catch (error)
    {
        throw new Error(
            "Serveur indisponible"
        );
    }


    let data;


    try
    {
        data = await response.json();
    }
    catch (error)
    {
        throw new Error(
            "Réponse du serveur invalide"
        );
    }


    if (!response.ok)
    {
        const error = new Error(
            data.error ||
            "Impossible de récupérer le statut de sécurité des licences."
        );

        error.status =
            response.status;

        throw error;
    }


    return data;
}
/* ==========================================================
   DEMANDE DE CONFIGURATION DE LA SÉCURITÉ DES LICENCES
========================================================== */

async function requestAdminLicenseSecurityConfiguration(
    motDePasseActuel
)
{
    return await requestAdminLicenseSecurity(
        "/securite/configuration",
        {
            mot_de_passe:
                motDePasseActuel
        }
    );
}


/* ==========================================================
   VÉRIFICATION DU CODE EMAIL DE CONFIGURATION DES LICENCES
========================================================== */

async function confirmAdminLicenseSecurityEmail(
    challengeToken,
    code
)
{
    return await requestAdminLicenseSecurity(
        "/securite/verification-email",
        {
            challenge_token:
                challengeToken,

            code:
                code
        }
    );
}
/* ==========================================================
   RÉCUPÉRATION DES LICENCES PAR L'ADMINISTRATEUR
========================================================== */

async function getAdminLicenses()
{
    if (
        !apiToken ||
        currentRole !== "administrateur"
    )
    {
        throw new Error(
            "Accès réservé aux administrateurs."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/administrateur/licences`,
                {
                    method:
                        "GET",

                    headers: {
                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    cache:
                        "no-store"
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "SERVER_UNAVAILABLE"
        );
    }


    if (
        response.status === 401
    )
    {
        throw new Error(
            "UNAUTHORIZED"
        );
    }


    if (
        response.status === 403
    )
    {
        throw new Error(
            "FORBIDDEN"
        );
    }


    if (!response.ok)
    {
        throw new Error(
            "Impossible de récupérer les licences."
        );
    }


    return await response.json();
}

/* ==========================================================
   ACTIVATION D'UNE LICENCE ÉLÈVE
========================================================== */

async function activateStudentLicense(
    cleLicence
)
{
    if (
        !apiToken ||
        currentRole !== "eleve"
    )
    {
        throw new Error(
            "Accès réservé aux élèves."
        );
    }


    let response;


    try
    {
        response =
            await fetch(
                `${API_URL}/eleves/licences/activation`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${apiToken}`
                    },

                    cache:
                        "no-store",

                    body:
                        JSON.stringify({
                            cle_licence:
                                cleLicence
                        })
                }
            );
    }
    catch (error)
    {
        throw new Error(
            "Serveur indisponible."
        );
    }


    let data;


    try
    {
        data =
            await response.json();
    }
    catch (error)
    {
        throw new Error(
            "Réponse du serveur invalide."
        );
    }


    if (!response.ok)
    {
        const error =
            new Error(
                data.error ||
                "Impossible d'activer la licence."
            );

        error.status =
            response.status;

        throw error;
    }


    return data;
}
/* ==========================================================
   VÉRIFICATION DE LA LICENCE ÉLÈVE
========================================================== */

async function getStudentLicenseStatus()
{
    if (
        !apiToken ||
        currentRole !== "eleve"
    )
    {
        throw new Error(
            "Accès réservé aux élèves."
        );
    }


    let response;


    try
    {
        response = await fetch(
            `${API_URL}/eleves/licences/statut`,
            {
                method: "GET",

                headers: {
                    "Authorization":
                        `Bearer ${apiToken}`
                },

                cache: "no-store"
            }
        );
    }
    catch (error)
    {
        throw new Error(
            "Serveur indisponible."
        );
    }


    let data;


    try
    {
        data = await response.json();
    }
    catch (error)
    {
        throw new Error(
            "Réponse du serveur invalide."
        );
    }


    if (!response.ok)
    {
        const error = new Error(
            data.error ||
            "Impossible de vérifier la licence."
        );

        error.status = response.status;

        throw error;
    }


    if (
        typeof data.licence_active !== "boolean"
    )
    {
        throw new Error(
            "Statut de licence invalide."
        );
    }


    return data;
}
