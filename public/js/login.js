// login.js - processes the login form on the client side (AC 2.4)

const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  // Check the input in the browser before sending it
  if (username === '' || password === '') {
    message.textContent = 'Please enter your username and password.';
    return;
  }

  // The server compares the details with the database
  fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: username, password: password })
  })
    .then(function (response) {
      return response.json().then(function (data) {
        if (response.ok) {
          // Remember the logged-in user for this browser tab
          sessionStorage.setItem('user', JSON.stringify(data));
          window.location.href = 'home.html';
        } else {
          message.textContent = data.message;
        }
      });
    })
    .catch(function () {
      message.textContent = 'Server is not running. Start it with "npm start".';
    });
});
