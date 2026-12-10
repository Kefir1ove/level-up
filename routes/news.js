/ Routes for the news cards: GET, POST and DELETE /api/news
const express = require("express");
const pool = require("../db");

const router = express.Router();


const COLUMNS = `id, title, category,
  to_char(published_at, 'YYYY-MM-DD') AS date,
  text, image, alt`;

// Проверка корректности данных новости
function validateNews(body) {
  const { title, category, date, text, image, alt } = body || {};

  if (typeof title !== "string" || title.trim() === "") {
    return "Title is required";
  }
  if (title.trim().length > 150) {
    return "Title must be at most 150 characters";
  }
  if (typeof category !== "string" || category.trim() === "") {
    return "Category is required";
  }
  if (category.trim().length > 50) {
    return "Category must be at most 50 characters";
  }
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      new Date(date + "T00:00:00Z").toISOString().slice(0, 10) !== date) {
    return "Date is required in the format YYYY-MM-DD";
  }
  if (typeof text !== "string" || text.trim() === "") {
    return "Text is required";
  }
  if (text.trim().length > 1000) {
    return "Text must be at most 1000 characters";
  }
  if (typeof image !== "string" || image.trim() === "") {
    return "Image is required";
  }
  if (image.trim().length > 200) {
    return "Image path must be at most 200 characters";
  }
  if (alt !== undefined && (typeof alt !== "string" || alt.length > 200)) {
    return "Alt text must be a string of at most 200 characters";
  }
  return null;
}

// GET /api/news -> 200 + array
router.get("/", async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT ${COLUMNS} FROM news ORDER BY published_at DESC, id DESC'
    );
    res.status(200).json(result.rows);
  } catch (err) {
    next(err);
  }
});

// POST /api/news -> 201 + new card, or 400 + { error }
router.post("/", async (req, res, next) => {
  const message = validateNews(req.body);
  if (message) {
    return res.status(400).json({ error: message });
  }

  const { title, category, date, text, image } = req.body;
  // If alt is not given, use the title as the alt text
  const alt = req.body.alt && req.body.alt.trim() !== "" ? req.body.alt.trim() : title.trim();

  try {
    const result = await pool.query(
      `INSERT INTO news (title, category, published_at, text, image, alt)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING ${COLUMNS}`,
      [title.trim(), category.trim(), date, text.trim(), image.trim(), alt]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/news/:id -> 204, or 404 + { error }
router.delete("/:id", async (req, res, next) => {
  const id = Number(req.params.id);
  // ids are INTEGER in the database: anything else cannot exist
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(404).json({ error: "News not found" });
  }

  try {
    const result = await pool.query("DELETE FROM news WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "News not found" });
    }
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;