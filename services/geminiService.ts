import { GoogleGenAI } from "@google/genai";
import { StudentMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateSmartReply = async (message: StudentMessage): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing for Gemini Service");
    return "AI service is unavailable (Missing API Key).";
  }

  try {
    const prompt = `
      You are a kind, professional, and encouraging teacher assistant.
      Draft a short reply (max 2 sentences) to a student named ${message.studentName} who sent the following message:
      "${message.content}"
      
      Context:
      - Subject: ${message.subject}
      - Need Type: ${message.needType}
      - Urgency: ${message.urgency || "Not specified"}
      - Best time to reply: ${message.bestTime || "Not specified"}
      
      The reply should acknowledge their specific need and confirm the teacher has seen it. 
      If the urgency is High or Urgent, assure them you will look at it as soon as possible.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate a reply.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service.";
  }
};

export const analyzeUrgency = async (messageContent: string): Promise<string> => {
  if (!apiKey) return "Unknown";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following student message for urgency (Low, Medium, High). Just return the word. Message: "${messageContent}"`,
    });
    return response.text?.trim() || "Medium";
  } catch (error) {
    return "Unknown";
  }
};