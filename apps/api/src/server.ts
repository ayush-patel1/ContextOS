import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT ?? 8787);
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "http://localhost:5173")
  .split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    const devExtension = process.env.NODE_ENV !== "production" && !!origin && /^chrome-extension:\/\/[a-p]{32}$/.test(origin);
    if (!origin || allowedOrigins.includes(origin) || devExtension) callback(null, true);
    else callback(new Error("Origin is not allowed by ContextOS API."));
  }
}));
app.use(express.json({ limit: "32kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: "draft-7", legacyHeaders: false }));

const schema = z.object({
  prompt: z.string().trim().min(8).max(12_000),
  mode: z.enum(["quick", "smart", "expert"]).default("smart"),
  taskType: z.enum(["general", "coding", "writing", "research", "analysis"]).default("general"),
  targetModel: z.string().max(80).optional()
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "contextos-api", version: "0.1.0" }));

app.post("/api/v1/prompts/optimize", async (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid prompt request.", details: parsed.error.flatten() });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Prompt optimization is not configured. The API owner must add the server-side provider key." });

  const { prompt, mode, taskType, targetModel } = parsed.data;
  const modeInstruction = {
    quick: "Make only light edits for clarity and grammar. Preserve wording and intent.",
    smart: "Improve structure, remove ambiguity and add only necessary constraints and output expectations.",
    expert: "Create a detailed task-specific prompt with objective, context, constraints, steps and acceptance criteria. Do not invent missing facts; use placeholders or state assumptions."
  }[mode];

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You are ContextOS Prompt Intelligence. Improve prompts without changing underlying intent. Never fabricate user facts, project details, files, results or requirements. Return valid JSON with optimizedPrompt (string), improvements (array of short strings), warnings (array of short strings). Preserve explicit constraints. If information is missing, ask for it or use clearly marked placeholders." },
        { role: "user", content: JSON.stringify({ originalPrompt: prompt, modeInstruction, taskType, targetModel: targetModel ?? "unspecified" }) }
      ]
    });
    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Empty provider response");
    const output = JSON.parse(raw) as { optimizedPrompt?: string; improvements?: string[]; warnings?: string[] };
    if (typeof output.optimizedPrompt !== "string" || !output.optimizedPrompt.trim()) throw new Error("Invalid provider response");
    return res.json({
      originalPrompt: prompt,
      optimizedPrompt: output.optimizedPrompt,
      improvements: Array.isArray(output.improvements) ? output.improvements.slice(0, 8) : [],
      warnings: Array.isArray(output.warnings) ? output.warnings.slice(0, 8) : []
    });
  } catch (error) {
    console.error("Prompt optimization failed:", error instanceof Error ? error.message : "Unknown provider error");
    return res.status(502).json({ error: "ContextOS could not optimize this prompt right now. Please try again." });
  }
});

app.listen(port, () => console.log(`ContextOS API listening on port ${port}`));