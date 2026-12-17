import "dotenv/config";
import OpenAI from "openai";

if (!process.env.OPENROUTER_API_KEY) {
  throw new Error("Missing OPENROUTER_API_KEY in environment variables.");
}

export const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  timeout: 20000,
  maxRetries: 1,
});

export const model = process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash";
