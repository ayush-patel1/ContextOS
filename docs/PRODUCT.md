# ContextOS Product Requirements

## Positioning
**One workspace. Every AI. Zero lost context.**

ContextOS is a Chrome companion for people who work across multiple AI assistants. It improves prompts in place and moves an editable summary of ongoing work between supported assistants.

## Primary users
- Developers moving between AI coding assistants.
- Researchers synthesizing information across multiple models.
- Students and professionals who use more than one AI assistant in a working session.

## Core MVP workflows

### 1. Prompt Intelligence
1. User writes a prompt in a supported AI composer.
2. User opens the ContextOS inline panel and chooses Prompt Intelligence.
3. The prompt is sent to the ContextOS API for optimization.
4. User reviews the proposed rewrite and applies it manually.

Modes: Quick, Smart and Expert. Prompt optimization requires hosted API availability and Groq quota.

### 2. Context Transfer
1. User opens ContextOS on a supported AI site.
2. User chooses Context Transfer and explicitly captures the current page's rendered text.
3. ContextOS creates an editable Markdown handoff.
4. User chooses ChatGPT, Claude, Gemini or Perplexity.
5. ContextOS navigates the same tab and inserts the handoff as a draft.
6. User reviews and manually submits it in the destination assistant.

Context transfer must never auto-submit a prompt. The capture is best-effort and must be previewed before sharing.

### 3. Local workspace
- No account required for local handoff capture and local history.
- Handoff history stays in browser IndexedDB in the current beta.
- Local handoffs and remote prompt optimization are separate data flows and must be explained separately.

## Product principles
1. **Local-first:** local features should not require an account.
2. **Consent-first:** capture and remote optimization are explicit user actions.
3. **User-controlled:** every handoff is editable; destination prompts are never auto-sent.
4. **Portable:** handoffs are plain text/Markdown, not tied to one model.
5. **Honest:** capture is best-effort; do not promise perfect context extraction or exact token savings.
6. **Minimal permissions:** request only the browser permissions needed for supported workflows.

## Current non-goals
- Automatic background reading of conversations.
- Automatic prompt submission.
- Hidden access to provider cookies, tokens or private APIs.
- Guaranteed exact token/context-window usage.
- Account sync, team collaboration and paid subscriptions in the current beta.

## Product metrics
- First successful prompt optimization.
- First successful context capture and transfer.
- Handoff completion rate.
- Prompt acceptance/edit rate.
- Weekly active users and 30-day retention.
- Provider-specific capture/insert failure rate.
- User-reported context loss after switching assistants.

## Current known limitations
- DOM-based capture may break when an AI provider changes its website.
- Visible page text can contain unrelated UI content; users must review it.
- Hosted optimization depends on the ContextOS API, Groq availability and model-specific quotas.
- Current API rate limiting is process-local and not sufficient as a public abuse-control system.
- No account, cloud sync, billing or encrypted local database is currently provided.
