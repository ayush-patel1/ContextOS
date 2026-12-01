# ContextOS Privacy Notes — Beta Implementation

This document is an implementation summary for reviewers. It is **not** the final public privacy policy, legal advice, or a substitute for reviewing the data practices of ContextOS and its providers.

## Data flows

### Local context capture and transfer
- Capture starts only after the user selects the capture action.
- The extension reads rendered page text from the active supported AI website.
- The capture and handoff formatting run in the extension.
- Handoff history is stored in browser IndexedDB on the current device.
- The user can review and edit the handoff before sending it to another AI provider.
- The destination is opened in the same tab and the handoff is inserted as a draft. ContextOS does not press Send.
- ContextOS does not intentionally read provider passwords, cookies or authentication tokens.

### Remote prompt optimization
- Local prompt hints run in the extension.
- When the user selects Optimize, the prompt text is sent to the ContextOS API.
- The API forwards the prompt to Groq using the server-side configured model.
- The API implementation does not intentionally persist prompt bodies. Operational logs must continue to exclude prompt content.
- The Groq API key is stored in the server environment and must never be embedded in extension JavaScript.
- The user should not submit passwords, API keys, confidential client data or sensitive personal information.

## Current limitations and user controls
- Browser IndexedDB data is not encrypted by ContextOS in this beta.
- There is no account sync, account deletion or subscription management.
- Local handoff history needs clear user-facing delete controls before broad public release.
- Provider DOM changes can make capture incomplete or include unrelated rendered text.
- Groq model availability, retention and processing are subject to Groq's current terms and settings; these must be checked before public release.
- Current API rate limiting is IP-based and process-local, not a per-user quota or robust abuse-prevention system.

## Required before public launch
- Publish a reviewed public privacy policy and terms with a support contact.
- Describe the exact data sent to ContextOS and Groq, purposes, retention, deletion and user choices.
- Review Chrome Web Store data-use disclosures and applicable laws for target markets.
- Confirm provider data-processing terms and configure retention/training options where available.
- Add clear first-use disclosure for remote prompt optimization.
- Add delete-one and delete-all controls for local handoff history.
- Keep analytics content-free: never collect prompt text, conversation text, private conversation URLs or provider account identifiers.

Do not make absolute claims such as “your data never leaves your device”: prompt optimization sends the selected prompt to ContextOS and Groq.