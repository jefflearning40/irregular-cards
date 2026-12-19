"use strict";

/* ==========================================================
   ÉLÉMENTS HTML
========================================================== */

const licenseModal =
    document.getElementById("license-modal");

const licenseModalClose =
    document.getElementById("license-modal-close");

const licenseForm =
    document.getElementById("license-form");

const licenseKey =
    document.getElementById("license-key");

const licenseMessage =
    document.getElementById("license-message");

const licenseActivateButton =
    document.getElementById("license-activate-button");

const licenseLaterButton =
    document.getElementById("license-later-button");


/* ==========================================================
   OUVERTURE DE LA MODALE
========================================================== */

function openLicenseModal()
{
    licenseForm.reset();

    licenseMessage.textContent = "";

    licenseMessage.classList.remove(
        "license-message--error",
        "license-message--success"
    );

    licenseActivateButton.disabled = true;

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
    licenseForm.reset();

    licenseMessage.textContent = "";

    licenseActivateButton.disabled = true;

    licenseModal.hidden = true;

    licenseModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.getElementById("learning-button").focus();
}


/* ==========================================================
   FORMATAGE DE LA CLÉ DE LICENCE
========================================================== */

licenseKey.addEventListener(
    "input",
    () =>
    {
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

let licenseActivationInProgress = false;


licenseForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        if (licenseActivationInProgress)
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


            licenseMessage.classList.add(
                "license-message--success"
            );


            licenseMessage.textContent =
                data.message ||
                "Votre licence a été activée avec succès.";


            licenseKey.value = "";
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

            licenseKey.disabled = false;

            licenseModalClose.disabled = false;

            licenseLaterButton.disabled = false;


            licenseActivateButton.disabled =
                licenseKey.value.replace(/-/g, "").length !== 16;


            licenseActivateButton.textContent =
                "Activer ma licence";
        }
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

            closeLicenseModal();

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
            licenseLaterButton
        ].filter(element => !element.disabled);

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