
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeXray = async (base64Image: string): Promise<AnalysisResult> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze this medical X-ray image for any signs of bone fractures. 
    If a fracture is detected, identify the specific bone, location, and type of fracture.
    If no fracture is visible, state that clearly.
    Provide a comprehensive list of immediate precautions to take.
    Suggest specific nutritional foods rich in calcium, vitamin D, and other nutrients that aid bone recovery.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      fractureDetected: {
        type: Type.BOOLEAN,
        description: "True if a fracture is visible in the X-ray, false otherwise."
      },
      confidence: {
        type: Type.NUMBER,
        description: "Confidence level of the detection (0 to 1)."
      },
      diagnosis: {
        type: Type.STRING,
        description: "A short, professional medical summary of the finding."
      },
      details: {
        type: Type.STRING,
        description: "A detailed description of the fracture or the health of the bone seen."
      },
      precautions: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Actionable medical precautions and first-aid steps."
      },
      nutrition: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            item: { type: Type.STRING, description: "Food item name." },
            benefit: { type: Type.STRING, description: "How it helps bone healing." }
          },
          required: ["item", "benefit"]
        }
      }
    },
    required: ["fractureDetected", "confidence", "diagnosis", "details", "precautions", "nutrition"]
  };

  try {
    const result = await ai.models.generateContent({
      model: model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(',')[1] // Strip prefix if present
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const text = result.text;
    if (!text) throw new Error("No response from AI model");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
