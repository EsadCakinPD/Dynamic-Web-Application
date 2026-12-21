// server.js - Task 2 web application (Esad Cakin)
// Serves the web pages, stores users in an SQLite database,
// checks that username and email are unique, and checks login details.

const express = require('express');
const sqlite3 = require('sqlite3');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Database ----------
const db = new sqlite3.Database(path.join(__dirname, 'users.db'));

db.run(`CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  username   TEXT NOT NULL UNIQUE COLLATE NOCASE,
  email      TEXT NOT NULL UNIQUE COLLATE NOCASE,
  first_name TEXT NOT NULL,
  last_name  TEXT NOT NULL,
  password   TEXT NOT NULL
)`);

// ---------- Password hashing ----------
// The password is never saved as plain text: a random salt is added and the
// result is hashed with scrypt. Only "salt:hash" is stored in the database.
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return salt + ':' + hash;
}

function checkPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  return crypto.scryptSync(password, salt, 64).toString('hex') === hash;
}

// ---------- Register ----------
app.post('/api/register', (req, res) => {
  const { username, email, firstName, lastName, password } = req.body;

  // The browser has already validated the form, but the server checks again
  // because client-side validation can be bypassed.
  if (!username || !email || !firstName || !lastName || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Email format is not valid.' });
  }

  // Unique username and unique email
  db.get('SELECT username, email FROM users WHERE username = ? OR email = ?', [username, email], (err, row) => {
    if (err) return res.status(500).json({ message: 'Database error.' });

    if (row) {
      const field = row.username.toLowerCase() === username.toLowerCase() ? 'username' : 'email';
      return res.status(409).json({ field: field, message: 'This ' + field + ' is already registered.' });
    }

    db.run(
      'INSERT INTO users (username, email, first_name, last_name, password) VALUES (?, ?, ?, ?, ?)',
      [username, email, firstName, lastName, hashPassword(password)],
      (insertErr) => {
        if (insertErr) return res.status(500).json({ message: 'Database error.' });
        res.status(201).json({ message: 'Registration successful.' });
      }
    );
  });
});

// ---------- Login ----------
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) return res.status(500).json({ message: 'Database error.' });

    if (!user || !checkPassword(password, user.password)) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }
    res.json({ username: user.username, firstName: user.first_name });
  });
});

app.listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});
