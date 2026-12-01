# ContextOS Public Beta Readiness Checklist

This checklist distinguishes implemented beta functionality from work still required before inviting a broad public audience. Do not describe the product as production-ready until all launch blockers are closed and verified.

## Working beta foundation
- [x] Chrome Manifest V3 extension and side panel.
- [x] Inline Prompt Intelligence and Context Transfer entry point.
- [x] User-initiated visible-text capture on supported AI websites.
- [x] Editable handoff draft and same-tab transfer to another supported assistant.
- [x] Handoff is inserted as a draft; ContextOS does not automatically submit it.
- [x] Local IndexedDB handoff history.
- [x] Server-side Groq key; no provider key embedded in extension source.
- [x] API health and readiness endpoints.

## P0 — Required before public beta
- [ ] Verify a clean install and complete end-to-end flow on current Chrome stable.
- [ ] Run `npm ci`, `npm test` and `npm run build` on the exact release commit; save CI results.
- [ ] Test capture and composer insertion on ChatGPT, Claude, Gemini and Perplexity. Record browser version, date and pass/fail for each.
- [ ] Add DOM fixtures/regression tests for each provider and a safe failure state when page structure changes.
- [ ] Add durable abuse protection and usage limits for the hosted optimization API. Current express-rate-limit configuration is process-local and IP-based; it is not a production quota system.
- [ ] Decide API access model: authenticated user accounts or a bounded beta access mechanism. Do not ship a privileged shared secret in extension JavaScript.
- [ ] Confirm Render production CORS allows only the exact published extension origin. Verify the deployed extension ID and API host permissions match.
- [ ] Add request IDs, structured operational logs, provider timeout handling and alerts. Never log prompt or conversation bodies.
- [ ] Publish a real public privacy policy and terms that accurately describe data sent to ContextOS and Groq, retention, deletion and support contact.
- [ ] Complete data-flow review and confirm third-party provider retention/training settings and contractual terms before making privacy promises.
- [ ] Add clear consent copy before sending prompts to the hosted optimization API; retain local-only behavior for handoffs.
- [ ] Review all requested Chrome permissions and host permissions for least privilege.
- [ ] Add extension icons, store screenshots, support URL, privacy URL and a tested packaged ZIP.
- [ ] Complete Chrome Web Store developer account, listing, single-purpose description and policy disclosures.
- [ ] Run dependency and secret scans; triage all high/critical findings before release.
- [ ] Confirm a support inbox, bug-report path, incident owner and rollback procedure.

## P1 — Strongly recommended for launch quality
- [ ] Add first-run onboarding and a clear explanation of local capture vs remote prompt optimization.
- [ ] Add provider-specific capture quality indicators and a visible captured-text preview before transfer.
- [ ] Add delete-one/delete-all controls for local handoff history.
- [ ] Add keyboard accessibility, focus states, screen-reader labels and reduced-motion support.
- [ ] Add product analytics that exclude prompts, conversation text, URLs containing conversation IDs and other sensitive content.
- [ ] Add a small opt-in beta feedback flow and crash/error reporting without content capture.
- [ ] Test slow networks, API outages, Groq quota exhaustion, navigation timeouts and extension service-worker restarts.
- [ ] Create a versioned release process, changelog and rollback notes.

## P2 — Before paid plans
- [ ] Account system, secure sessions and account recovery.
- [ ] Server-side entitlements, per-user quotas and durable usage accounting.
- [ ] Billing provider, webhook signature verification, idempotency and refund/cancellation handling.
- [ ] Account export and deletion workflows.
- [ ] Optional encrypted sync with a documented key-management model.
- [ ] Security review and privacy/legal review for the final paid feature set.

## Release gate
A small, invite-only beta may proceed only after P0 security, privacy, install, provider compatibility and API-abuse controls are addressed. Paid launch remains out of scope until P2 is complete.