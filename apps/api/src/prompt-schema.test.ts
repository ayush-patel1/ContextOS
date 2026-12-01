import test from "node:test";
import assert from "node:assert/strict";
import { optimizePromptSchema } from "./prompt-schema.js";

test("accepts a valid prompt and supplies safe defaults", () => {
  const parsed = optimizePromptSchema.parse({ prompt: "Explain this code clearly." });
  assert.equal(parsed.mode, "smart");
  assert.equal(parsed.taskType, "general");
});

test("rejects prompts shorter than eight characters", () => {
  assert.equal(optimizePromptSchema.safeParse({ prompt: "short" }).success, false);
});

test("rejects prompts over the API character limit", () => {
  assert.equal(optimizePromptSchema.safeParse({ prompt: "x".repeat(12_001) }).success, false);
});

test("rejects unsupported modes and task types", () => {
  assert.equal(optimizePromptSchema.safeParse({ prompt: "A valid prompt here", mode: "unsafe" }).success, false);
  assert.equal(optimizePromptSchema.safeParse({ prompt: "A valid prompt here", taskType: "unknown" }).success, false);
});

test("trims prompt whitespace", () => {
  const parsed = optimizePromptSchema.parse({ prompt: "  Explain this code clearly.  " });
  assert.equal(parsed.prompt, "Explain this code clearly.");
});
