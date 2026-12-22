import { OpenAI } from "openai";

export const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: process.env.baseURL,
});
