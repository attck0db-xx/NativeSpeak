import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DictionaryEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const dictionarySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    expression: {
      type: Type.STRING,
      description: "The most authentic, native English spoken expression (idiom, slang, or phrasal verb) for the input.",
    },
    partOfSpeech: {
      type: Type.STRING,
      description: "The part of speech (e.g., Noun, Verb, Idiom).",
    },
    ipaUS: {
      type: Type.STRING,
      description: "IPA pronunciation for US English.",
    },
    ipaUK: {
      type: Type.STRING,
      description: "IPA pronunciation for UK English.",
    },
    meaningEnglish: {
      type: Type.STRING,
      description: "Concise English definition tailored to spoken context.",
    },
    meaningChinese: {
      type: Type.STRING,
      description: "Concise Chinese explanation.",
    },
    contextNuance: {
      type: Type.STRING,
      description: "Explanation of when to use it (rude, formal, casual, etc.) in English.",
    },
    contextNuanceChinese: {
      type: Type.STRING,
      description: "Concise Chinese translation/explanation of the context nuance.",
    },
    examples: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          english: { type: Type.STRING, description: "Example sentence in English." },
          chinese: { type: Type.STRING, description: "Chinese translation of the example sentence." }
        },
        required: ["english", "chinese"]
      },
      description: "Two or three example sentences demonstrating usage with their Chinese translations.",
    },
  },
  required: [
    "expression",
    "partOfSpeech",
    "ipaUS",
    "ipaUK",
    "meaningEnglish",
    "meaningChinese",
    "contextNuance",
    "contextNuanceChinese",
    "examples"
  ],
};

export const fetchDictionaryEntry = async (query: string): Promise<DictionaryEntry> => {
  const modelId = "gemini-2.5-flash"; // Excellent for speed and reasoning

  const systemInstruction = `
    You are an advanced English learning assistant specializing in AUTHENTIC SPOKEN ENGLISH (地道口语). 
    Your role is to act as a "Native English Spoken Coach".
    
    When the user inputs a Chinese word, sentence, or concept:
    1. Identify the most authentic, native English spoken expression (avoiding Chinglish).
    2. Focus on idioms, phrasal verbs, or common slang if appropriate for the context.
    3. Provide accurate IPA pronunciations.
    4. Provide clear context and nuance usage advice in both English and Chinese.
    5. Provide examples with Chinese translations.
    
    If the user inputs English, treat it as a lookup for that specific expression to explain its nuance and usage authentically.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Input: "${query}"`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: dictionarySchema,
        temperature: 0.7, 
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);
    
    return {
      ...data,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};