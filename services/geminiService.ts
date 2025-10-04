
import { GoogleGenAI, Type } from "@google/genai";
import type { DateIdea } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const dateIdeaSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: {
          type: Type.STRING,
          description: "A short, catchy title for the date idea."
        },
        description: {
          type: Type.STRING,
          description: "A brief, romantic description of the date activity."
        },
        category: {
          type: Type.STRING,
          description: "A category for the date, e.g., 'Adventurous', 'Relaxing', 'Creative', 'Foodie', 'At Home'."
        },
        cost: {
          type: Type.STRING,
          description: "An estimated cost level: 'Free', '$', '$$', '$$$', or '$$$$'."
        },
      },
      required: ["title", "description", "category", "cost"],
    },
};

export const generateDateIdeas = async (userInput: string): Promise<DateIdea[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate 6 creative and romantic date ideas based on this user preference: "${userInput}". Ensure the ideas are diverse and interesting.`,
            config: {
                systemInstruction: "You are a creative and romantic assistant for couples. Your goal is to provide unique, fun, and thoughtful date ideas. Do not repeat ideas. Always adhere to the requested JSON schema.",
                responseMimeType: "application/json",
                responseSchema: dateIdeaSchema,
                temperature: 0.8,
                topP: 0.9,
            },
        });
        
        const jsonText = response.text.trim();
        const ideas: DateIdea[] = JSON.parse(jsonText);
        return ideas;

    } catch (error) {
        console.error("Error generating date ideas:", error);
        if (error instanceof Error && error.message.includes('API key not valid')) {
            throw new Error('The API key is invalid. Please check your configuration.');
        }
        throw new Error("Failed to generate date ideas from the AI. The model might be busy, please try again.");
    }
};
