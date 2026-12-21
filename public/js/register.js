// register.js - validates the registration form (AC 2.2, 2.3)

const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

// Shows an error under one field and marks the field red
function showError(fieldId, text) {
  document.getElementById(fieldId + 'Error').textContent = text;
  document.getElementById(fieldId).classList.toggle('invalid', text !== '');
}

// Checks one field and returns true if it is valid
function validateField(fieldId) {
  const value = document.getElementById(fieldId).value.trim();

  if (value === '') {
    showError(fieldId, 'This field is required.');
    return false;
  }
  if (fieldId === 'username' && !/^[A-Za-z0-9_]{3,20}$/.test(value)) {
    showError(fieldId, 'Use 3-20 letters, numbers or _.');
    return false;
  }
  if (fieldId === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    showError(fieldId, 'Please enter a valid email, e.g. name@example.com.');
    return false;
  }
  if (fieldId === 'password' && value.length < 8) {
    showError(fieldId, 'Password must be at least 8 characters.');
    return false;
  }
  showError(fieldId, '');
  return true;
}

const fields = ['firstName', 'lastName', 'username', 'email', 'password'];

// Check each field when the user leaves it
fields.forEach(function (fieldId) {
  document.getElementById(fieldId).addEventListener('blur', function () {
    validateField(fieldId);
  });
});

registerForm.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  // Validate every field (map runs all checks so all errors are shown)
  const allValid = fields.map(validateField).every(Boolean);
  if (!allValid) {
    message.textContent = 'Please correct the errors above.';
    return;
  }

  const user = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    username: document.getElementById('username').value.trim(),
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value
  };

  // Send the data to the server, which checks that username and email are unique
  fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  })
    .then(function (response) {
      return response.json().then(function (data) {
        if (response.ok) {
          alert('Registration successful. You can now log in.');
          window.location.href = 'index.html';
        } else {
          if (data.field) showError(data.field, data.message);
          message.textContent = data.message;
        }
      });
    })
    .catch(function () {
      message.textContent = 'Server is not running. Start it with "npm start".';
    });
});
