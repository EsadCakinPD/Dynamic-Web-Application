const menuToggles = document.querySelectorAll(".menu-toggle");

const menuLinks = document.querySelectorAll(
    "#mainNavigation a[data-menu]"
);


/* =========================
   SHOW / HIDE MENU ITEMS
========================= */

function updateMenu() {

    menuToggles.forEach(function(toggle) {

        const menuItem = toggle.dataset.menuItem;

        const menuLink = document.querySelector(
            '#mainNavigation a[data-menu="' + menuItem + '"]'
        );

        if (!menuLink) {
            return;
        }

        menuLink.style.display =
            toggle.checked ? "inline-block" : "none";

        localStorage.setItem(
            "menu-" + menuItem,
            toggle.checked
        );

    });

}


/* =========================
   LOAD SAVED PREFERENCES
========================= */

menuToggles.forEach(function(toggle) {

    const menuItem = toggle.dataset.menuItem;

    const savedPreference =
        localStorage.getItem("menu-" + menuItem);

    if (savedPreference !== null) {

        toggle.checked =
            savedPreference === "true";

    }

});


/* =========================
   ADD EVENT LISTENERS
========================= */

menuToggles.forEach(function(toggle) {

    toggle.addEventListener(
        "change",
        updateMenu
    );

});


/* =========================
   INITIAL UPDATE
========================= */

updateMenu();


/* =========================
   LOGOUT
========================= */

const logoutLink =
    document.getElementById("logoutLink");

if (logoutLink) {

    logoutLink.addEventListener("click", function(event) {

        event.preventDefault();

        localStorage.removeItem("loggedInUser");

        window.location.href = "login.html";

    });

}