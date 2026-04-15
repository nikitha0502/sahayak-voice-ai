require('dotenv').config();
const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
  checkCompatibility: false
});

async function q() {
  try {
    const cols = await client.getCollections();
    console.log(JSON.stringify(cols, null, 2));

    const schemesInfo = await client.getCollection("govt_schemes").catch(()=>"No govt_schemes");
    console.log("govt_schemes:", schemesInfo);
    const userInfo = await client.getCollection("user_memory").catch(()=>"No user_memory");
    console.log("user_memory:", userInfo);
  } catch (e) {
    console.error(e);
  }
}
q();
