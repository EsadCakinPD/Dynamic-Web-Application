// menu.js - dynamic navigation menu and login check (AC 2.5)

// Pages after login can only be opened by a logged-in user
const currentUser = JSON.parse(sessionStorage.getItem('user'));
if (!currentUser) {
  window.location.href = 'index.html';
}

// Hide the menu items the user switched off in Settings
function updateMenu() {
  const hiddenItems = JSON.parse(localStorage.getItem('hiddenMenuItems')) || [];
  document.querySelectorAll('#menu li').forEach(function (item) {
    item.hidden = hiddenItems.includes(item.dataset.item);
  });
}
updateMenu();

// Highlight the page that is open
document.querySelectorAll('#menu a').forEach(function (link) {
  if (window.location.pathname.endsWith(link.getAttribute('href'))) {
    link.classList.add('active');
  }
});

// Show the user's first name on the home page
const welcomeName = document.getElementById('welcomeName');
if (welcomeName && currentUser) {
  welcomeName.textContent = currentUser.firstName;
}

document.getElementById('logoutBtn').addEventListener('click', function () {
  sessionStorage.removeItem('user');
  window.location.href = 'index.html';
});
