const fs = require('fs');
const path = require('path');
const { getEmbedding } = require('./embeddings');
const schemes = require('../data/schemes.json');

// In-memory highly optimized vector database

let schemesDB = [];
let userMemoryDB = {};

// Cosine similarity
function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

async function initQdrant() {
  console.log("Initializing ultra-fast local memory DB...");
  schemesDB = [];
  userMemoryDB = {};
  
  for (let i = 0; i < schemes.length; i++) {
    const scheme = schemes[i];
    const text = `${scheme.name}. ${scheme.description}. Eligibility: ${scheme.eligibility}. Benefits: ${scheme.benefits}`;
    const vector = await getEmbedding(text);
    schemesDB.push({ id: i + 1, vector, payload: scheme });
  }
  console.log(`Seeded ${schemesDB.length} schemes into local memory.`);
}

async function searchSchemes(query, limit = 3) {
  const queryVector = await getEmbedding(query);
  schemesDB.forEach(s => {
    s.score = cosineSimilarity(queryVector, s.vector);
  });
  
  // Sort descending by score
  schemesDB.sort((a, b) => b.score - a.score);
  return schemesDB.slice(0, limit).map(s => s.payload);
}

async function storeUserMemory(userId, interaction) {
  if (!userMemoryDB[userId]) {
    userMemoryDB[userId] = [];
  }
  const text = `User ${userId}: ${interaction.query} -> ${interaction.response}`;
  const vector = await getEmbedding(text);
  
  userMemoryDB[userId].push({
    vector,
    payload: {
      userId,
      query: interaction.query,
      response: interaction.response,
      language: interaction.language || "en",
      timestamp: new Date().toISOString()
    }
  });
}

async function getUserMemory(userId, currentQuery, limit = 3) {
  if (!userMemoryDB[userId]) return [];
  
  const queryVector = await getEmbedding(`${userId} ${currentQuery}`);
  const userLogs = userMemoryDB[userId];
  
  userLogs.forEach(log => {
    log.score = cosineSimilarity(queryVector, log.vector);
  });
  
  userLogs.sort((a, b) => b.score - a.score);
  return userLogs.slice(0, limit).map(log => log.payload);
}

module.exports = { initQdrant, searchSchemes, storeUserMemory, getUserMemory };
