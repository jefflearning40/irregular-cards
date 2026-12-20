"use strict";

/* ==========================================================
   ÉLÉMENTS HTML
========================================================== */

const licenseModal =
    document.getElementById("license-modal");

const licenseModalClose =
    document.getElementById("license-modal-close");

const licenseModalTitle =
    document.getElementById("license-modal-title");

const licenseModalDescription =
    document.getElementById("license-modal-description");

const licenseForm =
    document.getElementById("license-form");

const licenseField =
    document.getElementById("license-field");

const licenseKey =
    document.getElementById("license-key");

const licenseMessage =
    document.getElementById("license-message");

const licenseActivateButton =
    document.getElementById("license-activate-button");

const licenseLaterButton =
    document.getElementById("license-later-button");

const licenseAccessButton =
    document.getElementById("license-access-button");

const licenseInformation =
    document.getElementById("license-information");


/* ==========================================================
   ÉTAT DE L'ACTIVATION
========================================================== */

let licenseActivationInProgress = false;

let licenseActivationSuccessful = false;

let licenseActivationSession = null;


/* ==========================================================
   AFFICHAGE DES ÉLÉMENTS
========================================================== */

function setLicenseElementVisibility(
    element,
    visible
)
{
    element.hidden = !visible;

    element.style.display =
        visible ? "" : "none";
}


/* ==========================================================
   ÉTAT INITIAL DE LA MODALE
========================================================== */

function resetLicenseModal()
{
    licenseActivationSuccessful = false;

    licenseActivationSession = null;

    licenseForm.reset();


    licenseModalTitle.textContent =
        "Activation de la licence";

    licenseModalDescription.textContent =
        "Saisissez la clé de licence transmise par votre professeur pour débloquer votre espace d'apprentissage.";


    licenseMessage.textContent = "";

    licenseMessage.classList.remove(
        "license-message--error",
        "license-message--success"
    );


    setLicenseElementVisibility(
        licenseField,
        true
    );

    setLicenseElementVisibility(
        licenseActivateButton,
        true
    );

    setLicenseElementVisibility(
        licenseLaterButton,
        true
    );

    setLicenseElementVisibility(
        licenseInformation,
        true
    );

    setLicenseElementVisibility(
        licenseAccessButton,
        false
    );


    licenseKey.disabled = false;

    licenseActivateButton.disabled = true;

    licenseAccessButton.disabled = true;

    licenseModalClose.disabled = false;

    licenseLaterButton.disabled = false;


    licenseActivateButton.textContent =
        "Activer ma licence";
}


/* ==========================================================
   OUVERTURE DE LA MODALE
========================================================== */

function openLicenseModal(licenseStatus = null)
{
    if (licenseActivationInProgress)
    {
        return;
    }


    resetLicenseModal();


    switch (licenseStatus?.statut_licence)
    {
        case "expiree":
        {
            const dateExpiration =
                licenseStatus.licence?.date_expiration_formatee;


            licenseModalTitle.textContent =
                "Votre licence a expiré";


            licenseModalDescription.textContent =
                (
                    dateExpiration
                        ? `Votre licence est arrivée à expiration le ${dateExpiration}.`
                        : "Votre licence est arrivée à expiration."
                ) +
                " Veuillez contacter votre professeur afin d'obtenir une nouvelle clé de licence et retrouver l'accès à votre espace d'apprentissage.";

            break;
        }


        case "suspendue":
        {
            licenseModalTitle.textContent =
                "Votre licence est suspendue";


            licenseModalDescription.textContent =
                "Votre licence est actuellement suspendue. Veuillez contacter votre professeur afin de régulariser votre situation.";

            break;
        }


        case "revoquee":
        {
            licenseModalTitle.textContent =
                "Votre licence a été révoquée";


            licenseModalDescription.textContent =
                "Votre licence n'est plus valide. Veuillez contacter votre professeur afin d'obtenir une nouvelle clé de licence.";

            break;
        }


        case "non_active":
        {
            licenseModalTitle.textContent =
                "Votre licence n'est pas active";


            licenseModalDescription.textContent =
                "Veuillez contacter votre professeur ou saisir une clé de licence valide pour accéder à votre espace d'apprentissage.";

            break;
        }


        default:
        {
            break;
        }
    }


    licenseModal.hidden = false;

    licenseModal.setAttribute(
        "aria-hidden",
        "false"
    );

    licenseKey.focus();
}


/* ==========================================================
   FERMETURE DE LA MODALE
========================================================== */

function closeLicenseModal()
{
    if (licenseActivationInProgress)
    {
        return;
    }


    licenseModal.hidden = true;

    licenseModal.setAttribute(
        "aria-hidden",
        "true"
    );


    resetLicenseModal();


    document.getElementById(
        "learning-button"
    ).focus();
}


/* ==========================================================
   AFFICHAGE APRÈS ACTIVATION RÉUSSIE
========================================================== */

function showLicenseActivationSuccess(
    message
)
{
    licenseActivationSuccessful = true;

    licenseActivationSession = apiToken;


    licenseModalTitle.textContent =
        "Licence activée";


    licenseModalDescription.textContent =
        "Votre espace d'apprentissage est désormais accessible.";


    licenseKey.value = "";

    licenseKey.disabled = true;


    licenseMessage.classList.remove(
        "license-message--error"
    );

    licenseMessage.classList.add(
        "license-message--success"
    );

    licenseMessage.textContent =
        message ||
        "Votre licence a été activée avec succès.";


    setLicenseElementVisibility(
        licenseField,
        false
    );

    setLicenseElementVisibility(
        licenseActivateButton,
        false
    );

    setLicenseElementVisibility(
        licenseLaterButton,
        false
    );

    setLicenseElementVisibility(
        licenseInformation,
        false
    );

    setLicenseElementVisibility(
        licenseAccessButton,
        true
    );


    licenseActivateButton.disabled = true;

    licenseLaterButton.disabled = true;

    licenseAccessButton.disabled = false;


    licenseAccessButton.focus();
}


/* ==========================================================
   FORMATAGE DE LA CLÉ DE LICENCE
========================================================== */

licenseKey.addEventListener(
    "input",
    () =>
    {
        if (
            licenseActivationInProgress ||
            licenseActivationSuccessful
        )
        {
            return;
        }


        const value = licenseKey.value
            .toUpperCase()
            .replace(/[^A-Z0-9]/g, "")
            .slice(0, 16);


        licenseKey.value =
            value.match(/.{1,4}/g)?.join("-") || "";


        licenseActivateButton.disabled =
            value.length !== 16;


        licenseMessage.textContent = "";

        licenseMessage.classList.remove(
            "license-message--error",
            "license-message--success"
        );
    }
);


/* ==========================================================
   ACTIVATION DE LA LICENCE
========================================================== */

licenseForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        if (
            licenseActivationInProgress ||
            licenseActivationSuccessful
        )
        {
            return;
        }


        const cleLicence =
            licenseKey.value.trim().toUpperCase();


        licenseMessage.classList.remove(
            "license-message--error",
            "license-message--success"
        );


        if (
            !/^[A-Z0-9]{4}(?:-[A-Z0-9]{4}){3}$/.test(cleLicence)
        )
        {
            licenseMessage.classList.add(
                "license-message--error"
            );

            licenseMessage.textContent =
                "Format de clé de licence invalide.";

            return;
        }


        const sessionToken =
            apiToken;


        licenseActivationInProgress = true;

        licenseKey.disabled = true;

        licenseActivateButton.disabled = true;

        licenseModalClose.disabled = true;

        licenseLaterButton.disabled = true;


        licenseActivateButton.textContent =
            "Activation en cours...";


        licenseMessage.textContent =
            "Vérification de votre clé de licence...";


        try
        {
            const data =
                await activateStudentLicense(
                    cleLicence
                );


            if (
                apiToken !== sessionToken ||
                currentRole !== "eleve" ||
                licenseModal.hidden
            )
            {
                return;
            }


            if (
                !data.licence ||
                data.licence.statut !== "active"
            )
            {
                throw new Error(
                    "Réponse d'activation invalide."
                );
            }


            showLicenseActivationSuccess(
                data.message
            );
        }
        catch (error)
        {
            if (
                apiToken !== sessionToken ||
                licenseModal.hidden
            )
            {
                return;
            }


            licenseMessage.classList.add(
                "license-message--error"
            );


            licenseMessage.textContent =
                error.message ||
                "Impossible d'activer votre licence.";
        }
        finally
        {
            licenseActivationInProgress = false;

            licenseModalClose.disabled = false;


            if (!licenseActivationSuccessful)
            {
                licenseKey.disabled = false;

                licenseLaterButton.disabled = false;


                licenseActivateButton.disabled =
                    licenseKey.value.replace(/-/g, "").length !== 16;


                licenseActivateButton.textContent =
                    "Activer ma licence";
            }
        }
    }
);


/* ==========================================================
   ACCÉDER À MON ESPACE D'APPRENTISSAGE
========================================================== */

licenseAccessButton.addEventListener(
    "click",
    () =>
    {
        if (
            licenseActivationInProgress ||
            !licenseActivationSuccessful ||
            !apiToken ||
            apiToken !== licenseActivationSession ||
            currentRole !== "eleve" ||
            !currentStudent
        )
        {
            return;
        }


        closeLicenseModal();

        showClassroom();
    }
);


/* ==========================================================
   BOUTON DE FERMETURE
========================================================== */

licenseModalClose.addEventListener(
    "click",
    closeLicenseModal
);


/* ==========================================================
   ACTIVER PLUS TARD
========================================================== */

licenseLaterButton.addEventListener(
    "click",
    closeLicenseModal
);


/* ==========================================================
   ACCESSIBILITÉ CLAVIER
========================================================== */

licenseModal.addEventListener(
    "keydown",
    (event) =>
    {
        if (event.key === "Escape")
        {
            event.preventDefault();

            if (!licenseActivationInProgress)
            {
                closeLicenseModal();
            }

            return;
        }


        if (event.key !== "Tab")
        {
            return;
        }


        const focusableElements = [
            licenseModalClose,
            licenseKey,
            licenseActivateButton,
            licenseLaterButton,
            licenseAccessButton
        ].filter(
            element =>
                !element.disabled &&
                !element.hidden &&
                element.getClientRects().length > 0
        );


        if (focusableElements.length === 0)
        {
            event.preventDefault();

            return;
        }


        const firstElement =
            focusableElements[0];


        const lastElement =
            focusableElements[
                focusableElements.length - 1
            ];


        if (
            event.shiftKey &&
            document.activeElement === firstElement
        )
        {
            event.preventDefault();

            lastElement.focus();
        }
        else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        )
        {
            event.preventDefault();

            firstElement.focus();
        }
    }
);


/* ==========================================================
   INITIALISATION
========================================================== */

resetLicenseModal();