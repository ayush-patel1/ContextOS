# ContextOS

**One workspace. Every AI. Zero lost context.**

A privacy-first browser companion for improving rough prompts in place and carrying useful working context between ChatGPT, Claude, Gemini and Perplexity.

## Current beta foundation

- Chrome Manifest V3 side panel built with React, TypeScript and Vite.
- In-page **Improve with ContextOS** control on supported AI sites.
- ContextOS-managed prompt optimization through Groq's OpenAI-compatible API.
- Initial model: `openai/gpt-oss-120b`, configurable through `GROQ_MODEL`.
- User-triggered visible conversation capture and editable Markdown handoffs.
- Local handoff history stored in IndexedDB.
- No account required for local capture and handoffs.

## Repository layout

- `apps/extension` — Chrome extension.
- `apps/api` — managed prompt optimization API.
- `docs` — product, architecture, privacy and launch notes.

## Requirements

Node.js 20+ and npm 10+.

## Setup

```bash
npm install
cp apps/api/.env.example apps/api/.env
```

Create a GroqCloud API key and add it to `apps/api/.env`:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
PORT=8787
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173
```

Groq provides a free API tier with model-specific rate limits. Free access is quota-limited, not unlimited or guaranteed for a public launch. Check your Groq console for the current account limits. ContextOS returns a rate-limit response when Groq rejects a request.

**Never commit `.env` or place provider API keys in extension code.** The `.env` file is ignored by Git.

## Run locally

In terminal 1:

```bash
npm run dev:api
```

In terminal 2:

```bash
npm run dev:extension
```

The extension development command produces a watch build in `apps/extension/dist`. Load that folder from `chrome://extensions` with Developer mode enabled. After a rebuild, reload the extension from the Extensions page.

For a clean production-style bundle:

```bash
npm run build
npm test
```

## Demo\n\nA short animated product walkthrough is available as `contextos_demo_video.mp4` in the release assets when packaged for sharing. It is an illustrative feature walkthrough, not a live screen recording.\n\n## Current limitations

- Prompt optimization requires a configured server-side Groq API key and available Groq quota.
- The API currently has IP-based rate limiting, not account-based subscription quotas. Do not expose it as a public endpoint until authentication, usage accounting and abuse controls are implemented.
- Conversation capture reads rendered page text. Provider DOM changes can affect capture quality.
- Handoff extraction is best-effort. Review and edit every handoff before sharing.
- Local handoff data is stored in browser IndexedDB and is not encrypted by ContextOS in this beta.
- Account sync, billing, project memory and cross-device restore are future milestones.

## Product principles

1. Local-first: no account required for local features.
2. Consent-first: users initiate capture and review output before sharing.
3. Transparent: never claim exact provider token usage unless reliably exposed.
4. Portable: context is structured independently of any one LLM.
5. Safe: never collect provider passwords, cookies or authentication tokens.

Deployment instructions: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).\n\nSee [docs/PRODUCT.md](docs/PRODUCT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/PRIVACY.md](docs/PRIVACY.md) and [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md).