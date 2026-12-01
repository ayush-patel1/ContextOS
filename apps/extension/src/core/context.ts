import type { CapturedConversation, ContextPackage } from "../shared/types";

function uniqueLines(lines: string[], limit = 8): string[] {
  return [...new Set(lines.map((line) => line.trim()).filter(Boolean))].slice(0, limit);
}

export function createContextPackage(conversation: CapturedConversation): ContextPackage {
  const normalized = conversation.text.replace(/\r/g, "").trim();
  const lines = normalized.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const title = conversation.title || "Untitled AI conversation";

  return {
    schemaVersion: "1.0",
    title,
    sourcePlatform: conversation.platform,
    sourceUrl: conversation.url,
    createdAt: new Date().toISOString(),
    objective: `Continue the work from the conversation titled "${title}". Confirm the user's current goal before making assumptions.`,
    conversationContext: normalized.slice(-14000),
    constraints: uniqueLines(lines.filter((line) => /\b(must|should not|don't|do not|never|keep|avoid|requirement|constraint)\b/i.test(line)), 12),
    decisions: uniqueLines(lines.filter((line) => /\b(decided|we will|use |chosen|selected|approach|architecture)\b/i.test(line)), 12),
    unresolvedItems: uniqueLines(lines.filter((line) => /\b(todo|pending|remaining|not working|error|issue|need to|next step|still fails)\b/i.test(line)), 12),
    nextStep: "Read the context, identify the latest user request and ask a focused clarification only if essential information is missing.",
    disclaimer: "Best-effort handoff generated from visible conversation text. Review for accuracy and remove sensitive information before sharing."
  };
}

export function formatHandoffMarkdown(pkg: ContextPackage): string {
  return [
    `# ContextOS Handoff: ${pkg.title}`,
    "",
    `Source: ${pkg.sourcePlatform} — ${pkg.sourceUrl}`,
    `Captured: ${pkg.createdAt}`,
    "",
    "## Objective",
    pkg.objective,
    "",
    "## Extracted constraints",
    ...(pkg.constraints.length ? pkg.constraints.map((item) => `- ${item}`) : ["- Review context for constraints."]),
    "",
    "## Potential decisions (verify)",
    ...(pkg.decisions.length ? pkg.decisions.map((item) => `- ${item}`) : ["- No explicit decisions confidently detected."]),
    "",
    "## Potential unresolved items (verify)",
    ...(pkg.unresolvedItems.length ? pkg.unresolvedItems.map((item) => `- ${item}`) : ["- Review context for pending work."]),
    "",
    "## Recent conversation context",
    pkg.conversationContext,
    "",
    "## Next step",
    pkg.nextStep,
    "",
    `> ${pkg.disclaimer}`
  ].join("\n");
}