const express = require("express");
const path = require("path");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORT = 3000;


/* =========================
   DATABASE
========================= */

const db = new DatabaseSync("database.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        firstName TEXT NOT NULL,
        lastName TEXT NOT NULL,
        password TEXT NOT NULL
    )
`);


/* =========================
   PASSWORD HASHING
========================= */

function hashPassword(password) {

    const salt = crypto.randomBytes(16).toString("hex");

    const hash = crypto.scryptSync(
        password,
        salt,
        64
    ).toString("hex");

    return `${salt}:${hash}`;
}


function verifyPassword(password, storedPassword) {

    const [salt, storedHash] =
        storedPassword.split(":");

    const hash = crypto.scryptSync(
        password,
        salt,
        64
    ).toString("hex");

    return crypto.timingSafeEqual(
        Buffer.from(hash, "hex"),
        Buffer.from(storedHash, "hex")
    );
}


/* =========================
   MIDDLEWARE
========================= */

app.use(express.json());

app.use(express.static(path.join(__dirname)));


/* =========================
   TEST ROUTE
========================= */

app.get("/api/test", (req, res) => {
    res.json({
        message: "Server and database are working."
    });
});


/* =========================
   REGISTER USER
========================= */

app.post("/api/register", (req, res) => {

    const {
        username,
        email,
        firstName,
        lastName,
        password
    } = req.body;


    /* Required fields */

    if (
        !username ||
        !email ||
        !firstName ||
        !lastName ||
        !password
    ) {

        return res.status(400).json({
            message: "All fields are required."
        });

    }


    /* Check existing username or email */

    const existingUser = db.prepare(`
        SELECT id
        FROM users
        WHERE username = ? OR email = ?
    `).get(username, email);


    if (existingUser) {

        return res.status(409).json({
            message: "Username or email already exists."
        });

    }


    /* Insert new user */

    db.prepare(`
        INSERT INTO users
        (username, email, firstName, lastName, password)
        VALUES (?, ?, ?, ?, ?)
    `).run(
        username,
        email,
        firstName,
        lastName,
        password
    );


    res.status(201).json({
        message: "Registration successful."
    });

});


/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});