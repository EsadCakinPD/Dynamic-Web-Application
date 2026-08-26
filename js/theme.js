const themeButtons = document.querySelectorAll(".theme-btn");

themeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedTheme = button.dataset.theme;

        document.body.classList.remove(
            "theme-blue",
            "theme-red",
            "theme-green",
            "theme-purple"
        );

        document.body.classList.add(
            "theme-" + selectedTheme
        );

        localStorage.setItem(
            "selectedTheme",
            selectedTheme
        );

    });

});


/* Load saved theme */

const savedTheme =
    localStorage.getItem("selectedTheme");

if (savedTheme) {

    document.body.classList.add(
        "theme-" + savedTheme
    );

}