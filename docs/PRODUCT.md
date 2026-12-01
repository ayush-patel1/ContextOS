# ContextOS Product Requirements

## Promise
One workspace. Every AI. Zero lost context.

## Initial users
Developers, researchers, students and professionals who work across multiple AI assistants.

## MVP
### Prompt Studio
- User enters a rough prompt in the side panel.
- Quick, Smart and Expert modes.
- ContextOS-managed AI optimization through the backend.
- Original and optimized prompts remain visible.
- User explicitly chooses to copy or insert the optimized prompt.
- Local live hints work without an API key.

### Context Handoff
- User explicitly captures the active supported AI page.
- Capture visible page text only; no provider cookies or hidden authenticated APIs.
- Generate a structured handoff with source, objective, excerpt, candidate constraints, candidate decisions, unresolved items and next step.
- Heuristic extraction is labelled as potential, not confirmed.
- User reviews and copies the handoff before opening a destination LLM.

### Local workspace
- No account required for local features.
- Local storage and project organization are default.
- Cloud sync and subscriptions are later opt-in milestones.

## Non-goals
- Automatic reading of every conversation.
- Automatic prompt submission.
- Guaranteed exact context-window/token usage.
- Background scraping of provider accounts.
- Billing or team collaboration before core workflow validation.

## Success metrics
First successful optimization, first successful handoff, handoff completion rate, prompt acceptance, weekly active users, 30-day retention and reported context loss after switching models.