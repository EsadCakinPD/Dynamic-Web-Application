const profileContent =
    document.getElementById("profileContent");

const loggedInUser =
    JSON.parse(localStorage.getItem("loggedInUser"));


/* =========================
   CHECK LOGIN
========================= */

if (!loggedInUser) {

    window.location.href = "login.html";

} else {

    profileContent.innerHTML = `

        <h2>
            ${loggedInUser.firstName}
            ${loggedInUser.lastName}
        </h2>

        <p>
            <strong>Username:</strong>
            ${loggedInUser.username}
        </p>

        <p>
            <strong>Email:</strong>
            ${loggedInUser.email}
        </p>

    `;

}