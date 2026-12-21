// theme.js - changes the colour scheme (AC 2.6)
// The colours are defined in style.css; this file only changes the class on <body>
// and saves the choice so it stays the same on every page.

const themeButtons = document.querySelectorAll('.theme-btn');

function applyTheme(theme) {
  document.body.classList.remove('theme-blue', 'theme-green', 'theme-dark');
  document.body.classList.add('theme-' + theme);
}

themeButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const theme = button.dataset.theme;
    applyTheme(theme);
    localStorage.setItem('theme', theme);
  });
});

applyTheme(localStorage.getItem('theme') || 'blue');
