import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


export const suggestReply = async (emailBody: string, trainingData: string) => {
const prompt = `Training: ${trainingData}\nEmail: ${emailBody}\nSuggest a professional reply:`;
const response = await openai.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] });
return response.choices[0].message?.content.trim();
};