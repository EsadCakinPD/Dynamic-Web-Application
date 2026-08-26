const registerForm = document.getElementById("registerForm");

const usernameInput = document.getElementById("registerUsername");
const emailInput = document.getElementById("registerEmail");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const passwordInput = document.getElementById("registerPassword");

const registerMessage = document.getElementById("registerMessage");


registerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const password = passwordInput.value;


    registerMessage.textContent = "";
    registerMessage.style.color = "#ff6b6b";


    /* Required fields */

    if (
        username === "" ||
        email === "" ||
        firstName === "" ||
        lastName === "" ||
        password === ""
    ) {

        registerMessage.textContent =
            "Please complete all required fields.";

        return;
    }


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        registerMessage.textContent =
            "Please enter a valid email address.";

        return;
    }


    /* Password validation */

    if (password.length < 6) {

        registerMessage.textContent =
            "Password must contain at least 6 characters.";

        return;
    }


    try {

        const response = await fetch("/api/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                username: username,
                email: email,
                firstName: firstName,
                lastName: lastName,
                password: password

            })

        });


        const result = await response.json();


        /* Registration failed */

        if (!response.ok) {

            registerMessage.textContent =
                result.message;

            return;
        }


        /* Registration successful */

        registerMessage.style.color = "#45c8ff";

        registerMessage.textContent =
            "Registration successful! You can now log in.";

        registerForm.reset();


    } catch (error) {

        registerMessage.textContent =
            "Unable to connect to the server.";

        console.error(error);

    }

});