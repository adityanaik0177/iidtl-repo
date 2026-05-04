require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

async function testModels() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const modelsToTest = [
    'gemini-2.0-flash-lite',
    'gemini-2.0-flash-exp',
    'gemini-2.0-flash-lite-preview-02-05',
    'gemini-1.5-flash-latest'
  ];

  for (const modelName of modelsToTest) {
    try {
      console.log(`Testing ${modelName}...`);
      const response = await ai.models.generateContent({
        model: modelName,
        contents: 'reply with just "ok"'
      });
      console.log(`SUCCESS with ${modelName}:`, response.text);
      return; // Exit after first success
    } catch (err) {
      console.log(`FAILED ${modelName}:`, err.message || err);
    }
  }
}

testModels();
