const express = require("express");
const router = express.Router();
const { searchSchemes } = require("../services/qdrant");
const schemes = require("../data/schemes.json");

// GET /schemes - list all schemes
router.get("/", (req, res) => {
  res.json(schemes);
});

// GET /schemes/search?q=farmer&lang=en
router.get("/search", async (req, res) => {
  try {
    const { q, lang = "en" } = req.query;
    if (!q) return res.status(400).json({ error: "q param required" });

    const results = await searchSchemes(q, 5);
    res.json({ results, language: lang });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
