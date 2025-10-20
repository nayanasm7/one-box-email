import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const categories = ['Interested','Meeting Booked','Not Interested','Spam','Out of Office'];


export const categorizeEmail = async (emailBody: string) => {
const prompt = `Categorize this email into one of these: ${categories.join(', ')}. Email: ${emailBody}`;
const response = await openai.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] });
return response.choices[0].message?.content.trim();
};