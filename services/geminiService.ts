
import { GoogleGenAI } from "@google/genai";
import { DailyLog } from "../types";

export const getProductivityInsight = async (logs: DailyLog[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const historyString = logs.map(log => {
    const completed = log.tasks.filter(t => t.isCompleted).length;
    const total = log.tasks.length;
    const status = log.isDayClosed ? (log.failed ? 'Protocol Breached' : 'Protocol Success') : 'Ongoing';
    return `Date: ${log.date}, Tasks: ${completed}/${total}, Adherence: ${status}`;
  }).join('\n');

  const prompt = `
    Analyze the following productivity logs and provide a short, punchy, motivational insight (max 2 sentences) for the user to improve their routine.
    
    Logs:
    ${historyString}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Keep pushing! Every step forward is progress.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Focus on the next task. Consistency is key.";
  }
};

export const getDailyMotivation = async (logs: DailyLog[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const history = logs.slice(-3).map(log => {
    const rate = Math.round((log.tasks.filter(t => t.isCompleted).length / log.tasks.length) * 100);
    return `${log.date}: ${rate}% completion, ${log.failed ? 'Failed' : 'Success/Ongoing'}`;
  }).join('; ');

  const prompt = `
    You are a stoic academic supervisor. Based on the last 3 days of performance: ${history}. 
    Provide ONE short (max 12 words) high-impact motivational command or academic tip. 
    Be direct, cold, and structured. No hashtags or emojis.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text?.replace(/"/g, '') || "STRUCTURE IS FREEDOM. EXECUTE THE PROTOCOL.";
  } catch (error) {
    return "DISCIPLINE OVER EMOTION. FINISH THE LIST.";
  }
};
