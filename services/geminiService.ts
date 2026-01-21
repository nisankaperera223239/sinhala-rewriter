import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function rewriteToEnglish(sinhalaText: string): Promise<string> {
  const model = 'gemini-3-flash-preview';

  const prompt = `
    You are an expert linguist specializing in Sinhala and English. 
    Your task is to rewrite the following Sinhala text into natural, fluent, and emotionally resonant English. 
    Do not provide a literal, word-for-word translation. 
    Instead, capture the core meaning, intent, and subtle emotions of the original text and express it as a native English speaker would.
    The output should be only the rewritten English text, with no extra explanations or introductory phrases.

    Sinhala text:
    ---
    ${sinhalaText}
    ---

    Rewritten English:
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt
    });
    
    if (response && response.text) {
        return response.text.trim();
    } else {
        throw new Error("Received an empty response from the API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}
