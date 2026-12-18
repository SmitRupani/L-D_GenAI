import express from "express";
import { careerAgent } from "./agent.js";

const app = express();
app.use(express.json());

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateCareerRequest(body) {
  if (!body || typeof body !== "object") {
    return { error: "Request body must be a JSON object." };
  }

  const { targetRole, currentSkills, experienceLevel, location, weeksAvailable } = body;

  if (!isNonEmptyString(targetRole)) {
    return { error: "targetRole must be a non-empty string." };
  }
  if (!Array.isArray(currentSkills) || !currentSkills.every(isNonEmptyString)) {
    return { error: "currentSkills must be an array of non-empty strings (an empty array is allowed)." };
  }
  if (!isNonEmptyString(experienceLevel)) {
    return { error: "experienceLevel must be a non-empty string." };
  }
  if (!isNonEmptyString(location)) {
    return { error: "location must be a non-empty string." };
  }
  if (weeksAvailable !== undefined) {
    if (!Number.isInteger(weeksAvailable) || weeksAvailable < 1 || weeksAvailable > 52) {
      return { error: "weeksAvailable, if provided, must be an integer between 1 and 52." };
    }
  }

  return {
    data: {
      targetRole: targetRole.trim(),
      currentSkills: currentSkills.map((s) => s.trim()),
      experienceLevel: experienceLevel.trim(),
      location: location.trim(),
      weeksAvailable: weeksAvailable ?? 4,
    },
  };
}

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

function logToolExecutions(messages) {
  for (const msg of messages) {
    if (Array.isArray(msg?.tool_calls) && msg.tool_calls.length > 0) {
      for (const call of msg.tool_calls) {
        console.log(`[Tool Call] ${call.name} args=${JSON.stringify(call.args)}`);
      }
    }
  }
}

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/career/analyze", async (req, res) => {
  console.log("[POST /career/analyze] Request received");
  const validation = validateCareerRequest(req.body);
  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  const { targetRole, currentSkills, experienceLevel, location, weeksAvailable } = validation.data;
  const skillsText = currentSkills.length > 0 ? currentSkills.join(", ") : "None (complete beginner)";

  const userPrompt = [
    "Analyze the following candidate profile and research current market requirements before answering:",
    `- Target Role: ${targetRole}`,
    `- Location: ${location}`,
    `- Experience Level: ${experienceLevel}`,
    `- Current Skills: ${skillsText}`,
    `- Roadmap Duration: ${weeksAvailable} weeks`,
  ].join("\n");

  try {
    const result = await careerAgent.invoke({
      messages: [{ role: "user", content: userPrompt }],
    });

    logToolExecutions(result?.messages || []);

    const finalMessage = result?.messages?.at(-1);
    const responseText = extractTextContent(finalMessage);

    if (!responseText) {
      return res.status(502).json({ error: "AI agent returned an empty response." });
    }

    return res.status(200).json({ response: responseText });
  } catch (error) {
    console.error("Career agent error:", error?.message || error);
    if (error?.cause) {
      console.error("Cause:", error.cause);
    }
    return res.status(502).json({ error: "Failed to analyze career roadmap." });
  }
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Career Research Assistant listening on port ${PORT}`);
});
