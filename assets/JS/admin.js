"use strict";


/* ==========================================================
   ÉLÉMENTS HTML
========================================================== */
/* ==========================================================
   ÉLÉMENTS HTML — MESSAGERIE ADMINISTRATEUR
========================================================== */

const adminMessagesReceivedButton =
    document.getElementById(
        "admin-messages-received-button"
    );


const adminMessagesSentButton =
    document.getElementById(
        "admin-messages-sent-button"
    );


const adminMessagesNewButton =
    document.getElementById(
        "admin-messages-new-button"
    );


const adminMessagesList =
    document.getElementById(
        "admin-messages-list"
    );


const adminMessagesForm =
    document.getElementById(
        "admin-messages-form"
    );


const adminMessagesRecipient =
    document.getElementById(
        "admin-messages-recipient"
    );

const adminMessagesRecipientButton =
    document.getElementById(
        "admin-messages-recipient-button"
    );


const adminMessagesRecipientList =
    document.getElementById(
        "admin-messages-recipient-list"
    );


const adminMessagesSubject =
    document.getElementById(
        "admin-messages-subject"
    );


const adminMessagesContent =
    document.getElementById(
        "admin-messages-content"
    );


const adminMessagesFormMessage =
    document.getElementById(
        "admin-messages-form-message"
    );


const adminMessagesSendButton =
    document.getElementById(
        "admin-messages-send-button"
    );

const adminTeacherCount =
    document.getElementById(
        "admin-teacher-count"
    );


const adminStudentCount =
    document.getElementById(
        "admin-student-count"
    );


const adminTeacherTableBody =
    document.getElementById(
        "admin-teacher-table-body"
    );


const adminDashboardView =
    document.getElementById(
        "admin-dashboard-view"
    );


const adminTeachersView =
    document.getElementById(
        "admin-teachers-view"
    );


const adminTeacherBackButton =
    document.getElementById(
        "admin-teacher-back-button"
    );


const adminTransferAllButton =
    document.getElementById(
        "admin-transfer-all-button"
    );


const adminSelectedTeacherId =
    document.getElementById(
        "admin-selected-teacher-id"
    );


const adminSelectedTeacherName =
    document.getElementById(
        "admin-selected-teacher-name"
    );


const adminSelectedTeacherEmail =
    document.getElementById(
        "admin-selected-teacher-email"
    );


const adminSelectedTeacherStudentCount =
    document.getElementById(
        "admin-selected-teacher-student-count"
    );


const adminTeacherStudentTableBody =
    document.getElementById(
        "admin-teacher-student-table-body"
    );

    /* ==========================================================
   ÉLÉMENTS HTML — MODIFICATION PROFESSEUR
========================================================== */

const adminTeacherEditButton =
    document.getElementById(
        "admin-teacher-edit-button"
    );


const adminEditTeacherModal =
    document.getElementById(
        "admin-edit-teacher-modal"
    );


const adminEditTeacherCloseButton =
    document.getElementById(
        "admin-edit-teacher-close-button"
    );


const adminEditTeacherForm =
    document.getElementById(
        "admin-edit-teacher-form"
    );


const adminEditTeacherName =
    document.getElementById(
        "admin-edit-teacher-name"
    );


const adminEditTeacherFirstname =
    document.getElementById(
        "admin-edit-teacher-firstname"
    );


const adminEditTeacherEmail =
    document.getElementById(
        "admin-edit-teacher-email"
    );


const adminEditTeacherMessage =
    document.getElementById(
        "admin-edit-teacher-message"
    );


const adminEditTeacherCancelButton =
    document.getElementById(
        "admin-edit-teacher-cancel-button"
    );


const adminEditTeacherConfirmButton =
    document.getElementById(
        "admin-edit-teacher-confirm-button"
    );

/* ==========================================================
   ÉLÉMENTS HTML — LISTE GLOBALE DES ÉLÈVES
========================================================== */

const adminStudentTableBody =
    document.getElementById(
        "admin-student-table-body"
    );


/* ==========================================================
   ÉLÉMENTS HTML — GESTION D'UN ÉLÈVE
========================================================== */

const adminStudentsList =
    document.getElementById(
        "admin-students-list"
    );


const adminStudentManagement =
    document.getElementById(
        "admin-student-management"
    );


const adminStudentBackButton =
    document.getElementById(
        "admin-student-back-button"
    );


const adminSelectedStudentId =
    document.getElementById(
        "admin-selected-student-id"
    );


const adminSelectedStudentName =
    document.getElementById(
        "admin-selected-student-name"
    );


const adminSelectedStudentEmail =
    document.getElementById(
        "admin-selected-student-email"
    );


const adminSelectedStudentTeacher =
    document.getElementById(
        "admin-selected-student-teacher"
    );


const adminStudentTransferButton =
    document.getElementById(
        "admin-student-transfer-button"
    );


const adminStudentEditButton =
    document.getElementById(
        "admin-student-edit-button"
    );


const adminStudentPasswordButton =
    document.getElementById(
        "admin-student-password-button"
    );


const adminStudentDeleteButton =
    document.getElementById(
        "admin-student-delete-button"
    );


/* ==========================================================
   ÉLÉMENTS HTML — MODALE MODIFICATION ÉLÈVE
========================================================== */

const adminEditStudentModal =
    document.getElementById(
        "admin-edit-student-modal"
    );


const adminEditStudentCloseButton =
    document.getElementById(
        "admin-edit-student-close-button"
    );


const adminEditStudentForm =
    document.getElementById(
        "admin-edit-student-form"
    );


const adminEditStudentName =
    document.getElementById(
        "admin-edit-student-name"
    );


const adminEditStudentFirstname =
    document.getElementById(
        "admin-edit-student-firstname"
    );


const adminEditStudentEmail =
    document.getElementById(
        "admin-edit-student-email"
    );


const adminEditStudentMessage =
    document.getElementById(
        "admin-edit-student-message"
    );


const adminEditStudentCancelButton =
    document.getElementById(
        "admin-edit-student-cancel-button"
    );


const adminEditStudentConfirmButton =
    document.getElementById(
        "admin-edit-student-confirm-button"
    );


/* ==========================================================
   ÉLÉMENTS HTML — MODALE SUPPRESSION ÉLÈVE
========================================================== */

const adminDeleteStudentModal =
    document.getElementById(
        "admin-delete-student-modal"
    );


const adminDeleteStudentName =
    document.getElementById(
        "admin-delete-student-name"
    );


const adminDeleteStudentEmail =
    document.getElementById(
        "admin-delete-student-email"
    );


const adminDeleteStudentTeacher =
    document.getElementById(
        "admin-delete-student-teacher"
    );


const adminDeleteStudentMessage =
    document.getElementById(
        "admin-delete-student-message"
    );


const adminDeleteStudentCancelButton =
    document.getElementById(
        "admin-delete-student-cancel-button"
    );


const adminDeleteStudentConfirmButton =
    document.getElementById(
        "admin-delete-student-confirm-button"
    );


/* ==========================================================
   ÉLÉMENTS HTML — MODALE TRANSFERT
========================================================== */

const adminTransferModal =
    document.getElementById(
        "admin-transfer-modal"
    );


const adminTransferCloseButton =
    document.getElementById(
        "admin-transfer-close-button"
    );


const adminTransferCancelButton =
    document.getElementById(
        "admin-transfer-cancel-button"
    );


const adminTransferConfirmButton =
    document.getElementById(
        "admin-transfer-confirm-button"
    );


const adminTransferStudentName =
    document.getElementById(
        "admin-transfer-student-name"
    );


const adminTransferCurrentTeacher =
    document.getElementById(
        "admin-transfer-current-teacher"
    );


const adminTransferTeacherSelect =
    document.getElementById(
        "admin-transfer-teacher-select"
    );


const adminTransferMessage =
    document.getElementById(
        "admin-transfer-message"
    );


/* ==========================================================
   ÉLÉMENTS HTML — CRÉATION PROFESSEUR
========================================================== */

const adminCreateTeacherButton =
    document.getElementById(
        "admin-create-teacher-button"
    );


const adminCreateTeacherModal =
    document.getElementById(
        "admin-create-teacher-modal"
    );


const adminCreateTeacherCloseButton =
    document.getElementById(
        "admin-create-teacher-close-button"
    );


const adminCreateTeacherCancelButton =
    document.getElementById(
        "admin-create-teacher-cancel-button"
    );


const adminCreateTeacherForm =
    document.getElementById(
        "admin-create-teacher-form"
    );


const adminCreateTeacherMessage =
    document.getElementById(
        "admin-create-teacher-message"
    );


const adminCreateTeacherPassword =
    document.getElementById(
        "admin-create-teacher-password"
    );


const adminCreateTeacherPasswordConfirm =
    document.getElementById(
        "admin-create-teacher-password-confirm"
    );


const adminCreateTeacherShowPassword =
    document.getElementById(
        "admin-create-teacher-show-password"
    );


/* ==========================================================
   DONNÉES ADMINISTRATEUR
========================================================== */

let adminTeachers =
    [];

let adminCurrentTeacher =
    null;

let adminCurrentStudents =
    [];

let adminSelectedStudent =
    null;


let adminTransferStudent =
    null;


let adminTransferContext =
    "teacher";


/* ==========================================================
   AFFICHAGE DU MESSAGE DE CHARGEMENT
========================================================== */

function showAdminLoading()
{
    adminTeacherTableBody.innerHTML =
        `
            <tr>
                <td colspan="6">
                    &gt; CHARGEMENT DES DONNEES...
                </td>
            </tr>
        `;
}


/* ==========================================================
   AFFICHAGE D'UNE ERREUR
========================================================== */

function showAdminError(
    message
)
{
    adminTeacherTableBody.innerHTML =
        `
            <tr>
                <td colspan="6">
                    &gt; ERREUR : ${message}
                </td>
            </tr>
        `;
}


/* ==========================================================
   AFFICHAGE DU CHARGEMENT DES ÉLÈVES
========================================================== */

function showAdminTeacherStudentsLoading()
{
    adminTeacherStudentTableBody.innerHTML =
        `
            <tr>
                <td colspan="5">
                    &gt; CHARGEMENT DES ELEVES...
                </td>
            </tr>
        `;
}


/* ==========================================================
   AFFICHAGE D'UNE ERREUR ÉLÈVES
========================================================== */

function showAdminTeacherStudentsError(
    message
)
{
    adminTeacherStudentTableBody.innerHTML =
        `
            <tr>
                <td colspan="5">
                    &gt; ERREUR : ${message}
                </td>
            </tr>
        `;
}


/* ==========================================================
   AFFICHAGE DU TABLEAU DE BORD
========================================================== */

function showAdminDashboardView()
{
    adminTeachersView.hidden =
        true;

    adminDashboardView.hidden =
        false;
}


/* ==========================================================
   AFFICHAGE DE LA GESTION D'UN PROFESSEUR
========================================================== */

function showAdminTeacherView()
{
    adminDashboardView.hidden =
        true;

    adminTeachersView.hidden =
        false;


    const adminTeachersList =
        document.getElementById(
            "admin-teachers-list"
        );

    const adminTeacherManagement =
        document.getElementById(
            "admin-teacher-management"
        );


    adminTeachersList.hidden =
        true;

    adminTeacherManagement.hidden =
        false;
}


/* ==========================================================
   ÉLÉMENTS DE LA MODALE DE SUPPRESSION PROFESSEUR
========================================================== */

const adminDeleteTeacherModal =
    document.getElementById(
        "admin-delete-teacher-modal"
    );

const adminDeleteTeacherEmail =
    document.getElementById(
        "admin-delete-teacher-email"
    );

const adminDeleteTeacherMessage =
    document.getElementById(
        "admin-delete-teacher-message"
    );

const adminDeleteTeacherCancelButton =
    document.getElementById(
        "admin-delete-teacher-cancel-button"
    );

const adminDeleteTeacherConfirmButton =
    document.getElementById(
        "admin-delete-teacher-confirm-button"
    );


let adminTeacherPendingDeletion =
    null;


/* ==========================================================
   OUVERTURE DE LA MODALE DE SUPPRESSION
========================================================== */

function openAdminDeleteTeacherModal(
    teacher
)
{
    if (
        !teacher ||
        Number(teacher.nombre_eleves) !== 0
    )
    {
        return;
    }


    adminTeacherPendingDeletion =
        teacher;


    adminDeleteTeacherEmail.textContent =
        teacher.email;


    adminDeleteTeacherMessage.textContent =
        "";

    adminDeleteTeacherMessage.classList.remove(
        "admin-transfer-message--error"
    );


    adminDeleteTeacherConfirmButton.disabled =
        false;

    adminDeleteTeacherCancelButton.disabled =
        false;


    adminDeleteTeacherModal.classList.add(
        "admin-transfer-modal--open"
    );

    adminDeleteTeacherModal.setAttribute(
        "aria-hidden",
        "false"
    );
}


/* ==========================================================
   FERMETURE DE LA MODALE DE SUPPRESSION
========================================================== */

function closeAdminDeleteTeacherModal()
{
    adminDeleteTeacherModal.classList.remove(
        "admin-transfer-modal--open"
    );

    adminDeleteTeacherModal.setAttribute(
        "aria-hidden",
        "true"
    );


    adminDeleteTeacherEmail.textContent =
        "-";


    adminDeleteTeacherMessage.textContent =
        "";

    adminDeleteTeacherMessage.classList.remove(
        "admin-transfer-message--error"
    );


    adminDeleteTeacherConfirmButton.disabled =
        false;

    adminDeleteTeacherCancelButton.disabled =
        false;


    adminTeacherPendingDeletion =
        null;
}


/* ==========================================================
   MESSAGE D'ERREUR DE SUPPRESSION
========================================================== */

function showAdminDeleteTeacherError(
    message
)
{
    adminDeleteTeacherMessage.classList.add(
        "admin-transfer-message--error"
    );

    adminDeleteTeacherMessage.textContent =
        `> ERREUR : ${message}`;
}


/* ==========================================================
   CRÉATION D'UNE LIGNE PROFESSEUR
========================================================== */

function createAdminTeacherRow(
    teacher
)
{
    const row =
        document.createElement(
            "tr"
        );


    const idCell =
        document.createElement(
            "td"
        );

    idCell.textContent =
        teacher.id;


    const nameCell =
        document.createElement(
            "td"
        );

    nameCell.textContent =
        teacher.nom;


    const firstNameCell =
        document.createElement(
            "td"
        );

    firstNameCell.textContent =
        teacher.prenom;


    const emailCell =
        document.createElement(
            "td"
        );

    emailCell.textContent =
        teacher.email;


    const studentCountCell =
        document.createElement(
            "td"
        );

    studentCountCell.textContent =
        teacher.nombre_eleves;


    const actionCell =
        document.createElement(
            "td"
        );


    const manageButton =
        document.createElement(
            "button"
        );

    manageButton.type =
        "button";

    manageButton.className =
        "admin-button";

    manageButton.textContent =
        "[ GERER ]";

    manageButton.dataset.teacherId =
        teacher.id;


    manageButton.addEventListener(
        "click",
        () =>
        {
            loadAdminTeacher(
                teacher.id
            );
        }
    );


    actionCell.appendChild(
        manageButton
    );


    /* ======================================================
       SUPPRESSION AUTORISÉE UNIQUEMENT SANS ÉLÈVE
    ====================================================== */

    if (
        Number(teacher.nombre_eleves) === 0
    )
    {
        const deleteButton =
            document.createElement(
                "button"
            );


        deleteButton.type =
            "button";

        deleteButton.className =
            "admin-button";

        deleteButton.textContent =
            "[ SUPPRIMER ]";

        deleteButton.dataset.teacherId =
            teacher.id;


        deleteButton.addEventListener(
            "click",
            () =>
            {
                openAdminDeleteTeacherModal(
                    teacher
                );
            }
        );


        actionCell.appendChild(
            deleteButton
        );
    }


    row.appendChild(
        idCell
    );

    row.appendChild(
        nameCell
    );

    row.appendChild(
        firstNameCell
    );

    row.appendChild(
        emailCell
    );

    row.appendChild(
        studentCountCell
    );

    row.appendChild(
        actionCell
    );


    return row;
}


/* ==========================================================
   AFFICHAGE DES PROFESSEURS
========================================================== */

function displayAdminTeachers(
    teachers
)
{
    adminTeacherTableBody.innerHTML =
        "";


    if (
        teachers.length === 0
    )
    {
        adminTeacherTableBody.innerHTML =
            `
                <tr>
                    <td colspan="6">
                        &gt; AUCUN PROFESSEUR ENREGISTRE
                    </td>
                </tr>
            `;

        return;
    }


    for (
        const teacher of teachers
    )
    {
        const row =
            createAdminTeacherRow(
                teacher
            );


        adminTeacherTableBody.appendChild(
            row
        );
    }
}


/* ==========================================================
   ANNULATION DE LA SUPPRESSION
========================================================== */

adminDeleteTeacherCancelButton.addEventListener(
    "click",
    () =>
    {
        closeAdminDeleteTeacherModal();
    }
);


/* ==========================================================
   /* ==========================================================
   CONFIRMATION DE LA SUPPRESSION
========================================================== */

adminDeleteTeacherConfirmButton.addEventListener(
    "click",
    async () =>
    {
        if (
            !adminTeacherPendingDeletion
        )
        {
            return;
        }


        const teacherId =
            adminTeacherPendingDeletion.id;


        adminDeleteTeacherMessage.classList.remove(
            "admin-transfer-message--error"
        );

        adminDeleteTeacherMessage.textContent =
            "> SUPPRESSION EN COURS...";


        adminDeleteTeacherConfirmButton.disabled =
            true;

        adminDeleteTeacherCancelButton.disabled =
            true;


        try
        {
            await deleteAdminTeacher(
                teacherId
            );


            closeAdminDeleteTeacherModal();


            /* ==================================================
               ACTUALISATION DE LA LISTE DES PROFESSEURS
            ================================================== */

            const data =
                await getAdminTeachers();


            adminTeachers =
                data.professeurs || [];


            adminTeacherCount.textContent =
                adminTeachers.length;


            adminStudentCount.textContent =
                getAdminStudentTotal(
                    adminTeachers
                );


            displayAdminTeachers(
                adminTeachers
            );
        }
        catch (error)
        {
            console.error(
                error
            );


            adminDeleteTeacherConfirmButton.disabled =
                false;

            adminDeleteTeacherCancelButton.disabled =
                false;


            if (
                error.message ===
                "TEACHER_HAS_STUDENTS"
            )
            {
                showAdminDeleteTeacherError(
                    "CE PROFESSEUR POSSEDE ENCORE DES ELEVES"
                );

                return;
            }


            if (
                error.message ===
                "TEACHER_NOT_FOUND"
            )
            {
                showAdminDeleteTeacherError(
                    "PROFESSEUR INTROUVABLE"
                );

                return;
            }


            if (
                error.message ===
                "SERVER_UNAVAILABLE"
            )
            {
                showAdminDeleteTeacherError(
                    "SERVEUR INDISPONIBLE"
                );

                return;
            }


            if (
                error.message ===
                "UNAUTHORIZED" ||
                error.message ===
                "FORBIDDEN"
            )
            {
                showAdminDeleteTeacherError(
                    "ACCES REFUSE"
                );

                return;
            }


            showAdminDeleteTeacherError(
                "SUPPRESSION IMPOSSIBLE"
            );
        }
    }
);


/* ==========================================================
   FERMETURE PAR CLIC SUR LE FOND
========================================================== */

adminDeleteTeacherModal.addEventListener(
    "click",
    (event) =>
    {
        if (
            event.target ===
            adminDeleteTeacherModal
        )
        {
            closeAdminDeleteTeacherModal();
        }
    }
);

/*----------------------------------------------------------------------------------------------------------------------------------------------
/* ==========================================================
   OUVERTURE DE LA MODALE DE TRANSFERT
========================================================== */

function openAdminTransferModal(
    student,
    context = "teacher"
)
{
    let currentTeacher =
        null;


    if (
        context === "global"
    )
    {
        currentTeacher =
            adminTeachers.find(
                (teacher) =>
                    Number(teacher.id) ===
                    Number(student.professeur_id)
            );
    }
    else
    {
        currentTeacher =
            adminCurrentTeacher;
    }


    if (!currentTeacher)
    {
        return;
    }


    adminTransferStudent =
        student;


    adminTransferContext =
        context;


    adminTransferStudentName.textContent =
        `${student.prenom} ${student.nom}`;


    adminTransferCurrentTeacher.textContent =
        `${currentTeacher.prenom} ${currentTeacher.nom}`;


    adminTransferMessage.textContent =
        "";


    adminTransferTeacherSelect.innerHTML =
        "";


    const defaultOption =
        document.createElement(
            "option"
        );


    defaultOption.value =
        "";


    defaultOption.textContent =
        "-- SELECTIONNER --";


    adminTransferTeacherSelect.appendChild(
        defaultOption
    );


    for (
        const teacher of adminTeachers
    )
    {
        if (
            Number(teacher.id) ===
            Number(currentTeacher.id)
        )
        {
            continue;
        }


        const option =
            document.createElement(
                "option"
            );


        option.value =
            teacher.id;


        option.textContent =
            `${teacher.prenom} ${teacher.nom}`;


        adminTransferTeacherSelect.appendChild(
            option
        );
    }


    adminTransferTeacherSelect.value =
        "";


    adminTransferConfirmButton.disabled =
        true;


    adminTransferModal.classList.add(
        "admin-transfer-modal--open"
    );


    adminTransferModal.setAttribute(
        "aria-hidden",
        "false"
    );
}


/* ==========================================================
   OUVERTURE DE LA MODALE DE TRANSFERT GROUPÉ
========================================================== */

function openAdminTransferAllModal()
{
    if (
        !adminCurrentTeacher ||
        adminCurrentStudents.length === 0
    )
    {
        return;
    }


    adminTransferStudent =
    null;


adminTransferContext =
    "teacher";


    adminTransferStudentName.textContent =
        `TOUS LES ELEVES (${adminCurrentStudents.length})`;


    adminTransferCurrentTeacher.textContent =
        `${adminCurrentTeacher.prenom} ${adminCurrentTeacher.nom}`;


    adminTransferMessage.textContent =
        "";


    adminTransferTeacherSelect.innerHTML =
        "";


    const defaultOption =
        document.createElement(
            "option"
        );

    defaultOption.value =
        "";

    defaultOption.textContent =
        "-- SELECTIONNER --";


    adminTransferTeacherSelect.appendChild(
        defaultOption
    );


    for (
        const teacher of adminTeachers
    )
    {
        if (
            Number(teacher.id) ===
            Number(adminCurrentTeacher.id)
        )
        {
            continue;
        }


        const option =
            document.createElement(
                "option"
            );

        option.value =
            teacher.id;

        option.textContent =
            `${teacher.prenom} ${teacher.nom}`;


        adminTransferTeacherSelect.appendChild(
            option
        );
    }


    adminTransferTeacherSelect.value =
        "";


    adminTransferConfirmButton.disabled =
        true;


    adminTransferModal.classList.add(
        "admin-transfer-modal--open"
    );


    adminTransferModal.setAttribute(
        "aria-hidden",
        "false"
    );
}


/* ==========================================================
   FERMETURE DE LA MODALE DE TRANSFERT
========================================================== */

function closeAdminTransferModal()
{
    adminTransferModal.classList.remove(
        "admin-transfer-modal--open"
    );


    adminTransferModal.setAttribute(
        "aria-hidden",
        "true"
    );


    adminTransferTeacherSelect.value =
        "";


    adminTransferMessage.textContent =
        "";


    adminTransferConfirmButton.disabled =
        true;


    adminTransferStudent =
        null;


    adminTransferContext =
        "teacher";
}


/* ==========================================================
   CRÉATION D'UNE LIGNE ÉLÈVE
========================================================== */

function createAdminTeacherStudentRow(
    student
)
{
    const row =
        document.createElement(
            "tr"
        );


    const idCell =
        document.createElement(
            "td"
        );

    idCell.textContent =
        student.id;


    const nameCell =
        document.createElement(
            "td"
        );

    nameCell.textContent =
        student.nom;


    const firstNameCell =
        document.createElement(
            "td"
        );

    firstNameCell.textContent =
        student.prenom;


    const emailCell =
        document.createElement(
            "td"
        );

    emailCell.textContent =
        student.email;


    const actionCell =
        document.createElement(
            "td"
        );


    const transferButton =
        document.createElement(
            "button"
        );

    transferButton.type =
        "button";

    transferButton.className =
        "admin-button";

    transferButton.textContent =
        "[ TRANSFERER ]";

    transferButton.dataset.studentId =
        student.id;


    transferButton.addEventListener(
        "click",
        () =>
        {
            openAdminTransferModal(
                student
            );
        }
    );


    actionCell.appendChild(
        transferButton
    );


    row.appendChild(
        idCell
    );

    row.appendChild(
        nameCell
    );

    row.appendChild(
        firstNameCell
    );

    row.appendChild(
        emailCell
    );

    row.appendChild(
        actionCell
    );


    return row;
}


/* ==========================================================
   AFFICHAGE DES ÉLÈVES DU PROFESSEUR
========================================================== */

function displayAdminTeacherStudents(
    students
)
{
    adminTransferAllButton.disabled =
        students.length === 0;


    adminTeacherStudentTableBody.innerHTML =
        "";


    if (students.length === 0)
    {
        adminTeacherStudentTableBody.innerHTML =
            `
                <tr>
                    <td colspan="5">
                        &gt; AUCUN ELEVE RATTACHE
                    </td>
                </tr>
            `;

        return;
    }


    for (
        const student of students
    )
    {
        const row =
            createAdminTeacherStudentRow(
                student
            );


        adminTeacherStudentTableBody.appendChild(
            row
        );
    }
}

/* ==========================================================
   /* ==========================================================
   CRÉATION D'UNE LIGNE ÉLÈVE — LISTE GLOBALE
========================================================== */

function createAdminStudentRow(
    student
)
{
    const row =
        document.createElement(
            "tr"
        );


    const idCell =
        document.createElement(
            "td"
        );

    idCell.textContent =
        student.id;


    const nameCell =
        document.createElement(
            "td"
        );

    nameCell.textContent =
        student.nom;


    const firstNameCell =
        document.createElement(
            "td"
        );

    firstNameCell.textContent =
        student.prenom;


    const emailCell =
        document.createElement(
            "td"
        );

    emailCell.textContent =
        student.email;


    const teacherCell =
        document.createElement(
            "td"
        );

    teacherCell.textContent =
        `${student.professeur_prenom || ""} ${student.professeur_nom || ""}`.trim() ||
        "-";


    const actionCell =
        document.createElement(
            "td"
        );


    const manageButton =
        document.createElement(
            "button"
        );


    manageButton.type =
        "button";


    manageButton.className =
        "admin-button";


    manageButton.textContent =
        "[ GERER ]";


    manageButton.dataset.studentId =
        student.id;


    manageButton.addEventListener(
        "click",
        () =>
        {
            showAdminStudentManagement(
                student
            );
        }
    );


    actionCell.appendChild(
        manageButton
    );


    row.appendChild(
        idCell
    );

    row.appendChild(
        nameCell
    );

    row.appendChild(
        firstNameCell
    );

    row.appendChild(
        emailCell
    );

    row.appendChild(
        teacherCell
    );

    row.appendChild(
        actionCell
    );


    return row;
}


/* ==========================================================
   OUVERTURE DE LA GESTION D'UN ÉLÈVE
========================================================== */

function showAdminStudentManagement(
    student
)
{
    adminSelectedStudent =
        student;


    adminSelectedStudentId.textContent =
        student.id;


    adminSelectedStudentName.textContent =
        `${student.prenom} ${student.nom}`;


    adminSelectedStudentEmail.textContent =
        student.email;


    adminSelectedStudentTeacher.textContent =
        `${student.professeur_prenom || ""} ${student.professeur_nom || ""}`.trim() ||
        "-";


    adminStudentsList.hidden =
        true;


    adminStudentManagement.hidden =
        false;
}
/* ==========================================================
   OUVERTURE DE LA MODALE MODIFICATION ÉLÈVE
========================================================== */

function openAdminEditStudentModal()
{
    if (
        !adminSelectedStudent
    )
    {
        return;
    }


    adminEditStudentName.value =
        adminSelectedStudent.nom;


    adminEditStudentFirstname.value =
        adminSelectedStudent.prenom;


    adminEditStudentEmail.value =
        adminSelectedStudent.email;


    adminEditStudentMessage.classList.remove(
        "admin-transfer-message--error"
    );


    adminEditStudentMessage.textContent =
        "";


    adminEditStudentModal.classList.add(
        "admin-transfer-modal--open"
    );


    adminEditStudentModal.setAttribute(
        "aria-hidden",
        "false"
    );
}
/* ==========================================================
   FERMETURE DE LA MODALE MODIFICATION ÉLÈVE
========================================================== */

function closeAdminEditStudentModal()
{
    adminEditStudentModal.classList.remove(
        "admin-transfer-modal--open"
    );


    adminEditStudentModal.setAttribute(
        "aria-hidden",
        "true"
    );


    adminEditStudentForm.reset();


    adminEditStudentMessage.classList.remove(
        "admin-transfer-message--error"
    );


    adminEditStudentMessage.textContent =
        "";
}

/* ==========================================================
   OUVERTURE DE LA MODALE SUPPRESSION ÉLÈVE
========================================================== */

function openAdminDeleteStudentModal()
{
    if (
        !adminSelectedStudent
    )
    {
        return;
    }


    adminDeleteStudentName.textContent =
        `${adminSelectedStudent.prenom} ${adminSelectedStudent.nom}`;


    adminDeleteStudentEmail.textContent =
        adminSelectedStudent.email;


    adminDeleteStudentTeacher.textContent =
        `${adminSelectedStudent.professeur_prenom || ""} ${adminSelectedStudent.professeur_nom || ""}`.trim() ||
        "-";


    adminDeleteStudentMessage.textContent =
        "";


    adminDeleteStudentConfirmButton.disabled =
        false;


    adminDeleteStudentModal.classList.add(
        "admin-transfer-modal--open"
    );


    adminDeleteStudentModal.setAttribute(
        "aria-hidden",
        "false"
    );
}


/* ==========================================================
   FERMETURE DE LA MODALE SUPPRESSION ÉLÈVE
========================================================== */

function closeAdminDeleteStudentModal()
{
    adminDeleteStudentModal.classList.remove(
        "admin-transfer-modal--open"
    );


    adminDeleteStudentModal.setAttribute(
        "aria-hidden",
        "true"
    );


    adminDeleteStudentMessage.textContent =
        "";


    adminDeleteStudentConfirmButton.disabled =
        false;
}


/* ==========================================================
   RETOUR À LA LISTE GLOBALE DES ÉLÈVES
========================================================== */

/* ==========================================================
   TRANSFERT DEPUIS LA GESTION GLOBALE D'UN ÉLÈVE
========================================================== */

adminStudentTransferButton.addEventListener(
    "click",
    () =>
    {
        if (!adminSelectedStudent)
        {
            return;
        }


        openAdminTransferModal(
            adminSelectedStudent,
            "global"
        );
    }
);


/* ==========================================================
   OUVERTURE MODIFICATION D'UN ÉLÈVE
========================================================== */

adminStudentEditButton.addEventListener(
    "click",
    () =>
    {
        openAdminEditStudentModal();
    }
);


/* ==========================================================
   FERMETURE MODIFICATION D'UN ÉLÈVE — BOUTON X
========================================================== */

adminEditStudentCloseButton.addEventListener(
    "click",
    () =>
    {
        closeAdminEditStudentModal();
    }
);


/* ==========================================================
   FERMETURE MODIFICATION D'UN ÉLÈVE — ANNULER
========================================================== */

adminEditStudentCancelButton.addEventListener(
    "click",
    () =>
    {
        closeAdminEditStudentModal();
    }
);


/* ==========================================================
   ENREGISTREMENT MODIFICATION D'UN ÉLÈVE
========================================================== */

adminEditStudentForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        if (!adminSelectedStudent)
        {
            return;
        }


        const studentId =
            adminSelectedStudent.id;


        const nom =
            adminEditStudentName.value.trim();

        const prenom =
            adminEditStudentFirstname.value.trim();

        const email =
            adminEditStudentEmail.value
                .trim()
                .toLowerCase();


        adminEditStudentMessage.classList.remove(
            "admin-transfer-message--error"
        );


        adminEditStudentMessage.textContent =
            "> MODIFICATION EN COURS...";


        adminEditStudentConfirmButton.disabled =
            true;

        adminEditStudentCancelButton.disabled =
            true;

        adminEditStudentCloseButton.disabled =
            true;


        try
        {
            await updateAdminStudent(
                studentId,
                nom,
                prenom,
                email
            );


            const studentsData =
                await getAdminStudents();


            const students =
                studentsData.eleves || [];


            displayAdminStudents(
                students
            );


            const updatedStudent =
                students.find(
                    (student) =>
                        Number(student.id) ===
                        Number(studentId)
                );


            if (updatedStudent)
            {
                adminSelectedStudent =
                    updatedStudent;


                adminSelectedStudentId.textContent =
                    updatedStudent.id;


                adminSelectedStudentName.textContent =
                    `${updatedStudent.prenom} ${updatedStudent.nom}`;


                adminSelectedStudentEmail.textContent =
                    updatedStudent.email;


                adminSelectedStudentTeacher.textContent =
                    `${updatedStudent.professeur_prenom || ""} ${updatedStudent.professeur_nom || ""}`.trim() ||
                    "-";
            }


            adminEditStudentMessage.textContent =
                "> ÉLÈVE MODIFIÉ";


            setTimeout(
                () =>
                {
                    closeAdminEditStudentModal();
                },
                700
            );
        }
        catch (error)
        {
            console.error(
                error
            );


            adminEditStudentMessage.classList.add(
                "admin-transfer-message--error"
            );


            if (
                error.message ===
                "SERVER_UNAVAILABLE"
            )
            {
                adminEditStudentMessage.textContent =
                    "> ERREUR : SERVEUR INDISPONIBLE";
            }
            else if (
                error.message ===
                "UNAUTHORIZED" ||
                error.message ===
                "FORBIDDEN"
            )
            {
                adminEditStudentMessage.textContent =
                    "> ERREUR : ACCES REFUSE";
            }
            else if (
                error.message ===
                "STUDENT_NOT_FOUND"
            )
            {
                adminEditStudentMessage.textContent =
                    "> ERREUR : ELEVE INTROUVABLE";
            }
            else if (
                error.message ===
                "EMAIL_ALREADY_USED"
            )
            {
                adminEditStudentMessage.textContent =
                    "> ERREUR : CETTE ADRESSE E-MAIL EST DEJA UTILISEE";
            }
            else
            {
                adminEditStudentMessage.textContent =
                    `> ERREUR : ${error.message}`;
            }
        }
        finally
        {
            adminEditStudentConfirmButton.disabled =
                false;

            adminEditStudentCancelButton.disabled =
                false;

            adminEditStudentCloseButton.disabled =
                false;
        }
    }
);


/* ==========================================================
   OUVERTURE SUPPRESSION D'UN ÉLÈVE
========================================================== */

adminStudentDeleteButton.addEventListener(
    "click",
    () =>
    {
        openAdminDeleteStudentModal();
    }
);


/* ==========================================================
   ANNULATION SUPPRESSION D'UN ÉLÈVE
========================================================== */

adminDeleteStudentCancelButton.addEventListener(
    "click",
    () =>
    {
        closeAdminDeleteStudentModal();
    }
);


/* ==========================================================
   ARCHIVAGE ET SUPPRESSION D'UN ÉLÈVE
========================================================== */

adminDeleteStudentConfirmButton.addEventListener(
    "click",
    async () =>
    {
        if (
            !adminSelectedStudent
        )
        {
            return;
        }


        const studentId =
            adminSelectedStudent.id;


        adminDeleteStudentConfirmButton.disabled =
            true;


        adminDeleteStudentCancelButton.disabled =
            true;


        adminDeleteStudentMessage.textContent =
            "> ARCHIVAGE ET SUPPRESSION EN COURS...";


        try
        {
            const result =
                await deleteAdminStudent(
                    studentId
                );


            console.log(
                "Archive PDF :",
                result.archive_pdf
            );


            /* ==================================================
               ACTUALISATION DE LA LISTE DES ÉLÈVES
            ================================================== */

            const studentsData =
                await getAdminStudents();


            const students =
                studentsData.eleves || [];


            displayAdminStudents(
                students
            );


            /* ==================================================
               ACTUALISATION DE LA LISTE DES PROFESSEURS
            ================================================== */

            const teachersData =
                await getAdminTeachers();


            adminTeachers =
                teachersData.professeurs || [];


            adminTeacherCount.textContent =
                adminTeachers.length;


            adminStudentCount.textContent =
                getAdminStudentTotal(
                    adminTeachers
                );


            displayAdminTeachers(
                adminTeachers
            );


            /* ==================================================
               RETOUR À LA LISTE DES ÉLÈVES
            ================================================== */

            adminSelectedStudent =
                null;


            closeAdminDeleteStudentModal();


            adminStudentManagement.hidden =
                true;


            adminStudentsList.hidden =
                false;
        }
        catch (error)
        {
            console.error(
                error
            );


            if (
                error.message ===
                "SERVER_UNAVAILABLE"
            )
            {
                adminDeleteStudentMessage.textContent =
                    "> ERREUR : SERVEUR INDISPONIBLE";
            }
            else if (
                error.message ===
                "UNAUTHORIZED" ||
                error.message ===
                "FORBIDDEN"
            )
            {
                adminDeleteStudentMessage.textContent =
                    "> ERREUR : ACCES REFUSE";
            }
            else if (
                error.message ===
                "STUDENT_NOT_FOUND"
            )
            {
                adminDeleteStudentMessage.textContent =
                    "> ERREUR : ELEVE INTROUVABLE";
            }
            else
            {
                adminDeleteStudentMessage.textContent =
                    "> ERREUR : ARCHIVAGE OU SUPPRESSION IMPOSSIBLE";
            }
        }
        finally
        {
            adminDeleteStudentConfirmButton.disabled =
                false;


            adminDeleteStudentCancelButton.disabled =
                false;
        }
    }
);



adminStudentBackButton.addEventListener(
    "click",
    () =>
    {
        adminSelectedStudent =
            null;


        adminStudentManagement.hidden =
            true;


        adminStudentsList.hidden =
            false;
    }
);


/* ==========================================================
   AFFICHAGE DE LA LISTE GLOBALE DES ÉLÈVES
========================================================== */

function displayAdminStudents(
    students
)
{
    adminStudentTableBody.innerHTML =
        "";


    if (
        students.length === 0
    )
    {
        adminStudentTableBody.innerHTML =
            `
                <tr>
                    <td colspan="6">
                        &gt; AUCUN ELEVE ENREGISTRE
                    </td>
                </tr>
            `;

        return;
    }


    for (
        const student of students
    )
    {
        const row =
            createAdminStudentRow(
                student
            );


        adminStudentTableBody.appendChild(
            row
        );
    }
}


/* ==========================================================
   CHARGEMENT DE LA LISTE GLOBALE DES ÉLÈVES
========================================================== */

async function loadAdminStudents()
{
    adminStudentTableBody.innerHTML =
        `
            <tr>
                <td colspan="6">
                    &gt; CHARGEMENT DES ELEVES...
                </td>
            </tr>
        `;


    try
    {
        const data =
            await getAdminStudents();


        const students =
            data.eleves || [];


        displayAdminStudents(
            students
        );
    }
    catch (error)
    {
        console.error(
            error
        );


        let message =
            "IMPOSSIBLE DE CHARGER LES ELEVES";


        if (
            error.message ===
            "SERVER_UNAVAILABLE"
        )
        {
            message =
                "SERVEUR INDISPONIBLE";
        }


        if (
            error.message === "UNAUTHORIZED" ||
            error.message === "FORBIDDEN"
        )
        {
            message =
                "ACCES REFUSE";
        }


        adminStudentTableBody.innerHTML =
            `
                <tr>
                    <td colspan="6">
                        &gt; ERREUR : ${message}
                    </td>
                </tr>
            `;
    }
}
/* ==========================================================
   CALCUL DU NOMBRE TOTAL D'ÉLÈVES
========================================================== */

function getAdminStudentTotal(
    teachers
)
{
    let total =
        0;


    for (
        const teacher of teachers
    )
    {
        total +=
            Number(
                teacher.nombre_eleves
            ) || 0;
    }


    return total;
}


/* ==========================================================
   CHARGEMENT D'UN PROFESSEUR
========================================================== */

async function loadAdminTeacher(
    teacherId
)
{
    const teacher =
        adminTeachers.find(
            (item) =>
                Number(item.id) ===
                Number(teacherId)
        );


    if (!teacher)
    {
        return;
    }


    adminCurrentTeacher =
        teacher;


    adminSelectedTeacherId.textContent =
        teacher.id;

    adminSelectedTeacherName.textContent =
        `${teacher.prenom} ${teacher.nom}`;

    adminSelectedTeacherEmail.textContent =
        teacher.email;

    adminSelectedTeacherStudentCount.textContent =
        teacher.nombre_eleves;


    showAdminTeacherView();


    showAdminTeacherStudentsLoading();


    try
    {
        const data =
            await getAdminTeacherStudents(
                teacher.id
            );


        adminCurrentStudents =
            data.eleves || [];


        adminSelectedTeacherStudentCount.textContent =
            adminCurrentStudents.length;


        displayAdminTeacherStudents(
            adminCurrentStudents
        );
    }
    catch (error)
    {
        console.error(
            error
        );


        adminCurrentStudents =
            [];


        if (
            error.message ===
            "SERVER_UNAVAILABLE"
        )
        {
            showAdminTeacherStudentsError(
                "SERVEUR INDISPONIBLE"
            );

            return;
        }


        if (
            error.message ===
            "UNAUTHORIZED" ||
            error.message ===
            "FORBIDDEN"
        )
        {
            showAdminTeacherStudentsError(
                "ACCES REFUSE"
            );

            return;
        }


        if (
            error.message ===
            "TEACHER_NOT_FOUND"
        )
        {
            showAdminTeacherStudentsError(
                "PROFESSEUR INTROUVABLE"
            );

            return;
        }


        showAdminTeacherStudentsError(
            "IMPOSSIBLE DE CHARGER LES ELEVES"
        );
    }
}


/* ==========================================================
   OUVERTURE DE LA MODALE MODIFICATION PROFESSEUR
========================================================== */

function openAdminEditTeacherModal()
{
    if (!adminCurrentTeacher)
    {
        return;
    }


    adminEditTeacherName.value =
        adminCurrentTeacher.nom;

    adminEditTeacherFirstname.value =
        adminCurrentTeacher.prenom;

    adminEditTeacherEmail.value =
        adminCurrentTeacher.email;


    adminEditTeacherMessage.classList.remove(
        "admin-transfer-message--error"
    );

    adminEditTeacherMessage.textContent =
        "";


    adminEditTeacherModal.classList.add(
        "admin-transfer-modal--open"
    );

    adminEditTeacherModal.setAttribute(
        "aria-hidden",
        "false"
    );
}


/* ==========================================================
   FERMETURE DE LA MODALE MODIFICATION PROFESSEUR
========================================================== */

function closeAdminEditTeacherModal()
{
    adminEditTeacherModal.classList.remove(
        "admin-transfer-modal--open"
    );

    adminEditTeacherModal.setAttribute(
        "aria-hidden",
        "true"
    );


    adminEditTeacherForm.reset();


    adminEditTeacherMessage.classList.remove(
        "admin-transfer-message--error"
    );

    adminEditTeacherMessage.textContent =
        "";
}


/* ==========================================================
   BOUTON MODIFIER PROFESSEUR
========================================================== */

adminTeacherEditButton.addEventListener(
    "click",
    () =>
    {
        openAdminEditTeacherModal();
    }
);


/* ==========================================================
   FERMETURE MODALE MODIFICATION PROFESSEUR
========================================================== */

adminEditTeacherCloseButton.addEventListener(
    "click",
    () =>
    {
        closeAdminEditTeacherModal();
    }
);


adminEditTeacherCancelButton.addEventListener(
    "click",
    () =>
    {
        closeAdminEditTeacherModal();
    }
);


/* ==========================================================
   ENREGISTREMENT MODIFICATION PROFESSEUR
========================================================== */

adminEditTeacherForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        if (!adminCurrentTeacher)
        {
            return;
        }


        const teacherId =
            adminCurrentTeacher.id;


        const nom =
            adminEditTeacherName.value.trim();

        const prenom =
            adminEditTeacherFirstname.value.trim();

        const email =
            adminEditTeacherEmail.value
                .trim()
                .toLowerCase();


        adminEditTeacherMessage.classList.remove(
            "admin-transfer-message--error"
        );

        adminEditTeacherMessage.textContent =
            "> MODIFICATION EN COURS...";


        adminEditTeacherConfirmButton.disabled =
            true;

        adminEditTeacherCancelButton.disabled =
            true;

        adminEditTeacherCloseButton.disabled =
            true;


        try
        {
            await updateAdminTeacher(
                teacherId,
                nom,
                prenom,
                email
            );


            const teachersData =
                await getAdminTeachers();


            adminTeachers =
                teachersData.professeurs || [];


            displayAdminTeachers(
                adminTeachers
            );


            const updatedTeacher =
                adminTeachers.find(
                    (teacher) =>
                        Number(teacher.id) ===
                        Number(teacherId)
                );


            if (updatedTeacher)
            {
                adminCurrentTeacher =
                    updatedTeacher;


                adminSelectedTeacherId.textContent =
                    updatedTeacher.id;

                adminSelectedTeacherName.textContent =
                    `${updatedTeacher.prenom} ${updatedTeacher.nom}`;

                adminSelectedTeacherEmail.textContent =
                    updatedTeacher.email;


                const studentsData =
                    await getAdminTeacherStudents(
                        updatedTeacher.id
                    );


                adminCurrentStudents =
                    studentsData.eleves || [];


                adminSelectedTeacherStudentCount.textContent =
                    adminCurrentStudents.length;


                displayAdminTeacherStudents(
                    adminCurrentStudents
                );
            }


            adminEditTeacherMessage.textContent =
                "> PROFESSEUR MODIFIÉ";


            setTimeout(
                () =>
                {
                    closeAdminEditTeacherModal();
                },
                700
            );
        }
        catch (error)
        {
            console.error(
                error
            );


            adminEditTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );


            if (
                error.message ===
                "SERVER_UNAVAILABLE"
            )
            {
                adminEditTeacherMessage.textContent =
                    "> ERREUR : SERVEUR INDISPONIBLE";
            }
            else if (
                error.message ===
                "UNAUTHORIZED" ||
                error.message ===
                "FORBIDDEN"
            )
            {
                adminEditTeacherMessage.textContent =
                    "> ERREUR : ACCES REFUSE";
            }
            else if (
                error.message ===
                "TEACHER_NOT_FOUND"
            )
            {
                adminEditTeacherMessage.textContent =
                    "> ERREUR : PROFESSEUR INTROUVABLE";
            }
            else if (
                error.message ===
                "EMAIL_ALREADY_USED"
            )
            {
                adminEditTeacherMessage.textContent =
                    "> ERREUR : CETTE ADRESSE E-MAIL EST DEJA UTILISEE";
            }
            else
            {
                adminEditTeacherMessage.textContent =
                    `> ERREUR : ${error.message}`;
            }
        }
        finally
        {
            adminEditTeacherConfirmButton.disabled =
                false;

            adminEditTeacherCancelButton.disabled =
                false;

            adminEditTeacherCloseButton.disabled =
                false;
        }
    }
);


/* ==========================================================
   OUVERTURE DE LA MODALE CRÉER PROFESSEUR
========================================================== */

function openAdminCreateTeacherModal()
{
    adminCreateTeacherForm.reset();

    adminCreateTeacherMessage.classList.remove(
        "admin-transfer-message--error"
    );

    adminCreateTeacherMessage.textContent =
        "";

    adminCreateTeacherPassword.type =
        "password";

    adminCreateTeacherPasswordConfirm.type =
        "password";


    adminCreateTeacherModal.classList.add(
        "admin-transfer-modal--open"
    );

    adminCreateTeacherModal.setAttribute(
        "aria-hidden",
        "false"
    );
}


/* ==========================================================
   FERMETURE DE LA MODALE CRÉER PROFESSEUR
========================================================== */

function closeAdminCreateTeacherModal()
{
    adminCreateTeacherModal.classList.remove(
        "admin-transfer-modal--open"
    );

    adminCreateTeacherModal.setAttribute(
        "aria-hidden",
        "true"
    );

    adminCreateTeacherForm.reset();

    adminCreateTeacherMessage.classList.remove(
        "admin-transfer-message--error"
    );

    adminCreateTeacherMessage.textContent =
        "";

    adminCreateTeacherPassword.type =
        "password";

    adminCreateTeacherPasswordConfirm.type =
        "password";
}


/* ==========================================================
   BOUTON CRÉER PROFESSEUR
========================================================== */

adminCreateTeacherButton.addEventListener(
    "click",
    () =>
    {
        openAdminCreateTeacherModal();
    }
);


/* ==========================================================
   FERMETURE — BOUTON X
========================================================== */

adminCreateTeacherCloseButton.addEventListener(
    "click",
    () =>
    {
        closeAdminCreateTeacherModal();
    }
);


/* ==========================================================
   FERMETURE — BOUTON ANNULER - CREATE TEACHER
========================================================== */

adminCreateTeacherCancelButton.addEventListener(
    "click",
    () =>
    {
        closeAdminCreateTeacherModal();
    }
);


/* ==========================================================
   AFFICHAGE / MASQUAGE DES MOTS DE PASSE
========================================================== */

adminCreateTeacherShowPassword.addEventListener(
    "change",
    () =>
    {
        const inputType =
            adminCreateTeacherShowPassword.checked
                ? "text"
                : "password";


        adminCreateTeacherPassword.type =
            inputType;

        adminCreateTeacherPasswordConfirm.type =
            inputType;
    }
);


/* ==========================================================
   CRÉATION D'UN PROFESSEUR
========================================================== */

adminCreateTeacherForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        const nom =
            document
                .getElementById(
                    "admin-create-teacher-name"
                )
                .value
                .trim();


        const prenom =
            document
                .getElementById(
                    "admin-create-teacher-firstname"
                )
                .value
                .trim();


        const email =
            document
                .getElementById(
                    "admin-create-teacher-email"
                )
                .value
                .trim();


        const motDePasse =
            adminCreateTeacherPassword.value;


        const confirmationMotDePasse =
            adminCreateTeacherPasswordConfirm.value;


        /* ==================================================
           VÉRIFICATION DES CHAMPS OBLIGATOIRES
        ================================================== */

        if (
            !nom ||
            !prenom ||
            !email ||
            !motDePasse ||
            !confirmationMotDePasse
        )
        {
            adminCreateTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );

            adminCreateTeacherMessage.textContent =
                "> ERREUR : TOUS LES CHAMPS SONT OBLIGATOIRES";

            return;
        }


        /* ==================================================
           VÉRIFICATION DE L'ADRESSE E-MAIL
        ================================================== */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(
                email
            )
        )
        {
            adminCreateTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );

            adminCreateTeacherMessage.textContent =
                "> ERREUR : ADRESSE E-MAIL INVALIDE";

            return;
        }


        /* ==================================================
           VÉRIFICATION DES MOTS DE PASSE
        ================================================== */

        if (
            motDePasse.length < 8 ||
            motDePasse.length > 72
        )
        {
            adminCreateTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );

            adminCreateTeacherMessage.textContent =
                "> ERREUR : LE MOT DE PASSE DOIT CONTENIR ENTRE 8 ET 72 CARACTERES";

            return;
        }


        const passwordHasLetter =
            /\p{L}/u.test(
                motDePasse
            );

        const passwordHasNumber =
            /\d/.test(
                motDePasse
            );


        if (
            !passwordHasLetter ||
            !passwordHasNumber
        )
        {
            adminCreateTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );

            adminCreateTeacherMessage.textContent =
                "> ERREUR : LE MOT DE PASSE DOIT CONTENIR AU MOINS UNE LETTRE ET UN CHIFFRE";

            return;
        }


        if (
            motDePasse !==
            confirmationMotDePasse
        )
        {
            adminCreateTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );

            adminCreateTeacherMessage.textContent =
                "> ERREUR : LES MOTS DE PASSE SONT DIFFERENTS";

            return;
        }


        adminCreateTeacherMessage.classList.remove(
            "admin-transfer-message--error"
        );


        adminCreateTeacherMessage.textContent =
            "> CREATION EN COURS...";


        try
        {
            await createAdminTeacher(
                nom,
                prenom,
                email,
                motDePasse
            );


            adminCreateTeacherMessage.classList.remove(
                "admin-transfer-message--error"
            );


            adminCreateTeacherMessage.textContent =
                "> PROFESSEUR CREE";


            await loadAdminDashboard();


            setTimeout(
                () =>
                {
                    closeAdminCreateTeacherModal();
                },
                700
            );
        }
        catch (error)
        {
            adminCreateTeacherMessage.classList.add(
                "admin-transfer-message--error"
            );

            adminCreateTeacherMessage.textContent =
                `> ERREUR : ${error.message}`;
        }
    }
);


/* ==========================================================
   OUVERTURE DU TRANSFERT GROUPÉ
========================================================== */

adminTransferAllButton.addEventListener(
    "click",
    () =>
    {
        openAdminTransferAllModal();
    }
);
/* ==========================================================
   CHOIX DU PROFESSEUR DE DESTINATION
========================================================== */

adminTransferTeacherSelect.addEventListener(
    "change",
    () =>
    {
        adminTransferConfirmButton.disabled =
            adminTransferTeacherSelect.value === "";
    }
);


/* ==========================================================
   FERMETURE — BOUTON X
========================================================== */

adminTransferCloseButton.addEventListener(
    "click",
    () =>
    {
        closeAdminTransferModal();
    }
);


/* ==========================================================
   FERMETURE — BOUTON ANNULER - TRANSFER
========================================================== */

adminTransferCancelButton.addEventListener(
    "click",
    () =>
    {
        closeAdminTransferModal();
    }
);


/* ==========================================================
   TRANSFERT DE L'ÉLÈVE / DE LA CLASSE
========================================================== */

adminTransferConfirmButton.addEventListener(
    "click",
    async () =>
    {
        if (
            adminTransferTeacherSelect.value === ""
        )
        {
            return;
        }


        const newTeacherId =
            Number(
                adminTransferTeacherSelect.value
            );


        const destinationTeacher =
            adminTeachers.find(
                (teacher) =>
                    Number(teacher.id) ===
                    newTeacherId
            );


        if (!destinationTeacher)
        {
            return;
        }


        let currentTeacherId =
            null;


        if (
            adminTransferContext === "global"
        )
        {
            if (!adminTransferStudent)
            {
                return;
            }


            currentTeacherId =
                Number(
                    adminTransferStudent.professeur_id
                );
        }
        else
        {
            if (!adminCurrentTeacher)
            {
                return;
            }


            currentTeacherId =
                Number(
                    adminCurrentTeacher.id
                );
        }


        adminTransferConfirmButton.disabled =
            true;

        adminTransferTeacherSelect.disabled =
            true;

        adminTransferCloseButton.disabled =
            true;

        adminTransferCancelButton.disabled =
            true;


        adminTransferMessage.textContent =
            "> TRANSFERT EN COURS...";


        try
        {
            /* ==============================================
               TRANSFERT INDIVIDUEL
            ============================================== */

            if (adminTransferStudent)
            {
                await transferAdminStudent(
                    adminTransferStudent.id,
                    newTeacherId
                );
            }


            /* ==============================================
               TRANSFERT DE TOUS LES ÉLÈVES
            ============================================== */

            else
            {
                await transferAdminClass(
                    currentTeacherId,
                    newTeacherId
                );
            }


            adminTransferMessage.textContent =
                "> TRANSFERT EFFECTUE";


            /* ==============================================
               RECHARGEMENT DES PROFESSEURS
            ============================================== */

            const teachersData =
                await getAdminTeachers();


            adminTeachers =
                teachersData.professeurs || [];


            adminTeacherCount.textContent =
                adminTeachers.length;


            adminStudentCount.textContent =
                getAdminStudentTotal(
                    adminTeachers
                );


            displayAdminTeachers(
                adminTeachers
            );


            /* ==============================================
               TRANSFERT DEPUIS LA GESTION GLOBALE
            ============================================== */

            if (
                adminTransferContext === "global" &&
                adminTransferStudent
            )
            {
                const transferredStudentId =
                    Number(
                        adminTransferStudent.id
                    );


                const studentsData =
                    await getAdminStudents();


                const students =
                    studentsData.eleves || [];


                displayAdminStudents(
                    students
                );


                const updatedStudent =
                    students.find(
                        (student) =>
                            Number(student.id) ===
                            transferredStudentId
                    );


                if (updatedStudent)
                {
                    adminSelectedStudent =
                        updatedStudent;


                    adminSelectedStudentId.textContent =
                        updatedStudent.id;


                    adminSelectedStudentName.textContent =
                        `${updatedStudent.prenom} ${updatedStudent.nom}`;


                    adminSelectedStudentEmail.textContent =
                        updatedStudent.email;


                    adminSelectedStudentTeacher.textContent =
                        `${updatedStudent.professeur_prenom || ""} ${updatedStudent.professeur_nom || ""}`.trim() ||
                        "-";
                }


                closeAdminTransferModal();

                return;
            }


            /* ==============================================
               RECHARGEMENT DU PROFESSEUR ACTUEL
            ============================================== */

            const updatedCurrentTeacher =
                adminTeachers.find(
                    (teacher) =>
                        Number(teacher.id) ===
                        Number(currentTeacherId)
                );


            if (updatedCurrentTeacher)
            {
                adminCurrentTeacher =
                    updatedCurrentTeacher;


                const studentsData =
                    await getAdminTeacherStudents(
                        currentTeacherId
                    );


                adminCurrentStudents =
                    studentsData.eleves || [];


                adminSelectedTeacherStudentCount.textContent =
                    adminCurrentStudents.length;


                displayAdminTeacherStudents(
                    adminCurrentStudents
                );
            }


            /* ==============================================
               FERMETURE DE LA MODALE
            ============================================== */

            closeAdminTransferModal();
        }
        catch (error)
        {
            console.error(
                error
            );


            if (
                error.message ===
                "SERVER_UNAVAILABLE"
            )
            {
                adminTransferMessage.textContent =
                    "> ERREUR : SERVEUR INDISPONIBLE";
            }
            else if (
                error.message ===
                "UNAUTHORIZED" ||
                error.message ===
                "FORBIDDEN"
            )
            {
                adminTransferMessage.textContent =
                    "> ERREUR : ACCES REFUSE";
            }
            else if (
                error.message ===
                "STUDENT_NOT_FOUND"
            )
            {
                adminTransferMessage.textContent =
                    "> ERREUR : ELEVE INTROUVABLE";
            }
            else if (
                error.message ===
                "TEACHER_NOT_FOUND"
            )
            {
                adminTransferMessage.textContent =
                    "> ERREUR : PROFESSEUR INTROUVABLE";
            }
            else
            {
                adminTransferMessage.textContent =
                    "> ERREUR : TRANSFERT IMPOSSIBLE";
            }
        }
        finally
        {
            adminTransferTeacherSelect.disabled =
                false;

            adminTransferCloseButton.disabled =
                false;

            adminTransferCancelButton.disabled =
                false;


            adminTransferConfirmButton.disabled =
                adminTransferTeacherSelect.value === "";
        }
    }
);


/* ==========================================================
   RETOUR À LA LISTE DES PROFESSEURS
========================================================== */

adminTeacherBackButton.addEventListener(
    "click",
    () =>
    {
        adminCurrentTeacher =
            null;

        adminCurrentStudents =
            [];


        const adminTeachersList =
            document.getElementById(
                "admin-teachers-list"
            );

        const adminTeacherManagement =
            document.getElementById(
                "admin-teacher-management"
            );


        adminTeacherManagement.hidden =
            true;

        adminTeachersList.hidden =
            false;
    }
);


/* ==========================================================
   CHARGEMENT DU TABLEAU DE BORD
========================================================== */

async function loadAdminDashboard()
{
    showAdminDashboardView();


    showAdminLoading();


    adminCurrentTeacher =
        null;

    adminCurrentStudents =
        [];


    try
    {
        const data =
            await getAdminTeachers();


        adminTeachers =
            data.professeurs || [];


        adminTeacherCount.textContent =
            adminTeachers.length;


        adminStudentCount.textContent =
            getAdminStudentTotal(
                adminTeachers
            );


        displayAdminTeachers(
            adminTeachers
        );
    }
    catch (error)
    {
        console.error(
            error
        );


        adminTeacherCount.textContent =
            "-";

        adminStudentCount.textContent =
            "-";


        if (
            error.message ===
            "SERVER_UNAVAILABLE"
        )
        {
            showAdminError(
                "SERVEUR INDISPONIBLE"
            );

            return;
        }


        if (
            error.message ===
            "UNAUTHORIZED" ||
            error.message ===
            "FORBIDDEN"
        )
        {
            showAdminError(
                "ACCES REFUSE"
            );

            return;
        }


        showAdminError(
            "IMPOSSIBLE DE CHARGER LES DONNEES"
        );
    }
}
/* ==========================================================
   MISE À JOUR DES COMPTEURS — ADMINISTRATEUR
========================================================== */

async function updateAdminMessageCounters()
{
    try
    {
        const [
            receivedMessages,
            sentMessages
        ] =
            await Promise.all([
                getReceivedMessages(),
                getSentMessages()
            ]);


        const unreadMessages =
            receivedMessages.filter(
                (message) =>
                    Number(
                        message.est_lu
                    ) !== 1
            );


        adminMessagesReceivedButton.textContent =
            `MESSAGES RECUS (${receivedMessages.length})`;

        adminMessagesSentButton.textContent =
            `MESSAGES ENVOYES (${sentMessages.length})`;

        adminMessagesNewButton.textContent =
            `NOUVEAU MESSAGE (${unreadMessages.length})`;
    }
    catch (error)
    {
        console.error(
            error
        );
    }
}

/* ==========================================================
   LECTURE D'UN MESSAGE — ADMINISTRATEUR
========================================================== */

function openAdminMessageReader(message, folder)
{
    adminMessagesList.replaceChildren();

    const reader = document.createElement("div");
    reader.className = "messages-reader";

    const header = document.createElement("div");
    header.className = "messages-reader__header";

    const subject = document.createElement("h3");
    subject.className = "messages-reader__subject";
    subject.textContent = message.objet;

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "messages-reader__close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Retour aux messages");

    closeButton.addEventListener("click", () => {
        if (folder === "received") {
            showAdminReceivedMessages();
        } else {
            showAdminSentMessages();
        }
    });

    const content = document.createElement("p");
    content.className = "messages-reader__content";
    content.textContent = message.contenu ?? "";

    header.append(subject, closeButton);
    reader.append(header, content);
    adminMessagesList.appendChild(reader);
}


/* ==========================================================
   CRÉATION D'UNE LIGNE DE MESSAGE — ADMINISTRATEUR
========================================================== */

function createAdminMessageRow(message, folder)
{
    const row = document.createElement("div");
    row.className = "admin-message-row";

    const selector = document.createElement("input");
    selector.type = "checkbox";
    selector.className = "admin-message-row__selector";
    selector.value = message.id;
    selector.setAttribute(
        "aria-label",
        `Sélectionner le message ${message.objet}`
    );

    const correspondent = document.createElement("span");

    correspondent.textContent = folder === "received"
        ? `${message.expediteur_type} #${message.expediteur_id}`
        : `${message.destinataire_type} #${message.destinataire_id}`;

    const subject = document.createElement("button");
    subject.type = "button";
    subject.className = "admin-message-row__subject";
    subject.textContent = message.objet;
    subject.setAttribute(
        "aria-label",
        `Lire le message ${message.objet}`
    );

    const status = document.createElement("span");
    status.className = "admin-message-row__status";
    status.textContent =
        Number(message.est_lu) === 1 ? "LU" : "NON LU";

    subject.addEventListener("click", async () => {
        if (
            folder === "received" &&
            Number(message.est_lu) !== 1
        ) {
            try {
                await markMessageAsRead(message.id);
                message.est_lu = 1;
                await updateAdminMessageCounters();
            } catch (error) {
                console.error(error);
            }
        }

        openAdminMessageReader(message, folder);
    });

    row.append(selector, correspondent, subject, status);

    return row;
}


/* ==========================================================
   SUPPRESSION DES MESSAGES — ADMINISTRATEUR
========================================================== */

function createAdminMessagesDeleteButton(folder)
{
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "admin-action-button";
    deleteButton.textContent = "SUPPRIMER";

    deleteButton.addEventListener("click", async () => {
        const selectedMessages =
            adminMessagesList.querySelectorAll(
                ".admin-message-row__selector:checked"
            );

        const messageIds = Array.from(selectedMessages).map(
            (selector) => Number(selector.value)
        );

        if (messageIds.length === 0) {
            return;
        }

        deleteButton.disabled = true;

        try {
            if (folder === "received") {
                await deleteReceivedMessages(messageIds);
                await showAdminReceivedMessages();
            } else {
                await deleteSentMessages(messageIds);
                await showAdminSentMessages();
            }

            await updateAdminMessageCounters();
        } catch (error) {
            console.error(error);
            deleteButton.disabled = false;
        }
    });

    return deleteButton;
}


/* ==========================================================
   AFFICHAGE DES MESSAGES REÇUS — ADMINISTRATEUR
========================================================== */

async function showAdminReceivedMessages()
{
    adminMessagesForm.hidden = true;
    adminMessagesList.hidden = false;

    adminMessagesList.textContent =
        "> CHARGEMENT DES MESSAGES...";

    try {
        const messages = await getReceivedMessages();

        adminMessagesList.replaceChildren();

        if (messages.length === 0) {
            adminMessagesList.textContent =
                "> AUCUN MESSAGE RECU";

            await updateAdminMessageCounters();
            return;
        }

        adminMessagesList.appendChild(
            createAdminMessagesDeleteButton("received")
        );

        for (const message of messages) {
            adminMessagesList.appendChild(
                createAdminMessageRow(message, "received")
            );
        }

        await updateAdminMessageCounters();
    } catch (error) {
        console.error(error);

        adminMessagesList.textContent =
            "> ERREUR : IMPOSSIBLE DE CHARGER LES MESSAGES";
    }
}


/* ==========================================================
   AFFICHAGE DES MESSAGES ENVOYÉS — ADMINISTRATEUR
========================================================== */

async function showAdminSentMessages()
{
    adminMessagesForm.hidden = true;
    adminMessagesList.hidden = false;

    adminMessagesList.textContent =
        "> CHARGEMENT DES MESSAGES...";

    try {
        const messages = await getSentMessages();

        adminMessagesList.replaceChildren();

        if (messages.length === 0) {
            adminMessagesList.textContent =
                "> AUCUN MESSAGE ENVOYE";

            await updateAdminMessageCounters();
            return;
        }

        adminMessagesList.appendChild(
            createAdminMessagesDeleteButton("sent")
        );

        for (const message of messages) {
            adminMessagesList.appendChild(
                createAdminMessageRow(message, "sent")
            );
        }

        await updateAdminMessageCounters();
    } catch (error) {
        console.error(error);

        adminMessagesList.textContent =
            "> ERREUR : IMPOSSIBLE DE CHARGER LES MESSAGES";
    }
}

/* ==========================================================
   BOUTON MESSAGES REÇUS — ADMINISTRATEUR
========================================================== */

adminMessagesReceivedButton.addEventListener(
    "click",
    async () =>
    {
        await showAdminReceivedMessages();

        await updateAdminMessageCounters();
    }
);


/* ==========================================================
   BOUTON MESSAGES ENVOYÉS — ADMINISTRATEUR
========================================================== */

adminMessagesSentButton.addEventListener(
    "click",
    async () =>
    {
        await showAdminSentMessages();

        await updateAdminMessageCounters();
    }
);


/* ==========================================================
   NOUVEAU MESSAGE — ADMINISTRATEUR
========================================================== */

async function showAdminNewMessageForm()
{
    adminMessagesList.hidden =
        true;

    adminMessagesForm.hidden =
        false;

    adminMessagesForm.reset();

    adminMessagesFormMessage.textContent =
        "";


    adminMessagesRecipient.dataset.value =
        "";

    adminMessagesRecipient.dataset.type =
        "";

    adminMessagesRecipientButton.textContent =
        "-- SELECTIONNER UN PROFESSEUR --";

    adminMessagesRecipientButton.setAttribute(
        "aria-expanded",
        "false"
    );

    adminMessagesRecipientList.innerHTML =
        "";

    adminMessagesRecipientList.hidden =
        true;


    try
    {
        const data =
            await getMessageRecipients();


        const recipients =
            data;


        for (
            const recipient of recipients
        )
        {
            const option =
                document.createElement(
                    "button"
                );


            option.type =
                "button";

            option.className =
                "admin-messages-recipient__option";

            option.dataset.value =
                recipient.id;

            option.dataset.type =
                recipient.type;

            option.textContent =
                `${recipient.prenom} ${recipient.nom} - ${recipient.email}`;


            option.addEventListener(
                "click",
                () =>
                {
                    adminMessagesRecipient.dataset.value =
                        option.dataset.value;

                    adminMessagesRecipient.dataset.type =
                        option.dataset.type;

                    adminMessagesRecipientButton.textContent =
                        option.textContent;

                    adminMessagesRecipientList.hidden =
                        true;

                    adminMessagesRecipientButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            );


            adminMessagesRecipientList.appendChild(
                option
            );
        }
    }
    catch (error)
    {
        console.error(
            error
        );


        adminMessagesFormMessage.textContent =
            "> ERREUR : IMPOSSIBLE DE CHARGER LES PROFESSEURS";
    }
}


/* ==========================================================
   BOUTON NOUVEAU MESSAGE — ADMINISTRATEUR
========================================================== */

adminMessagesNewButton.addEventListener(
    "click",
    () =>
    {
        showAdminNewMessageForm();
    }
);


/* ==========================================================
   OUVERTURE DU CHOIX DU DESTINATAIRE — ADMINISTRATEUR
========================================================== */

adminMessagesRecipientButton.addEventListener(
    "click",
    () =>
    {
        adminMessagesRecipientList.hidden =
            !adminMessagesRecipientList.hidden;


        adminMessagesRecipientButton.setAttribute(
            "aria-expanded",
            String(
                !adminMessagesRecipientList.hidden
            )
        );
    }
);


/* ==========================================================
   ENVOI DU MESSAGE — ADMINISTRATEUR
========================================================== */

adminMessagesForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        adminMessagesFormMessage.textContent =
            "";


        const recipientId =
            adminMessagesRecipient.dataset.value;

        const recipientType =
            adminMessagesRecipient.dataset.type;


        if (
            !recipientId ||
            !recipientType
        )
        {
            adminMessagesFormMessage.textContent =
                "> ERREUR : SELECTIONNEZ UN PROFESSEUR";


            return;
        }


        const subject =
            adminMessagesSubject.value.trim();


        const content =
            adminMessagesContent.value.trim();


        if (
            !subject ||
            !content
        )
        {
            adminMessagesFormMessage.textContent =
                "> ERREUR : OBJET ET MESSAGE OBLIGATOIRES";


            return;
        }


        adminMessagesSendButton.disabled =
            true;


        try
        {
            await sendMessage(
                recipientType,
                recipientId,
                subject,
                content
            );


            adminMessagesForm.reset();

            adminMessagesRecipient.dataset.value =
                "";

            adminMessagesRecipient.dataset.type =
                "";

            adminMessagesRecipientButton.textContent =
                "-- SELECTIONNER UN PROFESSEUR --";

            adminMessagesRecipientList.hidden =
                true;

            adminMessagesRecipientButton.setAttribute(
                "aria-expanded",
                "false"
            );


            adminMessagesFormMessage.textContent =
                "> MESSAGE ENVOYE";


            await updateAdminMessageCounters();
        }
        catch (error)
        {
            console.error(
                error
            );


            adminMessagesFormMessage.textContent =
                "> ERREUR : IMPOSSIBLE D'ENVOYER LE MESSAGE";
        }
        finally
        {
            adminMessagesSendButton.disabled =
                false;
        }
    }
);


/* ==========================================================
   NAVIGATION DU MENU ADMINISTRATEUR
========================================================== */

const adminMenuButtons =
    document.querySelectorAll(
        ".admin-menu__button"
    );

const adminViews =
    document.querySelectorAll(
        ".admin-view"
    );


adminMenuButtons.forEach(
    (button) =>
    {
        button.addEventListener(
            "click",
            () =>
            {
                const target = button.dataset.adminView;

                              if (target === "licences")
                {
                    loadAdminLicenseForm();
                    loadAdminLicenses();
                }


                /* ==========================================
                   BOUTON ACTIF
                ========================================== */

                adminMenuButtons.forEach(
                    (menuButton) =>
                    {
                        menuButton.classList.remove(
                            "admin-menu__button--active"
                        );
                    }
                );


                button.classList.add(
                    "admin-menu__button--active"
                );


                /* ==========================================
                   TABLEAU DE BORD
                ========================================== */

                if (
                    target === "dashboard"
                )
                {
                    loadAdminDashboard();

                    return;
                }


                /* ==========================================
                   PROFESSEURS
                ========================================== */

                if (
                    target === "professeurs"
                )
                {
                    adminViews.forEach(
                        (view) =>
                        {
                            view.hidden =
                                view.dataset.adminSection !==
                                "professeurs";
                        }
                    );


                    const adminTeachersList =
                        document.getElementById(
                            "admin-teachers-list"
                        );

                    const adminTeacherManagement =
                        document.getElementById(
                            "admin-teacher-management"
                        );


                    adminTeachersList.hidden =
                        false;

                    adminTeacherManagement.hidden =
                        true;


                    adminCurrentTeacher =
                        null;

                    adminCurrentStudents =
                        [];


                    return;
                }


                /* ==========================================
                   ELEVES
                ========================================== */

                if (
                    target === "eleves"
                )
                {
                    adminViews.forEach(
                        (view) =>
                        {
                            view.hidden =
                                view.dataset.adminSection !==
                                "eleves";
                        }
                    );


                    loadAdminStudents();


                    return;
                }


                /* ==========================================
   MESSAGERIE
========================================== */

if (
    target === "contacts"
)
{
    adminViews.forEach(
        (view) =>
        {
            view.hidden =
                view.dataset.adminSection !==
                "contacts";
        }
    );


    showAdminReceivedMessages();

updateAdminMessageCounters();


return;
}


adminViews.forEach(
    (view) =>
    {
        view.hidden =
            view.dataset.adminSection !==
            target;
    }
);


            }
        );
    }
);


/* ==========================================================
   THÈME DE LA CONSOLE ADMINISTRATEUR
========================================================== */

const adminThemeSwitch =
    document.getElementById(
        "admin-theme-switch"
    );


/* ==========================================================
   BASCULE VERT / AMBRE
========================================================== */

adminThemeSwitch.addEventListener(
    "click",
    () =>
    {
        const adminScreen =
            adminThemeSwitch.closest(
                ".admin-screen"
            );


        const amberEnabled =
            adminScreen.classList.toggle(
                "admin-screen--amber"
            );


        adminThemeSwitch.setAttribute(
            "aria-checked",
            amberEnabled
                ? "true"
                : "false"
        );
    }
);

/* ==========================================================
   ADMINISTRATION — LECTURE DE DISQUETTE AVANT AFFICHAGE
========================================================== */

const adminNavigationDiskSound =
    new Audio("assets/sounds/readerdisk2.mp3");

adminNavigationDiskSound.preload = "auto";
adminNavigationDiskSound.volume = 0.45;

const adminDiskNavigationTargets =
    new Set([
        "professeurs",
        "eleves",
        "contacts"
    ]);

let adminDiskNavigationPending = false;
let adminDiskNavigationReplay = false;

/* ==========================================================
   INTERCEPTION DES BOUTONS DU MENU
========================================================== */

document.addEventListener(
    "click",
    async (event) =>
    {
        if (adminDiskNavigationReplay)
        {
            return;
        }
        /* ==========================================================
             MODE NORMAL — NAVIGATION SANS BRUITAGE
        ========================================================== */

            const currentAdminScreen =
                document.getElementById("admin-screen");

            if (
                currentAdminScreen?.dataset.adminMode === "normal"
            )
            {
                return;
            }

        const button = event.target.closest(
            "[data-admin-view]"
        );

        if (
            !button ||
            !adminDiskNavigationTargets.has(
                button.dataset.adminView
            )
        )
        {
            return;
        }

        if (adminDiskNavigationPending)
        {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
        }

        if (
            typeof adminSoundEnabled === "function" &&
            !adminSoundEnabled()
        )
        {
            return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();

        adminDiskNavigationPending = true;

        const finish = () =>
        {
            adminNavigationDiskSound.pause();
            adminNavigationDiskSound.currentTime = 0;

            adminDiskNavigationReplay = true;

            try
            {
                button.click();
            }
            finally
            {
                adminDiskNavigationReplay = false;
                adminDiskNavigationPending = false;
            }
        };

        adminNavigationDiskSound.currentTime = 0;

        const timeout = setTimeout(
            finish,
            5000
        );

        adminNavigationDiskSound.onended = () =>
        {
            clearTimeout(timeout);
            finish();
        };

        try
        {
            await adminNavigationDiskSound.play();
        }
        catch (error)
        {
            clearTimeout(timeout);
            finish();
        }
    },
    true
);
/* ==========================================================
   MON COMPTE — ÉLÉMENTS DES FORMULAIRES
========================================================== */

const adminAccountEditButton =
    document.getElementById("admin-account-edit-button");

const adminAccountEditForm =
    document.getElementById("admin-account-edit-form");

const adminAccountEditName =
    document.getElementById("admin-account-edit-name");

const adminAccountEditFirstname =
    document.getElementById("admin-account-edit-firstname");

const adminAccountEditEmail =
    document.getElementById("admin-account-edit-email");

const adminAccountEditPassword =
    document.getElementById("admin-account-edit-password");

const adminAccountCancelButton =
    document.getElementById("admin-account-cancel-button");

const adminAccountEditMessage =
    document.getElementById("admin-account-edit-message");

const adminAccountSaveButton =
    document.getElementById("admin-account-save-button");

const adminAccountPasswordButton =
    document.getElementById("admin-account-password-button");

const adminAccountPasswordForm =
    document.getElementById("admin-account-password-form");

const adminPasswordCurrent =
    document.getElementById("admin-password-current");

const adminPasswordNew =
    document.getElementById("admin-password-new");

const adminPasswordConfirm =
    document.getElementById("admin-password-confirm");

const adminPasswordSaveButton =
    document.getElementById("admin-password-save-button");

const adminPasswordCancelButton =
    document.getElementById("admin-password-cancel-button");

const adminPasswordMessage =
    document.getElementById("admin-password-message");


/* ==========================================================
   MODALE DE CONFIRMATION DE SÉCURITÉ
========================================================== */

const adminAccountSecurityModal =
    document.getElementById("admin-account-security-modal");

const adminAccountSecurityForm =
    document.getElementById("admin-account-security-form");

const adminAccountSecurityOperation =
    document.getElementById("admin-account-security-operation");

const adminAccountSecurityDescription =
    document.getElementById("admin-account-security-description");

const adminAccountSecurityCode =
    document.getElementById("admin-account-security-code");

const adminAccountSecurityNewCode =
    document.getElementById("admin-account-security-new-code");

const adminAccountSecurityNewCodeField =
    document.getElementById("admin-account-security-new-code-field");

const adminAccountSecurityCountdown =
    document.getElementById("admin-account-security-countdown");

const adminAccountSecurityWarning =
    document.getElementById("admin-account-security-warning");

const adminAccountSecurityMessage =
    document.getElementById("admin-account-security-message");

const adminAccountSecurityCancel =
    document.getElementById("admin-account-security-cancel");

const adminAccountSecurityConfirm =
    document.getElementById("admin-account-security-confirm");


/* ==========================================================
   ÉTAT TEMPORAIRE DE LA CONFIRMATION
========================================================== */

let adminAccountSecurityPending = null;

let adminAccountSecurityTimer = null;

let adminAccountSecurityExpiration = 0;

let adminAccountSecurityBusy = false;


/* ==========================================================
   MESSAGES DE LA MODALE
========================================================== */

function setAdminAccountSecurityMessage(
    message,
    isError = false
)
{
    adminAccountSecurityMessage.textContent =
        message;

    adminAccountSecurityMessage.classList.toggle(
        "admin-account-security-message--error",
        isError
    );
}


/* ==========================================================
   EFFACEMENT DES DONNÉES SENSIBLES
========================================================== */

function clearAdminAccountSecurity()
{
    clearInterval(adminAccountSecurityTimer);

    adminAccountSecurityTimer = null;

    adminAccountSecurityPending = null;

    adminAccountSecurityExpiration = 0;

    adminAccountSecurityBusy = false;

    adminAccountSecurityForm.reset();

    adminAccountSecurityNewCodeField.hidden = true;

    adminAccountSecurityNewCode.disabled = true;

    adminAccountSecurityNewCode.required = false;

    adminAccountSecurityWarning.hidden = true;

    adminAccountSecurityCountdown.textContent = "";

    adminAccountSecurityCountdown.classList.remove(
        "admin-account-security-countdown--expired"
    );

    adminAccountSecurityConfirm.disabled = true;

    adminAccountSecurityCancel.disabled = false;

    adminAccountSecurityCode.disabled = false;

    setAdminAccountSecurityMessage("");

    adminAccountEditPassword.value = "";

    adminPasswordCurrent.value = "";

    adminPasswordNew.value = "";

    adminPasswordConfirm.value = "";

    resetAdminPasswordVisibility();
}


/* ==========================================================
   VALIDATION DES CODES DE CONFIRMATION
========================================================== */

function updateAdminAccountSecurityConfirm()
{
    const pending =
        adminAccountSecurityPending;

    const codeValid =
        /^[0-9]{6}$/.test(
            adminAccountSecurityCode.value
        );

    const newCodeValid =
        pending &&
        (
            !pending.requiresNewCode ||
            /^[0-9]{6}$/.test(
                adminAccountSecurityNewCode.value
            )
        );

    adminAccountSecurityConfirm.disabled =
        !pending ||
        adminAccountSecurityBusy ||
        Date.now() >= adminAccountSecurityExpiration ||
        !codeValid ||
        !newCodeValid;
}


/* ==========================================================
   COMPTE À REBOURS
========================================================== */

function updateAdminAccountSecurityCountdown()
{
    const remaining = Math.max(
        0,
        Math.ceil(
            (
                adminAccountSecurityExpiration -
                Date.now()
            ) / 1000
        )
    );

    const minutes =
        Math.floor(remaining / 60);

    const seconds =
        remaining % 60;

    adminAccountSecurityCountdown.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (remaining === 0)
    {
        clearInterval(adminAccountSecurityTimer);

        adminAccountSecurityTimer = null;

        adminAccountSecurityCountdown.classList.add(
            "admin-account-security-countdown--expired"
        );

        adminAccountSecurityConfirm.disabled = true;

        if (!adminAccountSecurityBusy)
        {
            adminAccountSecurityPending = null;

            adminAccountSecurityCode.value = "";

            adminAccountSecurityNewCode.value = "";

            adminAccountSecurityCode.disabled = true;

            adminAccountSecurityNewCode.disabled = true;

            setAdminAccountSecurityMessage(
                "Les codes ont expiré. Annulez puis recommencez votre demande.",
                true
            );
        }

        return;
    }

    updateAdminAccountSecurityConfirm();
}


/* ==========================================================
   OUVERTURE DE LA MODALE
========================================================== */

function openAdminAccountSecurityModal(
    operation,
    payload,
    result,
    sessionToken
)
{
    clearAdminAccountSecurity();

    const requiresNewCode =
        operation === "account" &&
        result.nouvelle_adresse_a_verifier === true;

    const requiresReconnect =
        operation === "password" ||
        requiresNewCode;

    adminAccountSecurityPending = {
        operation: operation,

        payload: payload,

        challengeToken:
            result.challenge_token,

        requiresNewCode:
            requiresNewCode,

        requiresReconnect:
            requiresReconnect,

        sessionToken:
            sessionToken
    };

    adminAccountSecurityExpiration =
        Date.now() + result.expires_in * 1000;


    if (operation === "password")
    {
        adminAccountSecurityOperation.textContent =
            "Modification du mot de passe";
    }
    else if (requiresNewCode)
    {
        adminAccountSecurityOperation.textContent =
            "Modification de l'adresse e-mail";
    }
    else
    {
        adminAccountSecurityOperation.textContent =
            "Modification des informations personnelles";
    }


    adminAccountSecurityDescription.textContent =
        requiresNewCode
            ? "Saisissez les deux codes reçus sur votre adresse actuelle et votre nouvelle adresse e-mail."
            : "Saisissez le code de confirmation reçu sur votre adresse e-mail actuelle.";


    adminAccountSecurityNewCodeField.hidden =
        !requiresNewCode;

    adminAccountSecurityNewCode.disabled =
        !requiresNewCode;

    adminAccountSecurityNewCode.required =
        requiresNewCode;

    adminAccountSecurityWarning.hidden =
        !requiresReconnect;


    adminAccountSecurityModal.showModal();

    updateAdminAccountSecurityCountdown();

    adminAccountSecurityTimer = setInterval(
        updateAdminAccountSecurityCountdown,
        1000
    );

    adminAccountSecurityCode.focus();
}


/* ==========================================================
   FERMETURE ET ANNULATION
========================================================== */

function closeAdminAccountSecurityModal()
{
    if (adminAccountSecurityBusy)
    {
        return;
    }

    clearAdminAccountSecurity();

    if (adminAccountSecurityModal.open)
    {
        adminAccountSecurityModal.close();
    }
}


adminAccountSecurityCancel.addEventListener(
    "click",
    closeAdminAccountSecurityModal
);


adminAccountSecurityModal.addEventListener(
    "cancel",
    (event) =>
    {
        event.preventDefault();

        closeAdminAccountSecurityModal();
    }
);


adminAccountSecurityModal.addEventListener(
    "close",
    () =>
    {
        if (!adminAccountSecurityModal.open)
        {
            clearAdminAccountSecurity();
        }
    }
);


/* ==========================================================
   SAISIE NUMÉRIQUE DES CODES
========================================================== */

[
    adminAccountSecurityCode,
    adminAccountSecurityNewCode
].forEach((input) =>
{
    input.addEventListener(
        "input",
        () =>
        {
            input.value = input.value
                .replace(/[^0-9]/g, "")
                .slice(0, 6);

            updateAdminAccountSecurityConfirm();
        }
    );
});


/* ==========================================================
   AFFICHER / MASQUER LES MOTS DE PASSE
========================================================== */

function updateAdminPasswordVisibility(
    button,
    visible
)
{
    const input = document.getElementById(
        button.dataset.passwordTarget
    );

    if (!input)
    {
        return;
    }

    input.type =
        visible ? "text" : "password";

    button.setAttribute(
        "aria-pressed",
        String(visible)
    );

    button.setAttribute(
        "aria-label",
        visible
            ? "Masquer le mot de passe"
            : "Afficher le mot de passe"
    );

    const svg =
        button.querySelector("svg");

    if (svg)
    {
        svg.innerHTML = visible
            ? `
                <path d="M3 3l18 18"/>
                <path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3.1 3.8"/>
                <path d="M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a10.6 10.6 0 0 0 4.1-.8"/>
                <path d="M10 10a3 3 0 0 0 4 4"/>
              `
            : `
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
                <circle cx="12" cy="12" r="3"/>
              `;
    }
}


function resetAdminPasswordVisibility()
{
    document.querySelectorAll(
        ".admin-password-toggle"
    ).forEach((button) =>
    {
        updateAdminPasswordVisibility(
            button,
            false
        );
    });
}


document.querySelectorAll(
    ".admin-password-toggle"
).forEach((button) =>
{
    button.addEventListener(
        "click",
        () =>
        {
            const input = document.getElementById(
                button.dataset.passwordTarget
            );

            if (input)
            {
                updateAdminPasswordVisibility(
                    button,
                    input.type === "password"
                );
            }
        }
    );
});


/* ==========================================================
   OUVERTURE DU FORMULAIRE DES INFORMATIONS PERSONNELLES
========================================================== */

adminAccountEditButton.addEventListener(
    "click",
    () =>
    {
        adminAccountEditName.value =
            document.getElementById(
                "admin-account-name"
            ).textContent.trim();

        adminAccountEditFirstname.value =
            document.getElementById(
                "admin-account-firstname"
            ).textContent.trim();

        adminAccountEditEmail.value =
            document.getElementById(
                "admin-account-email"
            ).textContent.trim();

        adminAccountEditPassword.value = "";

        adminAccountEditMessage.textContent = "";

        resetAdminPasswordVisibility();

        adminAccountEditForm.hidden = false;

        adminAccountEditButton.hidden = true;

        adminAccountEditName.focus();
    }
);


/* ==========================================================
   ANNULATION DES INFORMATIONS PERSONNELLES
========================================================== */

adminAccountCancelButton.addEventListener(
    "click",
    () =>
    {
        adminAccountEditForm.reset();

        resetAdminPasswordVisibility();

        adminAccountEditMessage.textContent = "";

        adminAccountEditForm.hidden = true;

        adminAccountEditButton.hidden = false;
    }
);


/* ==========================================================
   DEMANDE DE MODIFICATION DES INFORMATIONS PERSONNELLES
========================================================== */

adminAccountEditForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();

        if (adminAccountSecurityBusy)
        {
            return;
        }

        const payload = {
            nom:
                adminAccountEditName.value.trim(),

            prenom:
                adminAccountEditFirstname.value.trim(),

            email:
                adminAccountEditEmail.value.trim(),

            motDePasseActuel:
                adminAccountEditPassword.value
        };

        const sessionToken = apiToken;

        adminAccountSecurityBusy = true;

        adminAccountSaveButton.disabled = true;

        adminAccountCancelButton.disabled = true;

        adminPasswordSaveButton.disabled = true;

        adminAccountEditMessage.textContent =
            "Envoi du code de confirmation...";

        try
        {
            const result = await updateAdminAccount(
                payload.nom,
                payload.prenom,
                payload.email,
                payload.motDePasseActuel
            );

            if (
                apiToken !== sessionToken ||
                currentRole !== "administrateur"
            )
            {
                return;
            }

            adminAccountEditMessage.textContent = "";

            openAdminAccountSecurityModal(
                "account",
                payload,
                result,
                sessionToken
            );
        }
        catch (error)
        {
            adminAccountEditMessage.textContent =
                error.message;
        }
        finally
        {
            adminAccountEditPassword.value = "";

            resetAdminPasswordVisibility();

            adminAccountSecurityBusy = false;

            adminAccountSaveButton.disabled = false;

            adminAccountCancelButton.disabled = false;

            adminPasswordSaveButton.disabled = false;
        }
    }
);


/* ==========================================================
   OUVERTURE DU FORMULAIRE DU MOT DE PASSE
========================================================== */

adminAccountPasswordButton.addEventListener(
    "click",
    () =>
    {
        adminAccountPasswordForm.reset();

        adminPasswordMessage.textContent = "";

        resetAdminPasswordVisibility();

        adminAccountPasswordForm.hidden = false;

        adminAccountPasswordButton.hidden = true;

        adminPasswordCurrent.focus();
    }
);


/* ==========================================================
   ANNULATION DU MOT DE PASSE
========================================================== */

adminPasswordCancelButton.addEventListener(
    "click",
    () =>
    {
        adminAccountPasswordForm.reset();

        adminPasswordMessage.textContent = "";

        resetAdminPasswordVisibility();

        adminAccountPasswordForm.hidden = true;

        adminAccountPasswordButton.hidden = false;
    }
);


/* ==========================================================
   DEMANDE DE MODIFICATION DU MOT DE PASSE
========================================================== */

adminAccountPasswordForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();

        if (adminAccountSecurityBusy)
        {
            return;
        }

        const motDePasseActuel =
            adminPasswordCurrent.value;

        const nouveauMotDePasse =
            adminPasswordNew.value;

        const confirmation =
            adminPasswordConfirm.value;


        if (nouveauMotDePasse !== confirmation)
        {
            adminPasswordMessage.textContent =
                "Les deux nouveaux mots de passe ne correspondent pas.";

            return;
        }


        if (
            nouveauMotDePasse.length < 8 ||
            new TextEncoder().encode(nouveauMotDePasse).length > 72 ||
            !/\p{L}/u.test(nouveauMotDePasse) ||
            !/\d/.test(nouveauMotDePasse)
        )
        {
            adminPasswordMessage.textContent =
                "Le mot de passe doit contenir au moins 8 caractères, une lettre et un chiffre, sans dépasser 72 octets.";

            return;
        }


        if (motDePasseActuel === nouveauMotDePasse)
        {
            adminPasswordMessage.textContent =
                "Le nouveau mot de passe doit être différent du mot de passe actuel.";

            return;
        }


        const payload = {
            motDePasseActuel:
                motDePasseActuel,

            nouveauMotDePasse:
                nouveauMotDePasse
        };

        const sessionToken = apiToken;

        adminAccountSecurityBusy = true;

        adminPasswordSaveButton.disabled = true;

        adminPasswordCancelButton.disabled = true;

        adminAccountSaveButton.disabled = true;

        adminPasswordMessage.textContent =
            "Envoi du code de confirmation...";


        try
        {
            const result = await updateAdminPassword(
                payload.motDePasseActuel,
                payload.nouveauMotDePasse
            );

            if (
                apiToken !== sessionToken ||
                currentRole !== "administrateur"
            )
            {
                return;
            }

            adminPasswordMessage.textContent = "";

            openAdminAccountSecurityModal(
                "password",
                payload,
                result,
                sessionToken
            );
        }
        catch (error)
        {
            adminPasswordMessage.textContent =
                error.message;
        }
        finally
        {
            adminAccountPasswordForm.reset();

            resetAdminPasswordVisibility();

            adminAccountSecurityBusy = false;

            adminPasswordSaveButton.disabled = false;

            adminPasswordCancelButton.disabled = false;

            adminAccountSaveButton.disabled = false;
        }
    }
);

/* ==========================================================
   MODALE DE CONFIRMATION DE MODIFICATION DU COMPTE
========================================================== */

const adminAccountSuccessModal =
    document.getElementById("admin-account-success-modal");

const adminAccountSuccessMessage =
    document.getElementById("admin-account-success-message");

const adminAccountSuccessNotification =
    document.getElementById("admin-account-success-notification");

const adminAccountSuccessReconnect =
    document.getElementById("admin-account-success-reconnect");

const adminAccountSuccessButton =
    document.getElementById("admin-account-success-button");


let adminAccountSuccessRequiresReconnect = false;


/* ==========================================================
   OUVERTURE DE LA MODALE DE RÉUSSITE
========================================================== */

function openAdminAccountSuccessModal(
    message,
    requiresReconnect,
    notificationEmail
)
{
    adminAccountSuccessRequiresReconnect =
        requiresReconnect;

    adminAccountSuccessMessage.textContent =
        message;

    adminAccountSuccessReconnect.hidden =
        !requiresReconnect;

    adminAccountSuccessNotification.hidden =
        notificationEmail !== false;

    adminAccountSuccessNotification.textContent =
        notificationEmail === false
            ? "La modification a été enregistrée, mais la notification par e-mail n'a pas pu être envoyée."
            : "";

    adminAccountSuccessButton.textContent =
        requiresReconnect
            ? "SE RECONNECTER"
            : "OK";

    adminAccountSuccessModal.showModal();

    adminAccountSuccessButton.focus();
}


/* ==========================================================
   VALIDATION DE LA MODALE DE RÉUSSITE
========================================================== */

function closeAdminAccountSuccessModal()
{
    const requiresReconnect =
        adminAccountSuccessRequiresReconnect;

    adminAccountSuccessRequiresReconnect = false;

    adminAccountSuccessModal.close();

    if (requiresReconnect)
    {
        document.getElementById(
            "admin-logout-button"
        ).click();
    }
}


adminAccountSuccessButton.addEventListener(
    "click",
    closeAdminAccountSuccessModal
);


/* ==========================================================
   GESTION DE LA TOUCHE ÉCHAP
========================================================== */

adminAccountSuccessModal.addEventListener(
    "cancel",
    (event) =>
    {
        event.preventDefault();

        closeAdminAccountSuccessModal();
    }
);

/* ==========================================================
   CONFIRMATION DE L'OPÉRATION DE SÉCURITÉ
========================================================== */

adminAccountSecurityForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();

        updateAdminAccountSecurityConfirm();

        if (adminAccountSecurityConfirm.disabled)
        {
            return;
        }

        const pending =
            adminAccountSecurityPending;


        if (
            apiToken !== pending.sessionToken ||
            currentRole !== "administrateur"
        )
        {
            closeAdminAccountSecurityModal();

            return;
        }


        const code =
            adminAccountSecurityCode.value;

        const nouveauCode =
            pending.requiresNewCode
                ? adminAccountSecurityNewCode.value
                : null;


        adminAccountSecurityBusy = true;

        adminAccountSecurityConfirm.disabled = true;

        adminAccountSecurityCancel.disabled = true;

        adminAccountSecurityCode.disabled = true;

        adminAccountSecurityNewCode.disabled = true;

        setAdminAccountSecurityMessage(
            "Vérification en cours..."
        );


        try
        {
            let result;


            if (pending.operation === "account")
            {
                result = await confirmAdminAccount(
                    pending.payload.nom,
                    pending.payload.prenom,
                    pending.payload.email,
                    pending.payload.motDePasseActuel,
                    pending.challengeToken,
                    code,
                    nouveauCode
                );
            }
            else
            {
                result = await confirmAdminPassword(
                    pending.payload.motDePasseActuel,
                    pending.payload.nouveauMotDePasse,
                    pending.challengeToken,
                    code
                );
            }


            if (
                apiToken !== pending.sessionToken ||
                currentRole !== "administrateur"
            )
            {
                return;
            }


            if (
                pending.operation === "account" &&
                result.administrateur
            )
            {
                document.getElementById(
                    "admin-account-name"
                ).textContent =
                    result.administrateur.nom;

                document.getElementById(
                    "admin-account-firstname"
                ).textContent =
                    result.administrateur.prenom;

                document.getElementById(
                    "admin-account-email"
                ).textContent =
                    result.administrateur.email;
            }


            adminAccountEditForm.reset();

            adminAccountEditForm.hidden = true;

            adminAccountEditButton.hidden = false;

            adminAccountEditMessage.textContent = "";


            adminAccountPasswordForm.reset();

            adminAccountPasswordForm.hidden = true;

            adminAccountPasswordButton.hidden = false;

            adminPasswordMessage.textContent = "";


                       const requiresReconnect =
                pending.requiresReconnect;

            let message;

            if (pending.operation === "password")
            {
                message =
                    "Votre mot de passe a été modifié avec succès.";
            }
            else if (pending.requiresNewCode)
            {
                message =
                    "Votre adresse e-mail a été modifiée avec succès.";
            }
            else
            {
                message =
                    "Vos informations personnelles ont été modifiées avec succès.";
            }

            adminAccountSecurityBusy = false;

            closeAdminAccountSecurityModal();

            openAdminAccountSuccessModal(
                message,
                requiresReconnect,
                result.notification_email
            );
        }
        catch (error)
        {
            setAdminAccountSecurityMessage(
                error.message,
                true
            );

            adminAccountSecurityCode.value = "";

            adminAccountSecurityNewCode.value = "";


            if (
                error.status === 403 ||
                error.status === 429 ||
                error.message ===
                    "Session révoquée. Veuillez vous reconnecter." ||
                error.message ===
                    "Session administrateur invalide"
            )
            {
                clearInterval(
                    adminAccountSecurityTimer
                );

                adminAccountSecurityTimer = null;

                adminAccountSecurityPending = null;
            }


            if (
                error.message ===
                    "Session révoquée. Veuillez vous reconnecter." ||
                error.message ===
                    "Session administrateur invalide"
            )
            {
                adminAccountSecurityBusy = false;

                closeAdminAccountSecurityModal();

                document.getElementById(
                    "admin-logout-button"
                ).click();

                window.alert(error.message);
            }
        }
        finally
        {
            adminAccountSecurityBusy = false;

            adminAccountSecurityCancel.disabled = false;

            const active =
                adminAccountSecurityPending;

            adminAccountSecurityCode.disabled =
                !active;

            adminAccountSecurityNewCode.disabled =
                !active ||
                !active.requiresNewCode;


            if (active)
            {
                updateAdminAccountSecurityCountdown();

                if (adminAccountSecurityPending)
                {
                    adminAccountSecurityCode.focus();
                }
            }

            updateAdminAccountSecurityConfirm();
        }
    }
);


/* ==========================================================
   NETTOYAGE LORS DE LA DÉCONNEXION
========================================================== */

document.getElementById(
    "admin-logout-button"
).addEventListener(
    "click",
    () =>
    {
        adminAccountSecurityBusy = false;

        closeAdminAccountSecurityModal();

        adminAccountEditForm.reset();

        adminAccountEditForm.hidden = true;

        adminAccountEditButton.hidden = false;

        adminAccountEditMessage.textContent = "";

        adminAccountPasswordForm.reset();

        adminAccountPasswordForm.hidden = true;

        adminAccountPasswordButton.hidden = false;

        adminPasswordMessage.textContent = "";
    }
);
/* ==========================================================
   CHARGEMENT DU FORMULAIRE DE GÉNÉRATION DES LICENCES
========================================================== */

async function loadAdminLicenseForm()
{
    resetAdminLicenseGeneration();
    const productSelect =
        document.getElementById("admin-license-product");

    const teacherSelect =
        document.getElementById("admin-license-teacher");

    const message =
        document.getElementById("admin-license-create-message");

    const createButton =
        document.getElementById("admin-license-create-button");

    const sessionToken = apiToken;


    createButton.disabled = true;

    message.textContent =
        "Vérification de la sécurité des licences...";


    productSelect.innerHTML =
        '<option value="">Sélectionner un produit</option>';

    teacherSelect.innerHTML =
        '<option value="">Sélectionner un professeur</option>';


    try
    {
        const securityData =
            await getAdminLicenseSecurityStatus();

        const productsData =
            await getAdminProducts();

        const teachersData =
            await getAdminTeachers();


        if (
            apiToken !== sessionToken ||
            currentRole !== "administrateur"
        )
        {
            return;
        }


        for (const product of productsData.produits)
        {
            const option =
                document.createElement("option");

            option.value =
                product.id;

            option.textContent =
                product.nom;

            option.disabled =
                Number(product.generation_autorisee) !== 1;

            productSelect.appendChild(option);
        }


        for (const teacher of teachersData.professeurs)
        {
            const option =
                document.createElement("option");

            option.value =
                teacher.id;

            option.textContent =
                `${teacher.prenom} ${teacher.nom}`;

            teacherSelect.appendChild(option);
        }


        if (securityData.est_bloque)
        {
            message.textContent =
                "La sécurité des licences est temporairement bloquée.";

            return;
        }


        if (!securityData.est_active)
        {
            message.textContent =
                "Configurez la sécurité des licences dans MON COMPTE.";

            return;
        }


        message.textContent = "";

        createButton.disabled = false;
    }
    catch (error)
    {
        console.error(error);

        createButton.disabled = true;

        message.textContent =
            "Impossible de charger le formulaire de génération des licences.";
    }
}
/* ==========================================================
   MON COMPTE — STATUT DE LA DOUBLE AUTHENTIFICATION
========================================================== */

const adminAccountTotpStatus =
    document.getElementById("admin-account-totp-status");

const adminAccountTotpButton =
    document.getElementById("admin-account-totp-button");

let adminAccountTwoFactorMethod = null;


async function refreshAdminTwoFactorStatus()
{
    const sessionToken = apiToken;

    adminAccountTwoFactorMethod = null;

    adminAccountTotpButton.disabled = true;

    adminAccountTotpStatus.textContent =
        "VERIFICATION EN COURS...";

    try
    {
        const data =
            await getAdminTwoFactorStatus();

        if (
            apiToken !== sessionToken ||
            currentRole !== "administrateur"
        )
        {
            return;
        }

        if (data.est_active && data.methode === "totp")
        {
            adminAccountTwoFactorMethod = "totp";

            adminAccountTotpStatus.textContent =
                "CONFIGUREE";

            adminAccountTotpButton.disabled = false;
        }
        else if (data.est_active && data.methode === "email")
        {
            adminAccountTwoFactorMethod = "email";

            adminAccountTotpStatus.textContent =
                "NON CONFIGUREE (2FA PAR EMAIL ACTIVE)";

            adminAccountTotpButton.disabled = false;
        }
        else
        {
            adminAccountTotpStatus.textContent =
                "NON CONFIGUREE";
        }
    }
    catch (error)
    {
        if (apiToken !== sessionToken)
        {
            return;
        }

        adminAccountTotpStatus.textContent =
            "STATUT INDISPONIBLE";
    }
}


/* ==========================================================
   MON COMPTE — ACTUALISATION DU STATUT 2FA
========================================================== */

const adminAccountView =
    document.getElementById("admin-account-view");


const adminAccountStatusObserver =
    new MutationObserver(() =>
    {
        if (
            !adminAccountView.hidden &&
            currentRole === "administrateur"
        )
        {
            refreshAdminTwoFactorStatus();

            refreshAdminLicenseSecurityStatus();        }
    });


adminAccountStatusObserver.observe(
    adminAccountView,
    {
        attributes: true,
        attributeFilter: ["hidden"]
    }
);
/* ==========================================================
   MON COMPTE — ÉLÉMENTS DE LA MODALE TOTP
========================================================== */

const adminAccountTotpModal =
    document.getElementById("admin-account-totp-modal");

const adminAccountTotpTitle =
    document.getElementById("admin-account-totp-title");

const adminAccountTotpForm =
    document.getElementById("admin-account-totp-form");

const adminAccountTotpDescription =
    document.getElementById("admin-account-totp-description");

const adminAccountTotpPasswordField =
    document.getElementById("admin-account-totp-password-field");

const adminAccountTotpPassword =
    document.getElementById("admin-account-totp-password");

const adminAccountTotpEmailField =
    document.getElementById("admin-account-totp-email-field");

const adminAccountTotpEmailCode =
    document.getElementById("admin-account-totp-email-code");

const adminAccountTotpConfiguration =
    document.getElementById("admin-account-totp-configuration");

const adminAccountTotpSecret =
    document.getElementById("admin-account-totp-secret");

const adminAccountTotpCode =
    document.getElementById("admin-account-totp-code");

const adminAccountTotpInformation =
    document.getElementById("admin-account-totp-information");

const adminAccountTotpCountdown =
    document.getElementById("admin-account-totp-countdown");

const adminAccountTotpMessage =
    document.getElementById("admin-account-totp-message");

const adminAccountTotpCancel =
    document.getElementById("admin-account-totp-cancel");

const adminAccountTotpConfirm =
    document.getElementById("admin-account-totp-confirm");


/* ==========================================================
   MON COMPTE — ÉTAT DE LA CONFIGURATION 2FA
========================================================== */

let adminAccountTotpStep = 1;

let adminAccountTotpChallengeToken = null;

let adminAccountTotpTimer = null;

let adminAccountTotpExpiration = 0;

let adminAccountTotpBusy = false;

let adminAccountTotpSessionToken = null;

let adminAccountTargetMethod = null;


/* ==========================================================
   AFFICHAGE DES MESSAGES TOTP
========================================================== */

function setAdminAccountTotpMessage(
    message,
    isError = false
)
{
    adminAccountTotpMessage.textContent =
        message;

    adminAccountTotpMessage.classList.toggle(
        "admin-transfer-message--error",
        isError
    );
}


/* ==========================================================
   ARRÊT DU COMPTE À REBOURS TOTP
========================================================== */

function stopAdminAccountTotpCountdown()
{
    clearInterval(adminAccountTotpTimer);

    adminAccountTotpTimer = null;

    adminAccountTotpExpiration = 0;

    adminAccountTotpCountdown.textContent = "";

    adminAccountTotpCountdown.hidden = true;

    adminAccountTotpInformation.hidden = true;

    stopAdminAccountTotpRetryCountdown();
}


/* ==========================================================
   ACTUALISATION DU COMPTE À REBOURS TOTP
========================================================== */

function updateAdminAccountTotpCountdown()
{
    const remaining =
        Math.max(
            0,
            Math.ceil(
                (adminAccountTotpExpiration - Date.now()) / 1000
            )
        );

    const minutes =
        String(Math.floor(remaining / 60)).padStart(2, "0");

    const seconds =
        String(remaining % 60).padStart(2, "0");

    adminAccountTotpCountdown.textContent =
        `${minutes}:${seconds}`;

    if (remaining === 0)
    {
        stopAdminAccountTotpCountdown();

        adminAccountTotpChallengeToken = null;

        adminAccountTotpPassword.value = "";

        adminAccountTotpEmailCode.value = "";

        adminAccountTotpSecret.value = "";

        adminAccountTotpCode.value = "";

        adminAccountTotpPassword.disabled = true;

        adminAccountTotpEmailCode.disabled = true;

        adminAccountTotpCode.disabled = true;

        adminAccountTotpConfirm.disabled = true;

        setAdminAccountTotpMessage(
            "Le délai de sécurité a expiré. Annulez puis recommencez la configuration.",
            true
        );
    }
}


/* ==========================================================
   DÉMARRAGE DU COMPTE À REBOURS TOTP
========================================================== */

function startAdminAccountTotpCountdown(
    duration
)
{
    stopAdminAccountTotpCountdown();

    adminAccountTotpExpiration =
        Date.now() + Number(duration) * 1000;

    adminAccountTotpInformation.hidden = false;

    adminAccountTotpCountdown.hidden = false;

    adminAccountTotpTimer =
        setInterval(
            updateAdminAccountTotpCountdown,
            1000
        );

    updateAdminAccountTotpCountdown();
}


/* ==========================================================
   RÉINITIALISATION DE LA MODALE TOTP
========================================================== */

function resetAdminAccountTotpModal()
{
    stopAdminAccountTotpCountdown();

    adminAccountTotpForm.reset();

    adminAccountTotpStep = 1;

    adminAccountTotpChallengeToken = null;

    adminAccountTotpSessionToken = null;

    adminAccountTargetMethod = null;

    adminAccountTotpBusy = false;

    adminAccountTotpPasswordField.hidden = false;

    adminAccountTotpPassword.disabled = false;

    adminAccountTotpPassword.required = true;

    adminAccountTotpEmailField.hidden = true;

    adminAccountTotpEmailCode.disabled = true;

    adminAccountTotpEmailCode.required = false;

    adminAccountTotpConfiguration.hidden = true;

    adminAccountTotpSecret.value = "";

    adminAccountTotpCode.disabled = true;

    adminAccountTotpCode.required = false;

    adminAccountTotpConfirm.disabled = false;

    adminAccountTotpCancel.disabled = false;

    adminAccountTotpConfirm.textContent =
        "CONTINUER";

    adminAccountTotpDescription.textContent =
        "Saisissez votre mot de passe actuel.";

    setAdminAccountTotpMessage("");
}


/* ==========================================================
   OUVERTURE DE LA MODALE TOTP
========================================================== */

function openAdminAccountTotpModal()
{
    if (
        adminAccountTotpButton.disabled ||
        currentRole !== "administrateur" ||
        !apiToken ||
        !adminAccountTwoFactorMethod ||
        adminAccountTotpModal.open
    )
    {
        return;
    }

    resetAdminAccountTotpModal();

    adminAccountTotpSessionToken =
        apiToken;

    adminAccountTargetMethod =
        adminAccountTwoFactorMethod === "totp"
            ? "email"
            : "totp";

    adminAccountTotpTitle.textContent =
        adminAccountTargetMethod === "email"
            ? "Retour à l'authentification par e-mail"
            : "Configuration du TOTP de connexion";

    adminAccountTotpModal.showModal();

    adminAccountTotpPassword.focus();
}


/* ==========================================================
   FERMETURE DE LA MODALE TOTP
========================================================== */

function closeAdminAccountTotpModal()
{
    if (adminAccountTotpBusy)
    {
        return;
    }

    adminAccountTotpModal.close();

    resetAdminAccountTotpModal();
}


/* ==========================================================
   BOUTON DE CHANGEMENT DE MÉTHODE 2FA
========================================================== */

adminAccountTotpButton.addEventListener(
    "click",
    openAdminAccountTotpModal
);


/* ==========================================================
   ANNULATION DE LA CONFIGURATION
========================================================== */

adminAccountTotpCancel.addEventListener(
    "click",
    closeAdminAccountTotpModal
);


adminAccountTotpModal.addEventListener(
    "cancel",
    (event) =>
    {
        event.preventDefault();

        closeAdminAccountTotpModal();
    }
);


/* ==========================================================
   VALIDATION DES ÉTAPES DE CONFIGURATION 2FA
========================================================== */

adminAccountTotpForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();

        if (
            adminAccountTotpBusy ||
            !adminAccountTotpModal.open ||
            currentRole !== "administrateur" ||
            apiToken !== adminAccountTotpSessionToken
        )
        {
            return;
        }

        if (
            adminAccountTotpStep !== 1 &&
            (
                !adminAccountTotpChallengeToken ||
                Date.now() >= adminAccountTotpExpiration
            )
        )
        {
            return;
        }

        const sessionToken =
            adminAccountTotpSessionToken;

        adminAccountTotpBusy = true;

        adminAccountTotpConfirm.disabled = true;

        adminAccountTotpCancel.disabled = true;

        setAdminAccountTotpMessage(
            "Vérification en cours..."
        );


        try
        {
            /* ==================================================
               ÉTAPE 1 — VÉRIFICATION DU MOT DE PASSE
            ================================================== */

            if (adminAccountTotpStep === 1)
            {
                const result =
                    adminAccountTargetMethod === "email"
                        ? await requestAdminEmailConfiguration(
                            adminAccountTotpPassword.value
                        )
                        : await requestAdminTotpConfiguration(
                            adminAccountTotpPassword.value
                        );

                if (
                    apiToken !== sessionToken ||
                    !adminAccountTotpModal.open
                )
                {
                    return;
                }

                adminAccountTotpChallengeToken =
                    result.challenge_token;

                adminAccountTotpPassword.value = "";

                adminAccountTotpPassword.required = false;

                adminAccountTotpPassword.disabled = true;

                adminAccountTotpPasswordField.hidden = true;

                adminAccountTotpEmailField.hidden = false;

                adminAccountTotpEmailCode.disabled = false;

                adminAccountTotpEmailCode.required = true;

                adminAccountTotpStep = 2;

                if (adminAccountTargetMethod === "email")
                {
                    adminAccountTotpPasswordField.hidden = false;

                    adminAccountTotpPassword.disabled = false;

                    adminAccountTotpPassword.required = true;

                    adminAccountTotpDescription.textContent =
                        "Saisissez votre mot de passe actuel et le code reçu par e-mail.";

                    adminAccountTotpConfirm.textContent =
                        "ACTIVER L'AUTHENTIFICATION PAR EMAIL";
                }
                else
                {
                    adminAccountTotpDescription.textContent =
                        "Saisissez le code de confirmation reçu par e-mail.";
                }

                setAdminAccountTotpMessage(
                    result.message
                );

                startAdminAccountTotpCountdown(
                    result.expires_in
                );

                if (adminAccountTargetMethod === "email")
                {
                    adminAccountTotpPassword.focus();
                }
                else
                {
                    adminAccountTotpEmailCode.focus();
                }
            }


            /* ==================================================
               ÉTAPE 2 — VÉRIFICATION DU CODE EMAIL
            ================================================== */

            else if (adminAccountTotpStep === 2)
            {
                /* ==============================================
                   RETOUR À L'AUTHENTIFICATION PAR EMAIL
                ============================================== */

                if (adminAccountTargetMethod === "email")
                {
                    const result =
                        await activateAdminEmail(
                            adminAccountTotpPassword.value,
                            adminAccountTotpChallengeToken,
                            adminAccountTotpEmailCode.value.trim()
                        );

                    if (
                        apiToken !== sessionToken ||
                        !adminAccountTotpModal.open
                    )
                    {
                        return;
                    }

                    adminAccountTotpBusy = false;

                    closeAdminAccountTotpModal();

                    adminAccountTwoFactorMethod = "email";

                    adminAccountTotpStatus.textContent =
                        "NON CONFIGUREE (2FA PAR EMAIL ACTIVE)";

                    adminAccountTotpButton.disabled = true;

                    openAdminAccountSuccessModal(
                        "Votre double authentification par e-mail a été activée avec succès.",
                        true,
                        result.notification_email
                    );

                    return;
                }


                /* ==============================================
                   POURSUITE DE LA CONFIGURATION TOTP
                ============================================== */

                const result =
                    await confirmAdminTotpConfiguration(
                        adminAccountTotpChallengeToken,
                        adminAccountTotpEmailCode.value.trim()
                    );

                if (
                    apiToken !== sessionToken ||
                    !adminAccountTotpModal.open
                )
                {
                    return;
                }

                adminAccountTotpChallengeToken =
                    result.challenge_token;

                adminAccountTotpEmailCode.value = "";

                adminAccountTotpEmailCode.required = false;

                adminAccountTotpEmailCode.disabled = true;

                adminAccountTotpEmailField.hidden = true;

                adminAccountTotpConfiguration.hidden = false;

                adminAccountTotpSecret.value =
                    result.secret;

                adminAccountTotpCode.disabled = false;

                adminAccountTotpCode.required = true;

                adminAccountTotpStep = 3;

                adminAccountTotpDescription.textContent =
                    "Configurez votre authentificateur puis saisissez le code TOTP.";

                adminAccountTotpConfirm.textContent =
                    "ACTIVER LE TOTP";

                setAdminAccountTotpMessage("");

                startAdminAccountTotpCountdown(
                    result.expires_in
                );

                adminAccountTotpSecret.focus();

                adminAccountTotpSecret.select();
            }


            /* ==================================================
               ÉTAPE 3 — ACTIVATION DU TOTP
            ================================================== */

            else if (adminAccountTotpStep === 3)
            {
                const result =
                    await activateAdminTotp(
                        adminAccountTotpChallengeToken,
                        adminAccountTotpCode.value.trim()
                    );

                if (
                    apiToken !== sessionToken ||
                    !adminAccountTotpModal.open
                )
                {
                    return;
                }

                adminAccountTotpBusy = false;

                closeAdminAccountTotpModal();

                adminAccountTwoFactorMethod = "totp";

                adminAccountTotpStatus.textContent =
                    "CONFIGUREE";

                adminAccountTotpButton.disabled = true;

                openAdminAccountSuccessModal(
                    "Votre double authentification TOTP a été activée avec succès.",
                    true,
                    result.notification_email
                );
            }
        }
        catch (error)
        {
            if (
                apiToken !== sessionToken ||
                !adminAccountTotpModal.open
            )
            {
                return;
            }

                       if (
                adminAccountTotpStep === 1 &&
                error.status === 429 &&
                error.retry_after > 0
            )
            {
                adminAccountTotpPassword.value = "";

                startAdminAccountTotpRetryCountdown(
                    error.retry_after
                );

                return;
            }

            setAdminAccountTotpMessage(
                error.message,
                true
            );

            if (adminAccountTotpStep === 1)
            {
                adminAccountTotpPassword.value = "";

                adminAccountTotpPassword.focus();
            }
            else if (adminAccountTotpStep === 2)
            {
                adminAccountTotpEmailCode.value = "";

                if (adminAccountTargetMethod === "email")
                {
                    adminAccountTotpPassword.value = "";

                    adminAccountTotpPassword.focus();
                }
                else
                {
                    adminAccountTotpEmailCode.focus();
                }
            }
            else
            {
                adminAccountTotpCode.value = "";

                adminAccountTotpCode.focus();
            }

            if (
                error.status === 403 ||
                error.status === 429
            )
            {
                stopAdminAccountTotpCountdown();

                adminAccountTotpChallengeToken = null;

                adminAccountTotpPassword.value = "";

                adminAccountTotpSecret.value = "";

                adminAccountTotpEmailCode.disabled = true;

                adminAccountTotpCode.disabled = true;

                if (adminAccountTotpStep !== 1)
                {
                    adminAccountTotpPassword.disabled = true;
                }
            }

            if (
                error.message ===
                    "Session révoquée. Veuillez vous reconnecter." ||
                error.message ===
                    "Session administrateur invalide"
            )
            {
                adminAccountTotpBusy = false;

                closeAdminAccountTotpModal();

                document.getElementById(
                    "admin-logout-button"
                ).click();

                window.alert(error.message);
            }
        }
        finally
        {
            adminAccountTotpBusy = false;

            if (
                adminAccountTotpModal.open &&
                apiToken === sessionToken
            )
            {
                adminAccountTotpCancel.disabled = false;

                              adminAccountTotpConfirm.disabled =
                    Date.now() < adminAccountTotpRetryExpiration ||
                    (
                        adminAccountTotpStep !== 1 &&
                        (
                            !adminAccountTotpChallengeToken ||
                            Date.now() >= adminAccountTotpExpiration
                        )
                    );
            }
        }
    }
);


/* ==========================================================
   NETTOYAGE DE LA MODALE TOTP LORS DE LA DÉCONNEXION
========================================================== */

document.getElementById(
    "admin-logout-button"
).addEventListener(
    "click",
    () =>
    {
        adminAccountTotpBusy = false;

        adminAccountTwoFactorMethod = null;

        closeAdminAccountTotpModal();
    }
);
/* ==========================================================
   MON COMPTE — DÉLAI AVANT UNE NOUVELLE DEMANDE
========================================================== */

let adminAccountTotpRetryTimer = null;

let adminAccountTotpRetryExpiration = 0;


/* ==========================================================
   ARRÊT DU DÉCOMPTE DES SECONDES
========================================================== */

function stopAdminAccountTotpRetryCountdown()
{
    clearInterval(adminAccountTotpRetryTimer);

    adminAccountTotpRetryTimer = null;

    adminAccountTotpRetryExpiration = 0;
}


/* ==========================================================
   ACTUALISATION DU DÉCOMPTE DES SECONDES
========================================================== */

function updateAdminAccountTotpRetryCountdown()
{
    const remaining =
        Math.max(
            0,
            Math.ceil(
                (adminAccountTotpRetryExpiration - Date.now()) / 1000
            )
        );

    if (remaining === 0)
    {
        stopAdminAccountTotpRetryCountdown();

        setAdminAccountTotpMessage("");

        adminAccountTotpConfirm.disabled =
            adminAccountTotpBusy;

        adminAccountTotpPassword.focus();

        return;
    }

    adminAccountTotpConfirm.disabled = true;

    setAdminAccountTotpMessage(
        `Attendez ${remaining} seconde${remaining > 1 ? "s" : ""} avant une nouvelle demande.`,
        true
    );
}


/* ==========================================================
   DÉMARRAGE DU DÉCOMPTE DES SECONDES
========================================================== */

function startAdminAccountTotpRetryCountdown(
    duration
)
{
    stopAdminAccountTotpRetryCountdown();

    adminAccountTotpRetryExpiration =
        Date.now() + Number(duration) * 1000;

    adminAccountTotpRetryTimer =
        setInterval(
            updateAdminAccountTotpRetryCountdown,
            1000
        );

    updateAdminAccountTotpRetryCountdown();
}
/* ==========================================================
   GÉNÉRATION ADMINISTRATIVE DES LICENCES
========================================================== */

const adminLicenseCreateForm =
    document.getElementById("admin-license-create-form");

const adminLicenseCreateButton =
    document.getElementById("admin-license-create-button");

const adminLicenseCreateMessage =
    document.getElementById("admin-license-create-message");

const adminLicenseGenerationCode =
    document.getElementById("admin-license-security-code");

const adminLicenseGenerationCountdown =
    document.getElementById("admin-license-generation-countdown");


let adminLicenseGenerationChallengeToken = null;

let adminLicenseGenerationTimer = null;

let adminLicenseGenerationExpiration = null;

let adminLicenseGenerationSession = null;

let adminLicenseGenerationParameters = null;

let adminLicenseGenerationBusy = false;


/* ==========================================================
   RÉINITIALISATION DE LA GÉNÉRATION
========================================================== */

function resetAdminLicenseGeneration()
{
    clearInterval(adminLicenseGenerationTimer);

    adminLicenseGenerationTimer = null;

    adminLicenseGenerationExpiration = null;

    adminLicenseGenerationChallengeToken = null;

    adminLicenseGenerationSession = null;

    adminLicenseGenerationParameters = null;

    adminLicenseGenerationCode.value = "";

    adminLicenseGenerationCode.disabled = true;

    adminLicenseGenerationCode.required = false;

    adminLicenseGenerationCountdown.textContent = "";

    adminLicenseGenerationCountdown.hidden = true;

    adminLicenseCreateButton.textContent =
        "Recevoir le code par e-mail";
}


/* ==========================================================
   COMPTE À REBOURS DE GÉNÉRATION
========================================================== */

function startAdminLicenseGenerationCountdown(seconds)
{
    clearInterval(adminLicenseGenerationTimer);

    adminLicenseGenerationExpiration =
        Date.now() + seconds * 1000;

    adminLicenseGenerationCountdown.hidden = false;


    function updateCountdown()
    {
        if (
            apiToken !== adminLicenseGenerationSession ||
            currentRole !== "administrateur"
        )
        {
            resetAdminLicenseGeneration();

            adminLicenseCreateButton.disabled = true;

            return;
        }


        const remaining = Math.max(
            0,
            Math.ceil(
                (adminLicenseGenerationExpiration - Date.now()) / 1000
            )
        );

        const minutes =
            Math.floor(remaining / 60);

        const secondsRemaining =
            String(remaining % 60).padStart(2, "0");


        adminLicenseGenerationCountdown.textContent =
            `Code valable pendant ${minutes}:${secondsRemaining}`;


        if (remaining === 0)
        {
            resetAdminLicenseGeneration();

            adminLicenseCreateMessage.textContent =
                "Le code a expiré. Demandez un nouveau code.";

            adminLicenseCreateButton.disabled =
                adminLicenseGenerationBusy;
        }
    }


    adminLicenseGenerationTimer =
        setInterval(updateCountdown, 1000);

    updateCountdown();
}


/* ==========================================================
   MODIFICATION DES PARAMÈTRES DE GÉNÉRATION
========================================================== */

const adminLicenseGenerationFields = [
    document.getElementById("admin-license-product"),
    document.getElementById("admin-license-teacher"),
    document.getElementById("admin-license-type"),
    document.getElementById("admin-license-quantity"),
    document.getElementById("admin-license-periodicity")
];


for (const field of adminLicenseGenerationFields)
{
    field.addEventListener(
        "input",
        () =>
        {
            if (adminLicenseGenerationChallengeToken)
            {
                resetAdminLicenseGeneration();

                adminLicenseCreateMessage.textContent =
                    "Les paramètres ont changé. Demandez un nouveau code.";
            }
        }
    );
}


/* ==========================================================
   VALIDATION DE LA GÉNÉRATION ADMINISTRATIVE
========================================================== */

adminLicenseCreateForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();


        if (
            adminLicenseCreateButton.disabled ||
            adminLicenseGenerationBusy ||
            !apiToken ||
            currentRole !== "administrateur"
        )
        {
            return;
        }


        const sessionToken = apiToken;


        const produitId =
            Number(
                document.getElementById(
                    "admin-license-product"
                ).value
            );

        const professeurId =
            Number(
                document.getElementById(
                    "admin-license-teacher"
                ).value
            );

        const typeLicence =
            document.getElementById(
                "admin-license-type"
            ).value;

        const quantite =
            Number(
                document.getElementById(
                    "admin-license-quantity"
                ).value
            );

        const periodicite =
            document.getElementById(
                "admin-license-periodicity"
            ).value;


        const parameters = [
            produitId,
            professeurId,
            typeLicence,
            quantite,
            periodicite
        ];


        adminLicenseCreateMessage.textContent = "";


        if (
            !Number.isInteger(produitId) ||
            produitId <= 0 ||
            !Number.isInteger(professeurId) ||
            professeurId <= 0
        )
        {
            adminLicenseCreateMessage.textContent =
                "Sélectionne un produit et un professeur.";

            return;
        }


        if (!["eleve", "pro"].includes(typeLicence))
        {
            adminLicenseCreateMessage.textContent =
                "Type de licence invalide.";

            return;
        }


        if (
            !Number.isInteger(quantite) ||
            quantite < 1 ||
            quantite > 100
        )
        {
            adminLicenseCreateMessage.textContent =
                "Le nombre de licences doit être compris entre 1 et 100.";

            return;
        }


        if (!["mensuelle", "annuelle"].includes(periodicite))
        {
            adminLicenseCreateMessage.textContent =
                "Périodicité invalide.";

            return;
        }


        if (
            adminLicenseGenerationChallengeToken &&
            (
                adminLicenseGenerationSession !== sessionToken ||
                JSON.stringify(parameters) !==
                    adminLicenseGenerationParameters ||
                Date.now() >= adminLicenseGenerationExpiration
            )
        )
        {
            resetAdminLicenseGeneration();

            adminLicenseCreateMessage.textContent =
                "Demandez un nouveau code de sécurité.";

            return;
        }


        adminLicenseGenerationBusy = true;

        adminLicenseCreateButton.disabled = true;


        for (const field of adminLicenseGenerationFields)
        {
            field.disabled = true;
        }


        try
        {
            /* ==============================================
               ÉTAPE 1 — DEMANDE DU CODE PAR E-MAIL
            ============================================== */

            if (!adminLicenseGenerationChallengeToken)
            {
                adminLicenseCreateMessage.textContent =
                    "Envoi du code de sécurité par e-mail...";


                const data =
                    await requestAdminLicenseGenerationEmail(
                        produitId,
                        professeurId,
                        typeLicence,
                        quantite,
                        periodicite
                    );


                if (
                    apiToken !== sessionToken ||
                    currentRole !== "administrateur"
                )
                {
                    resetAdminLicenseGeneration();

                    return;
                }


                if (
                    !data.challenge_token ||
                    !Number.isFinite(Number(data.expires_in)) ||
                    Number(data.expires_in) <= 0
                )
                {
                    throw new Error(
                        "Demande de sécurité invalide."
                    );
                }


                adminLicenseGenerationChallengeToken =
                    data.challenge_token;

                adminLicenseGenerationSession =
                    sessionToken;

                adminLicenseGenerationParameters =
                    JSON.stringify(parameters);


                adminLicenseGenerationCode.disabled = false;

                adminLicenseGenerationCode.required = true;

                adminLicenseGenerationCode.value = "";


                adminLicenseCreateButton.textContent =
                    "Générer les licences";


                adminLicenseCreateMessage.textContent =
                    data.message;


                startAdminLicenseGenerationCountdown(
                    Number(data.expires_in)
                );


                adminLicenseGenerationCode.focus();

                return;
            }


            /* ==============================================
               ÉTAPE 2 — VÉRIFICATION DU CODE
            ============================================== */

            const code =
                adminLicenseGenerationCode.value.trim();


            if (!/^\d{6}$/.test(code))
            {
                adminLicenseCreateMessage.textContent =
                    "Le code de sécurité doit contenir 6 chiffres.";

                return;
            }


            adminLicenseGenerationCode.value = "";

            adminLicenseGenerationCode.disabled = true;


            adminLicenseCreateMessage.textContent =
                "Vérification du code de sécurité...";


            const authorization =
                await authorizeAdminLicenseGeneration(
                    produitId,
                    professeurId,
                    typeLicence,
                    quantite,
                    periodicite,
                    adminLicenseGenerationChallengeToken,
                    code
                );


            if (
                apiToken !== sessionToken ||
                currentRole !== "administrateur"
            )
            {
                resetAdminLicenseGeneration();

                return;
            }


            if (!authorization.authorization_token)
            {
                resetAdminLicenseGeneration();

                throw new Error(
                    "Autorisation de génération invalide."
                );
            }


            resetAdminLicenseGeneration();


            /* ==============================================
               ÉTAPE 3 — GÉNÉRATION DES LICENCES
            ============================================== */

            adminLicenseCreateMessage.textContent =
                "Génération des licences en cours...";


            const result =
                await generateAdminLicenses(
                    produitId,
                    professeurId,
                    typeLicence,
                    quantite,
                    periodicite,
                    authorization.authorization_token
                );


            if (
                apiToken !== sessionToken ||
                currentRole !== "administrateur"
            )
            {
                return;
            }


            adminLicenseCreateForm.reset();


            adminLicenseCreateMessage.textContent =
                result.message;


                       if (result.avertissement)
            {
                adminLicenseCreateMessage.textContent +=
                    " — " + result.avertissement;
            }


            await loadAdminLicenses();
        }
        catch (error)
        {
            if (
                apiToken !== sessionToken ||
                currentRole !== "administrateur"
            )
            {
                resetAdminLicenseGeneration();

                return;
            }


            adminLicenseCreateMessage.textContent =
                error.message;


            if (
                error.status === 401 ||
                error.status === 403 ||
                error.status === 409 ||
                error.status === 410 ||
                error.status === 423 ||
                error.status === 429
            )
            {
                resetAdminLicenseGeneration();
            }


            if (adminLicenseGenerationChallengeToken)
            {
                adminLicenseGenerationCode.disabled = false;

                adminLicenseGenerationCode.focus();
            }
        }
        finally
        {
            adminLicenseGenerationBusy = false;


            for (const field of adminLicenseGenerationFields)
            {
                field.disabled = false;
            }


            adminLicenseCreateButton.disabled =
                apiToken !== sessionToken ||
                currentRole !== "administrateur";
        }
    }
);
/* ==========================================================
   MON COMPTE — STATUT DE LA SÉCURITÉ DES LICENCES
========================================================== */

async function refreshAdminLicenseSecurityStatus()
{
    const status =
        document.getElementById(
            "admin-license-security-status"
        );

    const button =
        document.getElementById(
            "admin-license-security-configure-button"
        );


    const sessionToken = apiToken;


    button.disabled = true;

    status.textContent =
        "VERIFICATION EN COURS...";


    try
    {
        const data =
            await getAdminLicenseSecurityStatus();


        if (
            apiToken !== sessionToken ||
            currentRole !== "administrateur"
        )
        {
            return;
        }


        if (data.est_bloque)
        {
            status.textContent =
                "TEMPORAIREMENT BLOQUEE";
        }
        else if (data.est_active)
        {
            status.textContent =
                "CONFIGUREE";
        }
               else
        {
            status.textContent =
                "NON CONFIGUREE";

            button.disabled =
                false;
        }
    }
    catch (error)
    {
        if (apiToken !== sessionToken)
        {
            return;
        }


        status.textContent =
            "STATUT INDISPONIBLE";
    }
}
/* ==========================================================
   MODALE DE CONFIGURATION DE LA SÉCURITÉ DES LICENCES
========================================================== */

const adminLicenseSecurityModal =
    document.getElementById("admin-license-security-modal");

const adminLicenseSecurityConfigureButton =
    document.getElementById("admin-license-security-configure-button");

const adminLicenseSecurityForm =
    document.getElementById("admin-license-security-form");

const adminLicenseSecurityDescription =
    document.getElementById("admin-license-security-description");

const adminLicenseSecurityPasswordField =
    document.getElementById("admin-license-security-password-field");

const adminLicenseSecurityPassword =
    document.getElementById("admin-license-security-password");

const adminLicenseSecurityEmailField =
    document.getElementById("admin-license-security-email-field");

const adminLicenseSecurityEmailCode =
    document.getElementById("admin-license-security-email-code");



const adminLicenseSecurityInformation =
    document.getElementById("admin-license-security-information");

const adminLicenseSecurityCountdown =
    document.getElementById("admin-license-security-countdown");

const adminLicenseSecurityMessage =
    document.getElementById("admin-license-security-message");

const adminLicenseSecurityCancel =
    document.getElementById("admin-license-security-cancel");

const adminLicenseSecurityConfirm =
    document.getElementById("admin-license-security-confirm");


/* ==========================================================
   DONNÉES DE CONFIGURATION
========================================================== */

let adminLicenseSecurityStep = 1;

let adminLicenseSecurityChallengeToken = null;

let adminLicenseSecurityTimer = null;

let adminLicenseSecurityExpiration = null;

let adminLicenseSecuritySession = null;

let adminLicenseSecurityBusy = false;


/* ==========================================================
   ARRÊT DU COMPTE À REBOURS
========================================================== */

function stopAdminLicenseSecurityCountdown()
{
    clearInterval(adminLicenseSecurityTimer);

    adminLicenseSecurityTimer = null;

    adminLicenseSecurityExpiration = null;

    adminLicenseSecurityCountdown.textContent = "";

    adminLicenseSecurityCountdown.hidden = true;

    adminLicenseSecurityInformation.hidden = true;
}


/* ==========================================================
   COMPTE À REBOURS DE CONFIGURATION
========================================================== */

function startAdminLicenseSecurityCountdown(seconds)
{
    stopAdminLicenseSecurityCountdown();

    adminLicenseSecurityExpiration =
        Date.now() + seconds * 1000;

    adminLicenseSecurityCountdown.hidden = false;

    adminLicenseSecurityInformation.hidden = false;

    function updateCountdown()
    {
        const remaining = Math.max(
            0,
            Math.ceil(
                (adminLicenseSecurityExpiration - Date.now()) / 1000
            )
        );

        const minutes =
            Math.floor(remaining / 60);

        const secondsRemaining =
            String(remaining % 60).padStart(2, "0");

        adminLicenseSecurityCountdown.textContent =
            `${minutes}:${secondsRemaining}`;

        if (remaining === 0)
        {
            clearInterval(adminLicenseSecurityTimer);

            adminLicenseSecurityTimer = null;

            adminLicenseSecurityChallengeToken = null;

            adminLicenseSecurityEmailCode.value = "";

            adminLicenseSecurityEmailCode.disabled = true;

            adminLicenseSecurityConfirm.disabled = true;

            adminLicenseSecurityMessage.textContent =
                "Le délai est expiré. Annulez puis recommencez la configuration.";
        }
    }

    adminLicenseSecurityTimer =
        setInterval(updateCountdown, 1000);

    updateCountdown();
}

/* ==========================================================
   RÉINITIALISATION DE LA MODALE
========================================================== */

function resetAdminLicenseSecurityModal()
{
    stopAdminLicenseSecurityCountdown();

    adminLicenseSecurityForm.reset();

    adminLicenseSecurityStep = 1;

    adminLicenseSecurityChallengeToken = null;

    adminLicenseSecuritySession = null;

    adminLicenseSecurityBusy = false;

    adminLicenseSecurityPasswordField.hidden = false;

    adminLicenseSecurityPassword.disabled = false;

    adminLicenseSecurityPassword.required = true;

    adminLicenseSecurityEmailField.hidden = true;

    adminLicenseSecurityEmailCode.disabled = true;

    adminLicenseSecurityEmailCode.required = false;

    adminLicenseSecurityDescription.textContent =
        "Saisissez votre mot de passe actuel.";

    adminLicenseSecurityMessage.textContent = "";

    adminLicenseSecurityConfirm.textContent =
        "CONTINUER";

    adminLicenseSecurityConfirm.hidden = false;

    adminLicenseSecurityConfirm.disabled = false;

    adminLicenseSecurityCancel.textContent =
        "ANNULER";

    adminLicenseSecurityCancel.disabled = false;
}

/* ==========================================================
   OUVERTURE DE LA MODALE
========================================================== */

adminLicenseSecurityConfigureButton.addEventListener(
    "click",
    () =>
    {
        if (!apiToken || currentRole !== "administrateur")
        {
            return;
        }

        resetAdminLicenseSecurityModal();

        adminLicenseSecuritySession = apiToken;

        adminLicenseSecurityModal.showModal();

        adminLicenseSecurityPassword.focus();
    }
);


/* ==========================================================
   FERMETURE DE LA MODALE
========================================================== */

adminLicenseSecurityCancel.addEventListener(
    "click",
    () =>
    {
        if (!adminLicenseSecurityBusy)
        {
            adminLicenseSecurityModal.close();
        }
    }
);

adminLicenseSecurityModal.addEventListener(
    "cancel",
    (event) =>
    {
        if (adminLicenseSecurityBusy)
        {
            event.preventDefault();
        }
    }
);

adminLicenseSecurityModal.addEventListener(
    "close",
    () =>
    {
        resetAdminLicenseSecurityModal();

        refreshAdminLicenseSecurityStatus();
    }
);


/* ==========================================================
   VALIDATION DES ÉTAPES DE CONFIGURATION
========================================================== */

adminLicenseSecurityForm.addEventListener(
    "submit",
    async (event) =>
    {
        event.preventDefault();

        if (
            adminLicenseSecurityBusy ||
            adminLicenseSecurityConfirm.disabled ||
            !apiToken ||
            currentRole !== "administrateur" ||
            apiToken !== adminLicenseSecuritySession
        )
        {
            return;
        }

        const sessionToken = apiToken;

        adminLicenseSecurityBusy = true;

        adminLicenseSecurityConfirm.disabled = true;

        adminLicenseSecurityCancel.disabled = true;

        adminLicenseSecurityMessage.textContent =
            "Vérification en cours...";

        try
        {
            /* ==============================================
               ÉTAPE 1 — MOT DE PASSE
            ============================================== */

            if (adminLicenseSecurityStep === 1)
            {
                const password =
                    adminLicenseSecurityPassword.value;

                adminLicenseSecurityPassword.value = "";

                const data =
                    await requestAdminLicenseSecurityConfiguration(
                        password
                    );

                if (
                    apiToken !== sessionToken ||
                    !adminLicenseSecurityModal.open
                )
                {
                    return;
                }

                adminLicenseSecurityChallengeToken =
                    data.challenge_token;

                adminLicenseSecurityStep = 2;

                adminLicenseSecurityPasswordField.hidden = true;

                adminLicenseSecurityPassword.disabled = true;

                adminLicenseSecurityPassword.required = false;

                adminLicenseSecurityEmailField.hidden = false;

                adminLicenseSecurityEmailCode.disabled = false;

                adminLicenseSecurityEmailCode.required = true;

                adminLicenseSecurityDescription.textContent =
                    "Saisissez le code de sécurité reçu par e-mail.";

                adminLicenseSecurityMessage.textContent =
                    data.message;

                adminLicenseSecurityConfirm.textContent =
                    "ACTIVER";

                startAdminLicenseSecurityCountdown(
                    data.expires_in
                );

                adminLicenseSecurityEmailCode.focus();
            }

            /* ==============================================
               ÉTAPE 2 — VALIDATION DU CODE REÇU PAR E-MAIL
            ============================================== */

            else if (adminLicenseSecurityStep === 2)
            {
                const code =
                    adminLicenseSecurityEmailCode.value.trim();

                adminLicenseSecurityEmailCode.value = "";

                const data =
                    await confirmAdminLicenseSecurityEmail(
                        adminLicenseSecurityChallengeToken,
                        code
                    );

                if (
                    apiToken !== sessionToken ||
                    !adminLicenseSecurityModal.open
                )
                {
                    return;
                }

                if (data.est_active !== true)
                {
                    throw new Error(
                        "La protection des licences n'a pas été activée."
                    );
                }

                stopAdminLicenseSecurityCountdown();

                adminLicenseSecurityChallengeToken = null;

                adminLicenseSecurityEmailField.hidden = true;

                adminLicenseSecurityEmailCode.disabled = true;

                adminLicenseSecurityEmailCode.required = false;

                adminLicenseSecurityStep = 3;

                adminLicenseSecurityDescription.textContent =
                    "La sécurité des licences par e-mail est maintenant active.";

                adminLicenseSecurityMessage.textContent =
                    data.message;

                adminLicenseSecurityConfirm.hidden = true;

                adminLicenseSecurityCancel.textContent =
                    "FERMER";

                await refreshAdminLicenseSecurityStatus();
            }
        }
        catch (error)
        {
            if (
                apiToken === sessionToken &&
                adminLicenseSecurityModal.open
            )
            {
                adminLicenseSecurityMessage.textContent =
                    error.message;

                if (error.status === 429)
                {
                    stopAdminLicenseSecurityCountdown();

                    adminLicenseSecurityChallengeToken = null;

                    adminLicenseSecurityEmailCode.disabled = true;

                    adminLicenseSecurityStep = 0;
                }
            }
        }
        finally
        {
            adminLicenseSecurityBusy = false;

            adminLicenseSecurityCancel.disabled = false;

            adminLicenseSecurityConfirm.disabled =
                apiToken !== sessionToken ||
                adminLicenseSecurityStep === 0 ||
                adminLicenseSecurityStep === 3 ||
                (
                    adminLicenseSecurityStep === 2 &&
                    !adminLicenseSecurityChallengeToken
                );
        }
    }
);
/* ==========================================================
   ÉLÉMENTS HTML — LISTE DES LICENCES
========================================================== */

const adminLicenseTableBody =
    document.getElementById(
        "admin-license-table-body"
    );


const adminLicenseStatusFilter =
    document.getElementById(
        "admin-license-status-filter"
    );


const adminLicensesListMessage =
    document.getElementById(
        "admin-licenses-list-message"
    );


/* ==========================================================
   DONNÉES DES LICENCES
========================================================== */

let adminLicenses =
    [];


let adminLicensesSession =
    null;


let adminLicensesRequestId =
    0;


/* ==========================================================
   LIBELLÉS DES LICENCES
========================================================== */

const adminLicenseStatusLabels = {
    disponible: "Disponible",
    attribuee: "Attribuée",
    active: "Active",
    expiree: "Expirée",
    suspendue: "Suspendue",
    revoquee: "Révoquée"
};


const adminLicenseTypeLabels = {
    eleve: "ÉLÈVE",
    pro: "PRO"
};


const adminLicensePeriodicityLabels = {
    mensuelle: "Mensuelle",
    annuelle: "Annuelle"
};


const adminLicenseOriginLabels = {
    administrative: "Administrative"
};


/* ==========================================================
   CRÉATION D'UNE LIGNE DE LICENCE
========================================================== */

function createAdminLicenseRow(
    licence
)
{
    const row =
        document.createElement("tr");


    const teacherName =
        `${licence.professeur_prenom || ""} ${licence.professeur_nom || ""}`.trim() ||
        "-";


    const studentName =
        `${licence.eleve_prenom || ""} ${licence.eleve_nom || ""}`.trim() ||
        "-";


    const values = [
        licence.id,

        licence.produit_nom || "-",

        licence.cle_licence || "Non générée",

        adminLicenseTypeLabels[
            licence.type_licence
        ] || licence.type_licence || "-",

        teacherName,

        studentName,

        adminLicenseOriginLabels[
            licence.origine
        ] || licence.origine || "-",

        adminLicensePeriodicityLabels[
            licence.periodicite
        ] || licence.periodicite || "-",

        adminLicenseStatusLabels[
            licence.statut
        ] || licence.statut || "-"
    ];


    for (const [index, value] of values.entries())
    {
        const cell =
            document.createElement("td");


        cell.textContent =
            value;


        if (
            index === 2 &&
            licence.cle_licence
        )
        {
            const copyButton =
                document.createElement("button");


            copyButton.type =
                "button";


            copyButton.className =
                "admin-button";


            copyButton.textContent =
                "[ COPIER ]";


            copyButton.addEventListener(
                "click",
                async () =>
                {
                    if (
                        !apiToken ||
                        currentRole !== "administrateur" ||
                        adminLicensesSession !== apiToken
                    )
                    {
                        return;
                    }


                    try
                    {
                        await navigator.clipboard.writeText(
                            licence.cle_licence
                        );


                        copyButton.textContent =
                            "[ COPIÉ ]";


                        setTimeout(
                            () =>
                            {
                                copyButton.textContent =
                                    "[ COPIER ]";
                            },
                            1500
                        );
                    }
                    catch (error)
                    {
                        copyButton.textContent =
                            "[ ÉCHEC ]";
                    }
                }
            );


            cell.appendChild(
                document.createElement("br")
            );


            cell.appendChild(
                copyButton
            );
        }


        row.appendChild(
            cell
        );
    }


    return row;
}


/* ==========================================================
   AFFICHAGE DES LICENCES
========================================================== */

function displayAdminLicenses(
    licences
)
{
    adminLicenseTableBody.replaceChildren();


    if (licences.length === 0)
    {
        const row =
            document.createElement("tr");


        const cell =
            document.createElement("td");


        cell.colSpan =
            9;


        cell.textContent =
            "> AUCUNE LICENCE À AFFICHER";


        row.appendChild(
            cell
        );


        adminLicenseTableBody.appendChild(
            row
        );


        return;
    }


    for (const licence of licences)
    {
        const row =
            createAdminLicenseRow(
                licence
            );


        adminLicenseTableBody.appendChild(
            row
        );
    }
}


/* ==========================================================
   FILTRAGE DES LICENCES PAR STATUT
========================================================== */

function filterAdminLicenses()
{
    if (
        !apiToken ||
        currentRole !== "administrateur" ||
        adminLicensesSession !== apiToken
    )
    {
        adminLicenses = [];

        adminLicenseTableBody.replaceChildren();

        return;
    }


    const selectedStatus =
        adminLicenseStatusFilter.value;


    const filteredLicenses =
        selectedStatus === "all"

            ? adminLicenses

            : adminLicenses.filter(
                (licence) =>
                    licence.statut === selectedStatus
            );


    displayAdminLicenses(
        filteredLicenses
    );
}


/* ==========================================================
   CHARGEMENT DE LA LISTE DES LICENCES
========================================================== */

async function loadAdminLicenses()
{
    const sessionToken =
        apiToken;


    const requestId =
        ++adminLicensesRequestId;


    adminLicenses =
        [];


    adminLicensesSession =
        null;


    adminLicenseTableBody.replaceChildren();


    adminLicensesListMessage.textContent =
        "";


    if (
        !sessionToken ||
        currentRole !== "administrateur"
    )
    {
        return;
    }


    adminLicensesListMessage.textContent =
        "> CHARGEMENT DES LICENCES...";


    try
    {
        const data =
            await getAdminLicenses();


        if (
            apiToken !== sessionToken ||
            currentRole !== "administrateur" ||
            requestId !== adminLicensesRequestId
        )
        {
            return;
        }


        if (!Array.isArray(data.licences))
        {
            throw new Error(
                "Réponse API invalide."
            );
        }


        adminLicenses =
            data.licences;


        adminLicensesSession =
            sessionToken;


        adminLicensesListMessage.textContent =
            "";


        filterAdminLicenses();
    }
    catch (error)
    {
        if (
            apiToken !== sessionToken ||
            currentRole !== "administrateur" ||
            requestId !== adminLicensesRequestId
        )
        {
            return;
        }


        console.error(
            error
        );


        let message =
            "IMPOSSIBLE DE CHARGER LES LICENCES";


        if (
            error.message === "SERVER_UNAVAILABLE"
        )
        {
            message =
                "SERVEUR INDISPONIBLE";
        }
        else if (
            error.message === "UNAUTHORIZED" ||
            error.message === "FORBIDDEN"
        )
        {
            message =
                "ACCES REFUSE";
        }


        adminLicensesListMessage.textContent =
            `> ERREUR : ${message}`;
    }
}


/* ==========================================================
   CHANGEMENT DU FILTRE DES LICENCES
========================================================== */

adminLicenseStatusFilter.addEventListener(
    "change",
    () =>
    {
        filterAdminLicenses();
    }
);