const personalInfoForm = document.getElementById("personalInfoForm");

const userIdInput = document.getElementById("userId");

const personalInfoMessage =
    document.getElementById("personalInfoMessage");

const personalInfoResult =
    document.getElementById("personalInfoResult");


personalInfoForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const enteredId = userIdInput.value.trim();

    personalInfoMessage.textContent = "";
    personalInfoResult.innerHTML = "";


    /* =========================
       EMPTY INPUT CHECK
    ========================= */

    if (enteredId === "") {

        personalInfoMessage.textContent =
            "Please enter an ID number.";

        return;
    }


    /* =========================
       LOAD JSON DATA
    ========================= */

    try {

        const response =
            await fetch("data/personal-data.json");


        if (!response.ok) {

            throw new Error(
                "Unable to load personal data."
            );

        }


        const people =
            await response.json();


        /* =========================
           FIND MATCHING USER
        ========================= */

        const person = people.find(function (user) {

            return user.id === enteredId;

        });


        /* =========================
           USER NOT FOUND
        ========================= */

        if (!person) {

            personalInfoMessage.textContent =
                "No personal information was found for this ID.";

            return;
        }


        /* =========================
           DISPLAY DATA
        ========================= */

        personalInfoMessage.style.color =
            "#45c8ff";

        personalInfoMessage.textContent =
            "Information found successfully.";


        personalInfoResult.innerHTML = `

            <h2>Personal Information</h2>

            <p>
                <strong>ID:</strong> ${person.id}
            </p>

            <p>
                <strong>First Name:</strong> ${person.firstName}
            </p>

            <p>
                <strong>Last Name:</strong> ${person.lastName}
            </p>

            <p>
                <strong>Email:</strong> ${person.email}
            </p>

            <p>
                <strong>Phone:</strong> ${person.phone}
            </p>

            <p>
                <strong>Department:</strong> ${person.department}
            </p>

        `;


    } catch (error) {

        personalInfoMessage.textContent =
            "An error occurred while retrieving the data.";

        console.error(error);

    }

});