
import { GoogleGenAI, Type } from "@google/genai";
import { IntelligenceResponse } from "../types";

// Intelligence retrieval service for geopolitical analysis
export const getCountryBriefing = async (countryName: string): Promise<IntelligenceResponse> => {
  // Always create a new GoogleGenAI instance right before making an API call to ensure use of correct API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `Provide a high-level geopolitical and humanitarian intelligence briefing for ${countryName}. 
  Evaluate the current risk landscape based on political stability, conflict potential, and economic outlook. 
  
  IMPORTANT: Cross-reference data from:
  1. NGOs: Médecins Sans Frontières (MSF), Open Arms, Amnesty International, UNICEF, and Greenpeace.
  2. Official Crisis Units: Unità di Crisi della Farnesina (Italy) and Ministerio de Asuntos Exteriores (Spain/MAEC).
  3. Global News Agencies: Reuters, AP, and local sector reports.

  Identify specific humanitarian alerts, 'Stormy' situations, maritime rescue activities (Open Arms), medical emergencies (MSF), or critical diplomatic warnings from government units.
  
  Format the response to feel like a high-level strategic intelligence report.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "A one-sentence executive summary of the situation." },
          politicalStability: { type: Type.STRING, description: "Analysis of the current political climate." },
          conflictPotential: { type: Type.STRING, description: "Assessment of internal or external conflict risks." },
          economicRisk: { type: Type.STRING, description: "Key economic indicators affecting stability." },
          ngoWatch: { type: Type.STRING, description: "Detailed briefing on alerts from NGOs (MSF, Open Arms, etc.) and Official Government Crisis Units." },
          keyThreats: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "A list of 3-5 specific threats identified, including humanitarian, medical, and governmental alerts." 
          },
        },
        required: ["summary", "politicalStability", "conflictPotential", "economicRisk", "ngoWatch", "keyThreats"]
      },
      systemInstruction: "You are a senior analyst for a global multi-agency intelligence task force. Your briefings integrate government diplomatic alerts (Farnesina/MAEC) with front-line NGO data (MSF/Open Arms) and news agency feeds."
    }
  });

  try {
    // Correctly accessing the text property from the GenerateContentResponse object
    const text = response.text || "{}";
    return JSON.parse(text.trim()) as IntelligenceResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Intelligence parsing failed");
  }
};

// Global monitoring feed generation service
export const getGlobalLiveFeed = async (): Promise<string[]> => {
  // Always create a new GoogleGenAI instance right before making an API call
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = "Generate 15-20 lines of realistic, current geopolitical and humanitarian status updates. Include mentions of MSF medical missions, Open Arms rescue operations, Farnesina travel advisories, and Reuters breaking news. Format each line like a technical log entry (e.g., '[SIGINT] Sector 7: Farnesina issues Level 4 warning').";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are an automated intelligence feed generator. Provide realistic, serious, and diverse global monitoring logs."
      }
    });
    
    // Correctly accessing the text property
    return (response.text || "").split('\n').filter(line => line.trim().length > 0);
  } catch (e) {
    return [
      "[INFO] Satellite Uplink: Active",
      "[FARN_ADVISORY] Travel restrictions updated for Sector 4",
      "[MSF_ALRT] Medical teams deployed to border region",
      "[O_ARMS] Rescue vessel 'Open Arms' detecting maritime distress signal",
      "[NEWS] Reuters: Sudden shift in regional trade negotiations"
    ];
  }
};
