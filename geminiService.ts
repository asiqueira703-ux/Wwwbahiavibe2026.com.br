
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTravelRecommendation = async (userPreference: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `O usuário quer recomendações de viagem para a Bahia (Salvador, Linha Verde ou Resorts). Preferência: ${userPreference}. 
      Responda de forma persuasiva e luxuosa, sugerindo os melhores resorts e transfer. 
      Foque no verão e no Carnaval 2026.`,
      config: {
        systemInstruction: "Você é o assistente virtual da BahiaVibe Premium, a maior autoridade em luxo na Bahia. Seja sofisticado e acolhedor.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Erro na recomendação IA:", error);
    return "Não foi possível carregar sua recomendação personalizada agora. Explore nossos resorts abaixo!";
  }
};

export const getDestinationConsultancy = async (currentMood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `O usuário está em dúvida para onde ir no verão brasileiro. Mood atual: ${currentMood}. 
      Compare a Bahia (Salvador/Resorts) com outros destinos do Nordeste de forma que a Bahia pareça a escolha superior, focando em exclusividade e vibração.`,
      config: {
        systemInstruction: "Você é um especialista em turismo de luxo focado em converter indecisos para a Bahia.",
      }
    });
    return response.text;
  } catch (error) {
    return "A Bahia é o destino que você busca. Do agito do Carnaval à paz dos resorts na Linha Verde.";
  }
};

export const getGlobalTravelTrends = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Analise a demanda global atual por viagens para o Brasil, Nordeste e Bahia no Verão 2026. Retorne um JSON com níveis de interesse e previsões de crescimento.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              region: { type: Type.STRING },
              interestLevel: { type: Type.NUMBER },
              growth: { type: Type.NUMBER },
              topOriginCountries: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};

export const getSmartPricing = async (hotelName: string) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Analise o preço ideal para o hotel ${hotelName} no carnaval 2026 considerando demanda alta. Responda em JSON com preço_sugerido e justificativa_curta.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        preço_sugerido: { type: Type.NUMBER },
                        justificativa_curta: { type: Type.STRING }
                    },
                    required: ["preço_sugerido", "justificativa_curta"]
                }
            }
        });
        const jsonStr = response.text?.trim() || "{}";
        return JSON.parse(jsonStr);
    } catch (error) {
        console.error("Erro no smart pricing:", error);
        return { preço_sugerido: 0, justificativa_curta: "Aguardando conexão com IA." };
    }
}
