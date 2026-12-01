# ContextOS Public Beta Checklist

## Local setup
- [ ] Node.js 20+ and npm.
- [ ] Install workspace dependencies.
- [ ] Add server-side provider key to apps/api/.env.
- [ ] Start API and extension dev servers.
- [ ] Build extension and load apps/extension/dist in Chrome.

## Before beta invitations
- [ ] Test capture on current ChatGPT, Claude, Gemini and Perplexity layouts.
- [ ] Add adapter fixtures and regression tests.
- [ ] Add IndexedDB persistence for saved projects and handoffs.
- [ ] Add telemetry without conversation content.
- [ ] Publish privacy policy and terms.
- [ ] Add explicit data-processing disclosure.
- [ ] Add authentication and per-user quotas before exposing managed AI APIs publicly.
- [ ] Configure production CORS with exact extension ID and web origin.
- [ ] Add provider usage budget alerts.
- [ ] Review Chrome Web Store policies and AI provider terms.
- [ ] Test extension packaging and clean installation.

## Before paid launch
- [ ] Optional encrypted sync.
- [ ] Subscription entitlements and server-side usage accounting.
- [ ] Billing webhooks and idempotency.
- [ ] Account export and deletion.
- [ ] Security review and dependency audit.
- [ ] Validate willingness to pay with active beta users.