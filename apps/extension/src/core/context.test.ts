import { describe, expect, it } from "vitest";
import { createContextPackage, formatHandoffMarkdown } from "./context";
import type { CapturedConversation } from "../shared/types";

const sample: CapturedConversation = {
  platform: "chatgpt",
  title: "Example project",
  url: "https://chatgpt.com/c/example",
  capturedAt: "2026-12-01T12:00:00.000Z",
  text: "We decided to use React.\nThe API must preserve existing contracts.\nTODO: fix the upload issue."
};

describe("context handoff", () => {
  it("creates a versioned package with source provenance", () => {
    const result = createContextPackage(sample);
    expect(result.schemaVersion).toBe("1.0");
    expect(result.sourceUrl).toBe(sample.url);
    expect(result.constraints).toContain("The API must preserve existing contracts.");
    expect(result.decisions).toContain("We decided to use React.");
    expect(result.unresolvedItems).toContain("TODO: fix the upload issue.");
  });

  it("formats a readable markdown handoff", () => {
    const markdown = formatHandoffMarkdown(createContextPackage(sample));
    expect(markdown).toContain("# ContextOS Handoff: Example project");
    expect(markdown).toContain("## Recent conversation context");
    expect(markdown.toLowerCase()).toContain("review");
  });
});