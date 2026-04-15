const express = require("express");
const router = express.Router();
const { searchSchemes, storeUserMemory, getUserMemory } = require("../services/qdrant");
const { generateResponse } = require("../services/llm");

/**
 * POST /vapi/webhook
 * Vapi calls this endpoint during conversation with tool-call or message events.
 * This is the core voice pipeline: voice → text → embed → Qdrant → LLM → voice
 */
router.post("/webhook", async (req, res) => {
  try {
    const body = req.body;
    const messageType = body?.message?.type;

    // Handle tool calls from Vapi assistant
    if (messageType === "tool-calls") {
      const toolCall = body.message.toolCalls[0];
      const { userId, query, language } = toolCall.function.arguments;

      const result = await handleQuery(userId || "anonymous", query, language || "en");

      return res.json({
        results: [
          {
            toolCallId: toolCall.id,
            result: result.response,
          },
        ],
      });
    }

    // Handle end-of-call summary storage
    if (messageType === "end-of-call-report") {
      console.log("Call ended:", body.message.summary);
      return res.json({ status: "ok" });
    }

    res.json({ status: "received" });
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /vapi/query
 * Direct REST endpoint for testing without Vapi (also used by frontend)
 */
router.post("/query", async (req, res) => {
  try {
    const { userId = "test-user", query, language = "en" } = req.body;

    if (!query) return res.status(400).json({ error: "query is required" });

    const result = await handleQuery(userId, query, language);
    res.json(result);
  } catch (err) {
    console.error("Query error:", err.stack);
    res.status(500).json({ error: err.message });
  }
});

// Core pipeline function
async function handleQuery(userId, query, language) {
  // 1. Search Qdrant for relevant schemes
  const schemes = await searchSchemes(query, 3);

  // 2. Get user's past interactions for personalization
  const memory = await getUserMemory(userId, query, 3);

  // 3. Generate LLM response with context
  const response = await generateResponse(query, schemes, memory, language);

  // 4. Store this interaction in Qdrant for future personalization
  await storeUserMemory(userId, { query, response, language });

  return {
    response,
    schemes_found: schemes.map((s) => s.name),
    language,
  };
}

module.exports = router;
