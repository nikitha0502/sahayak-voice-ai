const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({
  url: "https://46fea2fd-6ba0-4c94-b9cf-a2c40ed0f466.us-east4-0.gcp.cloud.qdrant.io",
  apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIiwic3ViamVjdCI6ImFwaS1rZXk6OTJkYTEzYWMtYzM4Ni00MzMzLWJlYTQtMTgwNjkzMjQ5YmIxIn0.88U-34WNRjV-MEO4tcREssqg6_0REbh6PI0EeW3-Lf4",
  port: 6333
});

client.getCollections().then(console.log).catch(e => console.error("6333 failed", e.message));

const client2 = new QdrantClient({
  url: "https://46fea2fd-6ba0-4c94-b9cf-a2c40ed0f466.us-east4-0.gcp.cloud.qdrant.io",
  apiKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIiwic3ViamVjdCI6ImFwaS1rZXk6OTJkYTEzYWMtYzM4Ni00MzMzLWJlYTQtMTgwNjkzMjQ5YmIxIn0.88U-34WNRjV-MEO4tcREssqg6_0REbh6PI0EeW3-Lf4",
  port: 443
});

client2.getCollections().then(console.log).catch(e => console.error("443 failed", e.message));
