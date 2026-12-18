import express from "express";
import { expenseAgent } from "./agent.js";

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

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/expenses/chat", async (req, res) => {
  console.log("[POST /expenses/chat] Request received");
  const { prompt } = req.body ?? {};

  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ error: "A non-empty prompt string is required." });
  }

  try {
    const result = await expenseAgent.invoke({
      messages: [{ role: "user", content: prompt.trim() }],
    });

    const finalMessage = result?.messages?.at(-1);
    const responseText = extractTextContent(finalMessage);

    if (!responseText) {
      return res.status(502).json({ error: "AI agent returned an empty response." });
    }

    return res.status(200).json({ response: responseText });
  } catch (error) {
    console.error("Expense agent error:", error?.message || error);
    return res.status(502).json({ error: "Failed to process expense query." });
  }
});

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Smart Expense Assistant listening on port ${PORT}`);
});
