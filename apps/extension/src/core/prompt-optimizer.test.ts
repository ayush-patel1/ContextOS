import { describe, expect, it } from "vitest";
import { getLocalPromptHints, validatePrompt } from "./prompt-optimizer";

describe("prompt helpers", () => {
  it("validates empty and overly long prompts", () => {
    expect(validatePrompt(" ")).toBe("Write a prompt first.");
    expect(validatePrompt("short")).toBe("Add a little more detail before optimizing.");
    expect(validatePrompt("x".repeat(12001))).toContain("12,000");
  });

  it("suggests clarifying vague references and output expectations", () => {
    const hints = getLocalPromptHints("fix it and make better");
    expect(hints.length).toBeGreaterThan(0);
  });
});