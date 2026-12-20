
"use strict";


/* ==========================================================
   ÉLÉMENTS HTML
========================================================== */

const difficultyButtons =
    document.querySelectorAll(
        "[data-difficulty]"
    );

const quizButton =
    document.getElementById(
        "quiz-button"
    );

const quizModal =
    document.getElementById(
        "quiz-modal"
    );

const quizStartButton =
    document.getElementById(
        "quiz-start-button"
    );

const quizModalCloseButton =
    document.getElementById(
        "quiz-modal-close-button"
    );


/* ==========================================================
   ÉTAT DU QUIZ
========================================================== */

let selectedDifficulty = null;


/* ==========================================================
   VALIDATION
========================================================== */

function updateQuizStartButton()
{
    quizStartButton.disabled =
        !selectedDifficulty;
}


/* ==========================================================
   ANNONCES VOCALES DE LA MODALE
========================================================== */

function speakQuizModalLabel(message)
{
    if (
        !window.irregularAudio ||
        !window.irregularAudio.isVoiceEnabled() ||
        !("speechSynthesis" in window)
    )
    {
        return;
    }

    try
    {
        const utterance =
            new SpeechSynthesisUtterance(
                message
            );

        const settings =
            window.irregularAudio.getSettings();

        utterance.lang = "fr-FR";

        utterance.rate = 0.8;

        utterance.volume =
            settings.voiceVolume / 100;

        const voices =
            window.speechSynthesis.getVoices();

        utterance.voice =
            voices.find(
                voice =>
                    voice.name ===
                    "Microsoft Paul - French (France)"
            ) ||
            voices.find(
                voice =>
                    voice.lang === "fr-FR"
            ) ||
            null;

        window.speechSynthesis.cancel();

        window.speechSynthesis.speak(
            utterance
        );
    }
    catch (error)
    {
        console.error(
            "[AUDIO] Modale du quiz :",
            error
        );
    }
}


/* ==========================================================
   TITRE DE LA MODALE AU SURVOL
========================================================== */

const quizModalTitle =
    quizModal.querySelector("h2");

if (quizModalTitle)
{
    quizModalTitle.addEventListener(
        "mouseenter",
        () =>
        {
            speakQuizModalLabel(
                "Prépare ton quiz"
            );
        }
    );
}


/* ==========================================================
   DIFFICULTÉS AU SURVOL
========================================================== */

const difficultyVoiceLabels = {
    easy: "Facile",
    medium: "Moyen",
    hard: "Difficile"
};

difficultyButtons.forEach(
    (button) =>
    {
        button.addEventListener(
            "mouseenter",
            () =>
            {
                const difficulty =
                    button.dataset.difficulty;

                const message =
                    difficultyVoiceLabels[difficulty];

                if (message)
                {
                    speakQuizModalLabel(
                        message
                    );
                }
            }
        );
    }
);


/* ==========================================================
   BOUTON DÉMARRER LE QUIZ AU SURVOL
========================================================== */

quizStartButton.addEventListener(
    "mouseenter",
    () =>
    {
        speakQuizModalLabel(
            "Démarrer le quiz"
        );
    }
);


/* ==========================================================
   BOUTON FERMER AU SURVOL
========================================================== */

quizModalCloseButton.addEventListener(
    "mouseenter",
    () =>
    {
        speakQuizModalLabel(
            "Fermer la préparation du quiz"
        );
    }
);


/* ==========================================================
   SÉLECTION DE LA DIFFICULTÉ
========================================================== */

difficultyButtons.forEach(
    (button) =>
    {
        button.addEventListener(
            "click",
            () =>
            {
                selectedDifficulty =
                    button.dataset.difficulty;


                difficultyButtons.forEach(
                    (item) =>
                    {
                        item.classList.remove(
                            "quiz-choice--selected"
                        );
                    }
                );


                button.classList.add(
                    "quiz-choice--selected"
                );


                updateQuizStartButton();
            }
        );
    }
);


/* ==========================================================
   FERMETURE DE LA MODALE
========================================================== */

function closeQuizModal()
{
    quizModal.classList.remove(
        "quiz-modal--open"
    );

    quizModal.setAttribute(
        "aria-hidden",
        "true"
    );

    selectedDifficulty = null;

    difficultyButtons.forEach(
        (button) =>
        {
            button.classList.remove(
                "quiz-choice--selected"
            );
        }
    );

    updateQuizStartButton();

    if ("speechSynthesis" in window)
    {
        window.speechSynthesis.cancel();
    }

    quizButton.focus();
}


/* ==========================================================
   BOUTON FERMER LA MODALE
========================================================== */

quizModalCloseButton.addEventListener(
    "click",
    () =>
    {
        closeQuizModal();
    }
);



/* ==========================================================
   OUVERTURE DU QUIZ OU DE LA DÉMONSTRATION
========================================================== */

let quizLicenseCheckInProgress = false;


quizButton.addEventListener(
    "click",
    async () =>
    {
        if (quizLicenseCheckInProgress)
        {
            return;
        }


        /* VISITEUR NON CONNECTÉ */

        if (
            !apiToken ||
            currentRole !== "eleve"
        )
        {
            openDemoVideoModal();

            return;
        }


        /* ÉLÈVE CONNECTÉ */

        const sessionToken =
            apiToken;


        quizLicenseCheckInProgress = true;


        try
        {
            const licenseStatus =
                await getStudentLicenseStatus();


            if (
                apiToken !== sessionToken ||
                currentRole !== "eleve" ||
                !currentStudent
            )
            {
                return;
            }


            if (!licenseStatus.licence_active)
            {
                openLicenseModal(licenseStatus);

                return;
            }


            quizModal.classList.add(
                "quiz-modal--open"
            );


            quizModal.setAttribute(
                "aria-hidden",
                "false"
            );
        }
        catch (error)
        {
            if (apiToken !== sessionToken)
            {
                return;
            }


            console.error(error);


            alert(
                "Impossible de vérifier votre licence. Veuillez réessayer ultérieurement."
            );
        }
        finally
        {
            quizLicenseCheckInProgress = false;
        }
    }
);


/* ==========================================================
   DÉMARRAGE DU QUIZ
========================================================== */

quizStartButton.addEventListener(
    "click",
    async () =>
    {
        if (
            !selectedDifficulty ||
            quizLicenseCheckInProgress ||
            !apiToken ||
            currentRole !== "eleve" ||
            !currentStudent
        )
        {
            return;
        }


        const sessionToken =
            apiToken;


        const difficulty =
            selectedDifficulty;


        quizLicenseCheckInProgress = true;

        quizStartButton.disabled = true;


        try
        {
            const licenseStatus =
                await getStudentLicenseStatus();


            if (
                apiToken !== sessionToken ||
                currentRole !== "eleve" ||
                !currentStudent ||
                selectedDifficulty !== difficulty ||
                !quizModal.classList.contains(
                    "quiz-modal--open"
                )
            )
            {
                return;
            }


            if (!licenseStatus.licence_active)
            {
                closeQuizModal();

                openLicenseModal(licenseStatus);

                return;
            }


            const questionCount =
                QUIZ_CONFIG[
                    difficulty
                ].questions;


            quizModal.classList.remove(
                "quiz-modal--open"
            );


            quizModal.setAttribute(
                "aria-hidden",
                "true"
            );


            initialiseQuizGame(
                difficulty
            );


            startForwardCrossing(
                questionCount,
                false
            );
        }
        catch (error)
        {
            if (apiToken !== sessionToken)
            {
                return;
            }


            console.error(error);


            alert(
                "Impossible de démarrer le quiz. Veuillez réessayer ultérieurement."
            );
        }
        finally
        {
            quizLicenseCheckInProgress = false;

            updateQuizStartButton();
        }
    }
);
