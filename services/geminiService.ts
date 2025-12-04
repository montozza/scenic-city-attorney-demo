import { GoogleGenAI, Chat } from "@google/genai";
import { AGENTS } from '../constants';
import { AgentRole } from '../types';

// We manage a singleton instance or simple creation pattern
let aiInstance: GoogleGenAI | null = null;

const getAIInstance = (): GoogleGenAI => {
  if (!aiInstance) {
    if (!process.env.API_KEY) {
      console.error("API_KEY is missing from environment variables.");
    }
    aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiInstance;
};

export const createChatSession = (role: AgentRole): Chat => {
  const ai = getAIInstance();
  const agentConfig = AGENTS[role];
  
  // Using gemini-2.5-flash for speed and conversational ability
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: agentConfig.systemInstruction,
      temperature: 0.7, // Balance between professional consistency and conversational fluidity
    },
  });

  return chat;
};

export const streamResponse = async (chat: Chat, userMessage: string, onChunk: (text: string) => void): Promise<string> => {
  try {
    const result = await chat.sendMessageStream({ message: userMessage });
    
    let fullText = "";
    
    for await (const chunk of result) {
        // According to SDK guidance, chunk is the response object directly in iteration
        const text = chunk.text; 
        if (text) {
            fullText += text;
            onChunk(fullText);
        }
    }
    
    return fullText;
  } catch (error) {
    console.error("Gemini Streaming Error:", error);
    throw error;
  }
};