"use strict";

/* ==========================================================
   ÉLÉMENTS HTML
========================================================== */

const demoVideoModal =
    document.getElementById("demo-video-modal");

const demoVideoPlayer =
    document.getElementById("demo-video-player");

const demoVideoPlaceholder =
    document.getElementById("demo-video-placeholder");

const demoVideoClose =
    document.getElementById("demo-video-close");

const demoVideoLogin =
    document.getElementById("demo-video-login");

const demoVideoTitle =
    document.getElementById("demo-video-title");

const demoVideoDescription =
    demoVideoTitle.nextElementSibling;


/* ==========================================================
   CONFIGURATION DES VIDÉOS
========================================================== */

const DEMO_VIDEOS = {
    quiz:
    {
        src: "assets/videos/Demo-Traversee1.mp4",

        title: "Découvrez la traversée !",

        description:
            "Embarquez avec le professeur Basil " +
            "pour découvrir le quiz des verbes irréguliers.",

        label:
            "Vidéo de démonstration du quiz",

        loginLabel:
            "Se connecter pour jouer",

        buttonId:
            "quiz-button"
    },

    classroom:
    {
        src: "assets/videos/demo-classroom.mp4",

        title: "Découvrez notre salle de classe !",

        description:
            "Retrouvez le professeur Basil " +
            "dans notre salle d'apprentissage " +
            "des verbes irréguliers anglais.",

        label:
            "Vidéo de démonstration de la salle de classe",

        loginLabel:
            "Se connecter pour apprendre",

        buttonId:
            "learning-button"
    }
};


/* ==========================================================
   DÉMONSTRATION ACTUELLE
========================================================== */

let currentDemoVideo = "quiz";


/* ==========================================================
   OUVERTURE ET LECTURE AUTOMATIQUE
========================================================== */

function openDemoVideoModal(type = "quiz")
{
    currentDemoVideo =
        type === "classroom"
            ? "classroom"
            : "quiz";

    const config =
        DEMO_VIDEOS[currentDemoVideo];


    /* ======================================================
       ARRÊT DE LA VIDÉO PRÉCÉDENTE
    ====================================================== */

    demoVideoPlayer.pause();

    stopProfessorVoice();


    /* ======================================================
       ACTUALISATION DU CONTENU
    ====================================================== */

    demoVideoTitle.textContent =
        config.title;

    demoVideoDescription.textContent =
        config.description;

    demoVideoLogin.textContent =
        config.loginLabel;

    demoVideoPlayer.setAttribute(
        "aria-label",
        config.label
    );


    /* ======================================================
       CHARGEMENT DE LA VIDÉO
    ====================================================== */

    demoVideoPlayer.src =
        config.src;

    demoVideoPlayer.load();


    /* ======================================================
       AFFICHAGE DE LA MODALE
    ====================================================== */

    demoVideoModal.hidden = false;

    demoVideoModal.classList.add(
        "demo-video-modal--open"
    );

    demoVideoModal.setAttribute(
        "aria-hidden",
        "false"
    );

    demoVideoPlayer.hidden = false;

    demoVideoPlaceholder.hidden = true;


    /* ======================================================
       LECTURE AUTOMATIQUE
    ====================================================== */

    demoVideoPlayer.play().catch(
        (error) =>
        {
            console.error(
                "Impossible de démarrer la vidéo :",
                error
            );
        }
    );

    demoVideoClose.focus();
}


/* ==========================================================
   FERMETURE
========================================================== */

function closeDemoVideoModal()
{
    demoVideoPlayer.pause();

    demoVideoPlayer.currentTime = 0;

    demoVideoModal.classList.remove(
        "demo-video-modal--open"
    );

    demoVideoModal.hidden = true;

    demoVideoModal.setAttribute(
        "aria-hidden",
        "true"
    );


    /* ======================================================
       RESTITUTION DU FOCUS
    ====================================================== */

    const button =
        document.getElementById(
            DEMO_VIDEOS[currentDemoVideo].buttonId
        );

    if (button)
    {
        button.focus();
    }
}


/* ==========================================================
   CHARGEMENT DE LA VIDÉO
========================================================== */

demoVideoPlayer.addEventListener(
    "loadedmetadata",
    () =>
    {
        demoVideoPlayer.hidden = false;

        demoVideoPlaceholder.hidden = true;
    }
);

demoVideoPlayer.addEventListener(
    "error",
    () =>
    {
        demoVideoPlayer.hidden = true;

        demoVideoPlaceholder.hidden = false;
    }
);


/* ==========================================================
   FERMETURE PAR BOUTON
========================================================== */

demoVideoClose.addEventListener(
    "click",
    closeDemoVideoModal
);


/* ==========================================================
   FERMETURE PAR ÉCHAP
========================================================== */

document.addEventListener(
    "keydown",
    (event) =>
    {
        if (
            event.key === "Escape" &&
            !demoVideoModal.hidden
        )
        {
            closeDemoVideoModal();
        }
    }
);


/* ==========================================================
   ACCÈS CONNEXION
========================================================== */

demoVideoLogin.addEventListener(
    "click",
    () =>
    {
        closeDemoVideoModal();

        openLoginModal();
    }
);