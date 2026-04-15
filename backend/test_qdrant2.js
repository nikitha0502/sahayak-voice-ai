const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({
  url: "https://46fea2fd-6ba0-4c94-b9cf-a2c40ed0f466.us-east4-0.gcp.cloud.qdrant.io",
  apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIiwic3ViamVjdCI6ImFwaS1rZXk6OTJkYTEzYWMtYzM4Ni00MzMzLWJlYTQtMTgwNjkzMjQ5YmIxIn0.88U-34WNRjV-MEO4tcREssqg6_0REbh6PI0EeW3-Lf4"
});

client.getCollections().then(res => console.log("Success with just url:", res)).catch(e => console.error("Failed with just url", e));
