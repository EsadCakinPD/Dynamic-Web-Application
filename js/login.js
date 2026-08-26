const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");


/* =========================
   LOGIN
========================= */

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    loginMessage.textContent = "";
    loginMessage.style.color = "#ff6b6b";


    /* =========================
       EMPTY FIELD CHECK
    ========================= */

    if (username === "" || password === "") {
        loginMessage.textContent =
            "Please enter your username and password.";
        return;
    }


    /* =========================
       GET REGISTERED USERS
    ========================= */

    const users =
        JSON.parse(localStorage.getItem("users")) || [];


    /* =========================
       FIND USER
    ========================= */

    const user = users.find(function (account) {
        return (
            account.username.toLowerCase() ===
            username.toLowerCase() &&
            account.password === password
        );

    });


    /* =========================
       LOGIN SUCCESS
    ========================= */

    if (user) {
        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        loginMessage.style.color = "#45c8ff";
        loginMessage.textContent =
            "Login successful! Redirecting...";

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);

        return;
    }


    /* =========================
       LOGIN FAILED
    ========================= */

    loginMessage.textContent =
        "Invalid username or password.";

});