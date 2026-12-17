import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";

if (!process.env.OPENROUTER_API_KEY) {
  throw new Error("Missing OPENROUTER_API_KEY in environment variables.");
}

export const modelName = process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash";

export const llm = new ChatOpenAI({
  model: modelName,
  apiKey: process.env.OPENROUTER_API_KEY,
  temperature: 0.2,
  timeout: 20000,
  maxRetries: 1,
  configuration: {
    baseURL: "https://openrouter.ai/api/v1",
  },
});
