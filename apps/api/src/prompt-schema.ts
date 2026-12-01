import { z } from "zod";

export const optimizePromptSchema = z.object({
  prompt: z.string().trim().min(8).max(12_000),
  mode: z.enum(["quick", "smart", "expert"]).default("smart"),
  taskType: z.enum(["general", "coding", "writing", "research", "analysis"]).default("general"),
  targetModel: z.string().max(80).optional()
});
