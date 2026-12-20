"use strict";


/* ==========================================================
   ÉLÉMENTS HTML
========================================================== */

const learningButton =
    document.getElementById("learning-button");

const classroomBackButton =
    document.getElementById("classroom-back-button");

const returnButton =
    document.getElementById("return-button");

const crossingButton =
    document.getElementById("start-crossing");

const statisticsButton =
    document.getElementById("statistics-button");

const statisticsBackButton =
    document.getElementById("statistics-back-button");


/* ==========================================================
   ACCÈS À LA SALLE DE CLASSE
========================================================== */

let classroomLicenseCheckInProgress = false;


learningButton.addEventListener(
    "click",
    async () =>
    {
        if (classroomLicenseCheckInProgress)
        {
            return;
        }


        if (
            currentRole === "eleve" &&
            currentStudent &&
            apiToken
        )
        {
            const sessionToken =
                apiToken;


            classroomLicenseCheckInProgress = true;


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


                if (licenseStatus.licence_active)
                {
                    showClassroom();
                }
                else
                {
                    openLicenseModal(licenseStatus);
                }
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
                classroomLicenseCheckInProgress = false;
            }


            return;
        }


        openDemoVideoModal("classroom");
    }
);


/* ==========================================================
   ÉVÉNEMENTS
========================================================== */

classroomBackButton.addEventListener(
    "click",
    showDeparture
);


returnButton.addEventListener(
    "click",
    startQuizReturn
);


crossingButton.addEventListener(
    "click",
    advanceBoat
);


/* ==========================================================
   STATISTIQUES
========================================================== */

let statisticsLicenseCheckInProgress = false;


statisticsButton.addEventListener(
    "click",
    async () =>
    {
        if (statisticsLicenseCheckInProgress)
        {
            return;
        }


        if (
            currentRole !== "eleve" ||
            !currentStudent ||
            !apiToken
        )
        {
            return;
        }


        const sessionToken =
            apiToken;


        statisticsLicenseCheckInProgress = true;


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


            showStatistics();

            await loadStudentStatistics();
        }
        catch (error)
        {
            if (apiToken !== sessionToken)
            {
                return;
            }


            console.error(error);


            alert(
                "Impossible de charger vos statistiques. Veuillez réessayer ultérieurement."
            );
        }
        finally
        {
            statisticsLicenseCheckInProgress = false;
        }
    }
);


statisticsBackButton.addEventListener(
    "click",
    () =>
    {
        if (
            currentRole ===
            "professeur"
        )
        {
            showTeacher();

            return;
        }

        showDeparture();
    }
);


/* ==========================================================
   REDIMENSIONNEMENT
========================================================== */

window.addEventListener(
    "resize",
    handleResize
);


/* ==========================================================
   PROFESSEUR DE DÉPART
========================================================== */

professeurDepart.addEventListener(
    "load",
    initialiseDepartureProfessor
);


/* ==========================================================
   INITIALISATION
========================================================== */

boat.src =
    BOAT_IMAGE;


setBoatDirection();


stopWake();


showDeparture();