require('dotenv').config();

const { GoogleGenAI } = require("@google/genai");

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

if (!GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set in .env");
}

const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY
});

const generateText = async (prompt) => {
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt
  });

  // response.text already contains a clean string
  return response.text;
};

module.exports = { generateText };

