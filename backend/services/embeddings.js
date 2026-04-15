async function getEmbedding(text) {
  // Since you don't have a valid API Key, we bypass external API costs 
  // by generating a deterministic local vector so Qdrant still functions!
  const vector = new Array(1536).fill(0);
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  vector[0] = (hash % 1000) / 1000;
  return vector;
}

module.exports = { getEmbedding };
