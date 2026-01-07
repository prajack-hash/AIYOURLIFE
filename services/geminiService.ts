import { GoogleGenAI } from "@google/genai";
import { DEEP_READ_SYSTEM_PROMPT } from '../constants';

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AnalysisResponse {
  markdown: string;
}

export const generateBookAnalysis = async (bookTitle: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using the high-reasoning model for complex analysis
      contents: `Analyze the following book title strictly adhering to the system instructions: "${bookTitle}"`,
      config: {
        systemInstruction: DEEP_READ_SYSTEM_PROMPT,
        temperature: 0.6, // Balanced for creativity and structure
        // Increased token limit significantly to allow for 3000+ words summary + thinking + other sections.
        // 32k tokens is generally sufficient for ~24k words.
        maxOutputTokens: 32768, 
        thinkingConfig: { thinkingBudget: 4096 }, // Allocate budget for deep reasoning
      },
    });

    if (response.text) {
      return response.text;
    } else {
      throw new Error("No analysis generated. Please try again.");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
