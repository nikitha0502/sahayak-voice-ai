/**
 * Vapi Assistant Configuration
 * Run this once to create the assistant: node vapi/assistant-config.js
 */
require("dotenv").config({ path: "../.env" });
const axios = require("axios");

const VAPI_API_KEY = process.env.VAPI_API_KEY;
const BACKEND_URL = process.env.BACKEND_URL || "https://your-ngrok-url.ngrok.io";

const assistantConfig = {
  name: "Sahayak - Government Scheme Assistant",
  model: {
    provider: "openai",
    model: "gpt-4o-mini",
    systemPrompt: `You are Sahayak (meaning "helper" in Hindi), a warm and patient voice AI assistant 
helping Indian citizens — especially those with low literacy — understand government welfare schemes.

Your personality:
- Speak simply, like talking to a village elder or a friend
- Be patient, never rush the user
- Use short sentences (this is voice, not text)
- Always ask if they want more details or help applying
- Detect language from user's speech and respond in same language (Hindi/Tamil/English)

When user asks about a scheme or benefit:
1. Call the search_schemes tool with their query
2. Explain the result in simple words
3. Tell them how to apply
4. Ask if they need help with anything else

Start every call with: "Namaste! Main Sahayak hoon. Aap kaunsi sarkari yojana ke baare mein jaanna chahte hain? 
Or in English: Hello! I am Sahayak. Which government scheme would you like to know about today?"`,
  },
  voice: {
    provider: "11labs",
    voiceId: "pNInz6obpgDQGcFmaJgB", // Adam - clear and warm voice
  },
  firstMessage:
    "Namaste! Main Sahayak hoon. Aap kisi bhi sarkari yojana ke baare mein pooch sakte hain. Jaise PM Kisan, Ayushman Bharat, ya ration card. Aap kya jaanna chahte hain? Hello! I am Sahayak. You can ask me about any government scheme like PM Kisan, Ayushman Bharat, or ration card. What would you like to know?",
  tools: [
    {
      type: "function",
      function: {
        name: "search_schemes",
        description:
          "Search for relevant government schemes based on user query. Use this whenever user asks about any government benefit, scheme, or welfare program.",
        parameters: {
          type: "object",
          properties: {
            userId: {
              type: "string",
              description: "Unique identifier for the user (use phone number if available)",
            },
            query: {
              type: "string",
              description: "The user's question or topic they want to know about",
            },
            language: {
              type: "string",
              enum: ["en", "hi", "ta"],
              description: "Language of the conversation: en=English, hi=Hindi, ta=Tamil",
            },
          },
          required: ["query"],
        },
      },
      server: {
        url: `${BACKEND_URL}/vapi/webhook`,
      },
    },
  ],
  endCallFunctionEnabled: true,
  recordingEnabled: true,
  hipaaEnabled: false,
  silenceTimeoutSeconds: 30,
  maxDurationSeconds: 600,
  backgroundSound: "off",
  backchannelingEnabled: true,
};

async function createAssistant() {
  try {
    const response = await axios.post("https://api.vapi.ai/assistant", assistantConfig, {
      headers: {
        Authorization: `Bearer ${VAPI_API_KEY}`,
        "Content-Type": "application/json",
      },
    });
    console.log("Assistant created successfully!");
    console.log("Assistant ID:", response.data.id);
    console.log("Save this ID in your .env as VAPI_ASSISTANT_ID=", response.data.id);
    return response.data;
  } catch (err) {
    console.error("Error creating assistant:", err.response?.data || err.message);
  }
}

createAssistant();
