require('dotenv').config();
const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
  checkCompatibility: false
});

async function clear() {
  try {
    await client.deleteCollection("govt_schemes");
    console.log("Deleted govt_schemes");
  } catch (e) {
    console.log("govt_schemes not found or already deleted");
  }
  
  try {
    await client.deleteCollection("user_memory");
    console.log("Deleted user_memory");
  } catch (e) {
    console.log("user_memory not found or already deleted");
  }
}

clear();
