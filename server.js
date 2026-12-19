const pool = require("../db");
const express = require("express");

const newsRouter = require("./routes/news");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/registrations", require("./routes/registrations"));
// ... роутер новостей ...
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.use(express.static("public"));

// API routes
app.use("/api/news", newsRouter);




// any other /api address → JSON 404 instead of an HTML error page
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler: the visitor gets a short JSON message,
// the details go to the terminal
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});