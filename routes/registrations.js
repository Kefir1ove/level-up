// Routes for the sign-up form: /api/registrations
// The same rules as in the browser (sign_in.js) are checked again here,
// because the browser can be bypassed (Postman, curl, edited JavaScript).
const express = require("express");
const pool = require("../db"); // db.js exports a pg Pool

const router = express.Router();

// something@something.something (has "@" and "." and no spaces)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error text, or null if the data is correct.
function validateRegistration(body) {
  const { username, email, age, about } = body;

  if (typeof username !== "string" || username.trim().length < 3) {
    return "Username must be at least 3 characters";
  }
  if (username.trim().length > 50) {
    return "Username must be at most 50 characters";
  }

  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return "Enter an email like name@mail.kz";
  }
  if (email.trim().length > 100) {
    return "Email must be at most 100 characters";
  }

  // age may arrive as a number or as a text like "18"
  const ageNumber = typeof age === "string" && age.trim() !== "" ? Number(age) : age;
  if (typeof ageNumber !== "number" || !Number.isInteger(ageNumber)) {
    return "Age must be a whole number";
  }
  if (ageNumber < 16) {
    return "You must be at least 16 years old";
  }
  if (ageNumber > 120) {
    return "Enter a real age";
  }

  // about is optional
  if (about !== undefined && about !== null) {
    if (typeof about !== "string") {
      return "About must be text";
    }
    if (about.length > 300) {
      return "About must be at most 300 characters";
    }
  }

  return null;
}

// GET /api/registrations -> 200 and an array (newest first)
router.get("/", async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, username, email, age, about, created_at
       FROM registrations
       ORDER BY created_at DESC, id DESC`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    next(error); // the common error handler in server.js answers with 500
  }
});

// POST /api/registrations -> 201 and the saved row, or 400 with a message
router.post("/", async (req, res, next) => {
  const body = req.body || {};
  const errorMessage = validateRegistration(body);

  if (errorMessage !== null) {
    return res.status(400).json({ error: errorMessage });
  }

  // Only these four fields are read. A password sent by the client is ignored
  // and never stored.
  const username = body.username.trim();
  const email = body.email.trim();
  const age = Number(body.age);
  const about =
    typeof body.about === "string" && body.about.trim() !== ""
      ? body.about.trim()
      : null;

  try {
    const result = await pool.query(
      `INSERT INTO registrations (username, email, age, about)
       VALUES ($1, $2, $3, $4)
       RETURNING id, username, email, age, about, created_at`,
      [username, email, age, about]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
