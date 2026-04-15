const express = require("express");
const router = express.Router();
const { getUserMemory } = require("../services/qdrant");

// GET /users/:userId/history
router.get("/:userId/history", async (req, res) => {
  try {
    const { userId } = req.params;
    const memory = await getUserMemory(userId, "recent interactions", 10);
    res.json({ userId, history: memory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
