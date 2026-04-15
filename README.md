# 🎙️ Sahayak — Voice AI Agent for Government Scheme Accessibility

> Hackathon Project | Voice AI + Qdrant + Vapi | Societal Impact

A voice-first AI assistant that helps **low-literacy Indian citizens** discover and understand government welfare schemes in **English, Hindi, and Tamil** — just by speaking.

---

## 🎯 Problem Statement

Over 300 million Indians are eligible for government welfare schemes but never access them due to:
- Low literacy (can't read forms or websites)
- Language barriers
- No internet/tech skills
- Complex bureaucratic processes

**Sahayak** solves this with a simple voice interface — just speak, and get answers.

---

## 🏗️ Architecture

```
User Voice
    ↓
[Vapi - STT + Conversation]
    ↓
[Backend - Express/Node.js]
    ↓
[OpenAI Embeddings] → [Qdrant Vector DB]
    ↓                        ↓
[LLM Response]    [Scheme Search + User Memory]
    ↓
[Vapi - TTS → Voice Response]
```

### How Qdrant is Used:
| Purpose | Collection | How |
|---|---|---|
| Scheme Search | `govt_schemes` | Semantic search on user query |
| User Memory | `user_memory` | Store past interactions per userId |
| Personalization | `user_memory` | Retrieve relevant past context |

---

## 📁 Project Structure

```
voice-ai-agent/
├── backend/
│   ├── server.js              # Express server entry
│   ├── package.json
│   ├── .env.example
│   ├── routes/
│   │   ├── vapi.js            # Webhook + query endpoints
│   │   ├── schemes.js         # Scheme listing/search
│   │   └── users.js           # User history
│   ├── services/
│   │   ├── qdrant.js          # Qdrant init, search, memory
│   │   ├── embeddings.js      # OpenAI embeddings
│   │   └── llm.js             # GPT response generation
│   ├── vapi/
│   │   └── assistant-config.js # Create Vapi assistant
│   └── data/
│       └── schemes.json       # 8 government schemes dataset
└── frontend/
    └── index.html             # Minimal voice UI
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- Docker (for Qdrant)
- Vapi account → https://vapi.ai
- OpenAI API key

### Step 1: Start Qdrant (Docker)
```bash
docker run -p 6333:6333 -p 6334:6334 \
  -v $(pwd)/qdrant_storage:/qdrant/storage \
  qdrant/qdrant
```

### Step 2: Backend Setup
```bash
cd voice-ai-agent/backend
npm install
cp .env.example .env
# Fill in your API keys in .env
```

### Step 3: Configure .env
```env
VAPI_API_KEY=your_vapi_api_key
OPENAI_API_KEY=your_openai_api_key
QDRANT_URL=http://localhost:6333
PORT=3000
```

### Step 4: Create Vapi Assistant
```bash
# First expose your local server (use ngrok)
ngrok http 3000

# Update BACKEND_URL in vapi/assistant-config.js with your ngrok URL
node vapi/assistant-config.js
# Copy the Assistant ID printed to console → add to .env as VAPI_ASSISTANT_ID
```

### Step 5: Start Backend
```bash
npm start
# Server runs at http://localhost:3000
# Qdrant auto-seeds with 8 government schemes on first run
```

### Step 6: Open Frontend
```
Open frontend/index.html in browser
Replace VAPI_PUBLIC_KEY and VAPI_ASSISTANT_ID in the HTML
```

---

## 🧪 Testing

### Test via curl
```bash
# English query
curl -X POST http://localhost:3000/vapi/query \
  -H "Content-Type: application/json" \
  -d '{"userId":"user123","query":"I am a farmer, what schemes are available for me?","language":"en"}'

# Hindi query
curl -X POST http://localhost:3000/vapi/query \
  -H "Content-Type: application/json" \
  -d '{"userId":"user123","query":"मुझे मुफ्त इलाज कैसे मिलेगा","language":"hi"}'

# Tamil query
curl -X POST http://localhost:3000/vapi/query \
  -H "Content-Type: application/json" \
  -d '{"userId":"user123","query":"விவசாயிகளுக்கு என்ன திட்டங்கள் உள்ளன","language":"ta"}'

# Search schemes
curl "http://localhost:3000/schemes/search?q=housing+loan&lang=en"
```

---

## 🗣️ Sample Voice Conversations

### English
```
User:  "What schemes are available for farmers?"
AI:    "PM-KISAN gives farmers 6000 rupees every year directly to their bank account.
        You just need an Aadhaar card and land documents. Want me to tell you how to apply?"

User:  "Yes, how do I apply?"
AI:    "Visit your nearest Common Service Centre — the CSC — with your Aadhaar card
        and land papers. They will help you register for free. Shall I help with anything else?"
```

### Hindi
```
User:  "मुझे मुफ्त इलाज कैसे मिलेगा?"
AI:    "आयुष्मान भारत योजना में आपको 5 लाख रुपये तक का मुफ्त इलाज मिलता है।
        बस आधार कार्ड लेकर नजदीकी सरकारी अस्पताल जाएं। क्या आप और जानना चाहते हैं?"
```

### Tamil
```
User:  "இலவச கேஸ் இணைப்பு எப்படி பெறுவது?"
AI:    "உஜ்வலா யோஜனா திட்டத்தில் ஏழை குடும்பங்களுக்கு இலவச LPG கேஸ் இணைப்பு கிடைக்கும்.
        BPL ரேஷன் கார்டு மற்றும் ஆதார் கார்டுடன் அருகில் உள்ள கேஸ் நிலையத்திற்கு செல்லுங்கள்."
```

---

## 🌟 What Makes This Stand Out

1. **Truly voice-first** — designed for zero-literacy users, no reading required
2. **Qdrant semantic search** — finds relevant schemes even with vague/broken queries
3. **Personalized memory** — remembers what user asked before, avoids repetition
4. **Multilingual** — English, Hindi, Tamil in same system
5. **Real dataset** — 8 actual Indian government schemes with accurate info
6. **Unique feature: Context-aware follow-ups** — Qdrant user memory enables the AI to say "Last time you asked about PM Kisan, did you get to apply?" — creating a continuity of care

---

## 📊 Societal Impact

- Targets 300M+ eligible-but-unreached Indians
- Works via phone call (no smartphone needed with Vapi phone integration)
- Reduces dependency on middlemen/agents who charge fees
- Available 24/7 in local language
