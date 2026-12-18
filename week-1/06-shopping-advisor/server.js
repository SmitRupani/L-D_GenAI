import express from "express";
import { shoppingAgent } from "./agent.js";

const app = express();
app.use(express.json());

function extractTextContent(message) {
  if (!message) return "";
  if (typeof message.content === "string") {
    return message.content.trim();
  }
  if (Array.isArray(message.content)) {
    return message.content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }
  return "";
}

function logExternalToolCalls(messages) {
  for (const msg of messages) {
    if (Array.isArray(msg?.tool_calls)) {
      for (const call of msg.tool_calls) {
        if (call.name && !["search_product", "filter_products", "check_stock"].includes(call.name)) {
          console.log(`[Tool Execution] ${call.name} args=${JSON.stringify(call.args)}`);
        }
      }
    }
  }
}

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/shopping/chat", async (req, res) => {
  console.log("[POST /shopping/chat] Request received");
  const { prompt } = req.body ?? {};

  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ error: "A non-empty prompt string is required." });
  }

  try {
    const result = await shoppingAgent.invoke({
      messages: [{ role: "user", content: prompt.trim() }],
    });

    logExternalToolCalls(result?.messages || []);

    const finalMessage = result?.messages?.at(-1);
    const responseText = extractTextContent(finalMessage);

    if (!responseText) {
      return res.status(502).json({ error: "AI agent returned an empty response." });
    }

    return res.status(200).json({ response: responseText });
  } catch (error) {
    console.error("Shopping agent error:", error?.message || error);
    if (error?.cause) {
      console.error("Cause:", error.cause);
    }
    return res.status(502).json({ error: "Failed to process shopping request." });
  }
});

const PORT = process.env.PORT || 3006;
app.listen(PORT, () => {
  console.log(`Shopping Advisor Agent listening on port ${PORT}`);
});
