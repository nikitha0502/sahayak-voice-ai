require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const fs = require('fs');
async function test() {
  let log = "";
  const models = ["text-embedding-004", "embedding-001"];
  for (const m of models) {
    try {
      const model = genAI.getGenerativeModel({ model: m });
      const result = await model.embedContent("Hello world");
      log += `Success with ${m}: length ${result.embedding.values.length}\n`;
      break;
    } catch(e) {
      log += `Failed with ${m}: ${e.message}\n`;
    }
  }

  try {
    const chatModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const chatResult = await chatModel.generateContent("hello");
    log += `Chat response: ${chatResult.response.text()}\n`;
  } catch(e) {
    log += `Chat failed: ${e.message}\n`;
  }
  fs.writeFileSync('out.txt', log, 'utf8');
}
test();
