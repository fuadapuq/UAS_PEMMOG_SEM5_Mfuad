import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WasteAnalysisResult, WasteType } from "../types";

// Initialize Gemini Client
// Note: In a real Expo app, use expo-constants or react-native-dotenv for API keys
const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY|| '' });

// Schema for structured waste analysis
const wasteAnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    identifiedObject: {
      type: Type.STRING,
      description: "Nama benda sampah utama yang teridentifikasi dalam gambar.",
    },
    category: {
      type: Type.STRING,
      enum: [WasteType.ORGANIC, WasteType.ANORGANIC, WasteType.B3, WasteType.RESIDUE, WasteType.UNKNOWN],
      description: "Kategori klasifikasi sampah tersebut.",
    },
    confidence: {
      type: Type.NUMBER,
      description: "Skor keyakinan antara 0 sampai 100.",
    },
    handlingTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Daftar langkah spesifik dan praktis untuk membuang atau mendaur ulang benda ini dengan benar di konteks Indonesia (misal: Bank Sampah, komposting).",
    },
    recyclingPotential: {
      type: Type.STRING,
      enum: ["HIGH", "MEDIUM", "LOW"],
      description: "Penilaian seberapa besar potensi benda ini untuk didaur ulang.",
    },
    pointsAwarded: {
      type: Type.NUMBER,
      description: "Poin gamifikasi yang diberikan untuk memilah benda ini (10-50).",
    }
  },
  required: ["identifiedObject", "category", "handlingTips", "recyclingPotential", "pointsAwarded"],
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const identifyWaste = async (base64Image: string, retries = 2): Promise<WasteAnalysisResult> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // In React Native/Expo ImagePicker, base64 usually comes clean, but we ensure cleanliness
    // If it starts with data:image, strip it.
    const cleanBase64 = base64Image.replace(/^data:image\/[a-z]+;base64,/, "");

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          {
            text: "Analyze this image of waste. Identify the object, categorize it (Organic, Anorganic, B3, Residue), and provide specific disposal instructions for an Indonesian context (e.g., Bank Sampah). Return JSON."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: wasteAnalysisSchema,
        temperature: 0.4,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No data returned from AI");

    return JSON.parse(jsonText) as WasteAnalysisResult;

  } catch (error: any) {
    if (error.status === 503 && retries > 0) {
      await delay(2000); // Wait 2 seconds
      return identifyWaste(base64Image, retries - 1);
    }

    console.error("Error identifying waste:", error);
    // Fallback error result
    return {
      identifiedObject: "Unknown Object",
      category: WasteType.UNKNOWN,
      confidence: 0,
      handlingTips: ["Could not identify image. Please try again with better lighting."],
      recyclingPotential: "LOW",
      pointsAwarded: 0
    };
  }
};

export const getChatResponse = async (history: { role: string, parts: { text: string }[] }[], newMessage: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history,
      config: {
        systemInstruction: "You are E-Pil, a helpful and friendly waste management assistant for Indonesia. You educate users about recycling, composting, and government waste regulations. Keep answers concise and encouraging.",
      }
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "Maaf, saya sedang mengalami gangguan koneksi. Silakan coba lagi nanti.";
  }
};