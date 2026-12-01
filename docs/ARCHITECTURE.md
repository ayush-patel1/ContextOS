# ContextOS Architecture

## System
- Chrome MV3 extension: React + TypeScript + Vite.
- Content script: user-triggered visible-text capture and explicit prompt insertion.
- Service worker: routes extension messages to active tabs.
- Side panel: Prompt Studio and Context Handoff.
- API: Express + TypeScript; server-managed Groq API using the OpenAI-compatible chat completions interface.
- Initial model: `openai/gpt-oss-120b`, configurable by `GROQ_MODEL`.
- Local data: IndexedDB stores saved handoffs on the current device.
- Cloud: optional accounts, encrypted sync and billing are later milestones.

## Trust boundaries
1. Provider pages are untrusted content.
2. Content scripts capture only after explicit user action.
3. The extension never reads cookies, passwords or session tokens.
4. Groq API keys remain server-side.
5. Handoff capture is not sent to ContextOS API by the current workflow.
6. Prompt text is sent to ContextOS and forwarded to Groq only when the user invokes optimization.
7. Users review optimized prompts and handoffs before use.

## Platform adapters
Provider DOM is not a stable API. Keep adapters isolated and test against fixtures. Prefer semantic roles and visible text. Fail safely when a supported composer or conversation cannot be identified.

## Context package
Versioned JSON with source platform, source URL, timestamp, objective, visible excerpt, candidate constraints, candidate decisions, unresolved items, next step and extraction disclaimer.

## API
- GET /health
- POST /api/v1/prompts/optimize

The API uses `GROQ_API_KEY` and `GROQ_MODEL`. Groq free-tier quotas are model/account dependent and can change. The API returns HTTP 429 when the provider rate limit is reached.

Production deployment requires authenticated identity, subscription entitlements, per-user quotas, abuse controls and privacy disclosures before public managed-AI processing.

## Future data model
Users, projects, conversations, messages, memories, memory_sources, context_packages, handoffs, prompt_history, checkpoints, subscriptions and usage_events.

Do not enable cloud sync until client-side encryption, key recovery, row-level security and deletion flows are implemented.