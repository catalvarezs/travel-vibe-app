import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VibeResponse } from "../types";

// Initialize the client. API Key is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash";

// Defined schema for strictly typed JSON response
const destinationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    destinations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          city: { type: Type.STRING },
          country: { type: Type.STRING },
          coordinates: {
            type: Type.OBJECT,
            properties: {
              lat: { type: Type.NUMBER },
              lng: { type: Type.NUMBER }
            },
            required: ["lat", "lng"]
          },
          matchScore: { type: Type.INTEGER, description: "A number between 70 and 100 indicating how well it fits the vibe" },
          reasoning: { type: Type.STRING, description: "Short, punchy explanation of why this place matches the feeling." },
          vibeTags: { type: Type.ARRAY, items: { type: Type.STRING } },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          imagePrompt: { 
            type: Type.STRING, 
            description: "A highly visual, cinematic description of the city matching the vibe, in English. Used for AI image generation (e.g., 'Rainy streets of Tokyo with neon reflections, cinematic 8k')." 
          }
        },
        required: ["city", "country", "coordinates", "matchScore", "reasoning", "vibeTags", "activities", "imagePrompt"]
      }
    },
    summary: { type: Type.STRING, description: "A poetic, short summary interpretation of the user's input vibe." }
  },
  required: ["destinations", "summary"]
};

export const fetchDestinationsByVibe = async (userVibe: string): Promise<VibeResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Suggest 3 unique travel destinations based on this vibe/feeling: "${userVibe}".
      Be creative. If the vibe is abstract (e.g., 'neon rain sadness'), find places that physically feel like that.
      Respond in ENGLISH. Ensure coordinates are accurate for the city center.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: destinationSchema,
        temperature: 0.8, // Slightly creative
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No text returned from Gemini");

    return JSON.parse(jsonText) as VibeResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};