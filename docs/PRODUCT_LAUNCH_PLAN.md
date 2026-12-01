# ContextOS Product Launch Plan

## Product statement
ContextOS helps people move between AI assistants without losing the useful context of their work. It combines in-place prompt improvement with user-controlled context handoff.

## Store listing draft

### Name
ContextOS — AI Workspace Companion

### Short description
Improve prompts and carry editable context between ChatGPT, Claude, Gemini and Perplexity.

### Long description
Your work should not restart every time you switch AI assistants.

ContextOS is a Chrome companion that helps you:
- Improve rough prompts with Quick, Smart and Expert modes.
- Capture the visible context of a conversation when you choose.
- Review and edit a portable Markdown handoff.
- Move that handoff to ChatGPT, Claude, Gemini or Perplexity in the same tab.
- Keep control: the destination receives a draft and you decide when to send it.

Local handoff history is stored in your browser. Prompt optimization uses the ContextOS service and its configured AI provider. Review the privacy policy before using the hosted optimization feature.

### Category / audience
Productivity; developers, researchers, students and professionals who actively use multiple AI assistants.

### Keywords
AI workflow, prompt optimizer, context transfer, ChatGPT, Claude, Gemini, Perplexity, productivity.

## Demo video
Use the companion 22-second animated walkthrough for the landing page and social previews. It illustrates the two core workflows; it is not a literal screen recording of the running extension. Replace or supplement it with a real capture from the release build before publishing a Chrome Web Store listing.

## Suggested beta rollout
1. **Internal alpha:** test the latest unpacked build with a small number of trusted users.
2. **Invite-only beta:** enable access only after P0 launch gates are complete, then invite 20–50 users.
3. **Public beta:** publish the Chrome Web Store listing after privacy, API abuse controls, support and compatibility checks are complete.
4. **Paid validation:** interview retained users and test willingness to pay before building subscriptions.

## Product packaging
- Keep context capture and handoff local-first and account-free initially.
- Treat hosted prompt optimization as a separately disclosed network feature.
- Do not embed the Groq API key in the extension.
- Do not promise unlimited free AI optimization; provider quotas and operating costs apply.
- Do not launch billing until authentication, per-user usage accounting, entitlements, cancellation and deletion are implemented.

## Release blockers
- Durable API abuse controls and a deliberate beta access model.
- Public privacy policy, terms and support contact.
- Provider compatibility regression tests and a clean-install release test.
- Delete controls for locally stored handoffs.
- Chrome Web Store assets, permission review and policy disclosures.
- Dependency/security review and verified CI build on the release commit.

See [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) for the release gate.