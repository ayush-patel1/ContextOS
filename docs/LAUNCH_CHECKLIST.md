# ContextOS Public Beta Checklist

## Local setup
- [ ] Node.js 20+ and npm.
- [ ] Install workspace dependencies.
- [ ] Add a server-side GroqCloud API key as GROQ_API_KEY in apps/api/.env.
- [ ] Start API and extension dev servers.
- [ ] Build extension and load apps/extension/dist in Chrome.

## Before beta invitations
- [ ] Test capture on current ChatGPT, Claude, Gemini and Perplexity layouts.
- [ ] Add provider DOM fixtures and regression tests for all supported AI platforms.
- [x] Add IndexedDB persistence for local handoff history.\n- [ ] Add project-level persistence and project organization.
- [ ] Add telemetry without conversation content.
- [ ] Publish privacy policy and terms.
- [ ] Add explicit data-processing disclosure.
- [ ] Add anonymous beta quotas backed by a durable store, or authentication and per-user quotas, before exposing managed AI APIs publicly. Current protection is process-local IP rate limiting only.
- [ ] Configure production CORS with exact extension ID and API host permission; deployment steps are in [DEPLOYMENT.md](DEPLOYMENT.md).
- [ ] Check Groq model-specific free-tier limits and configure usage monitoring; do not assume free quotas are unlimited.
- [ ] Review Chrome Web Store policies and AI provider terms.
- [ ] Test extension packaging and clean installation.\n- [ ] Confirm GitHub Actions build and test jobs pass on the release commit.

## Before paid launch
- [ ] Optional encrypted sync.
- [ ] Subscription entitlements and server-side usage accounting.
- [ ] Billing webhooks and idempotency.
- [ ] Account export and deletion.
- [ ] Security review and dependency audit.
- [ ] Validate willingness to pay with active beta users.