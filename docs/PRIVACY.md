# ContextOS Privacy Notes (Beta)

This document describes the current repository implementation, not a substitute for a reviewed public privacy policy.

## Local conversation capture

- Capture starts only when the user selects **Capture conversation**.
- The extension reads rendered, visible page text from the active supported AI website.
- The current handoff flow processes captured text locally in the extension.
- Handoff packages are stored in the browser's IndexedDB on the current device.
- The user can review and edit the generated handoff before copying it to another AI service.
- ContextOS does not read provider passwords, cookies or authentication tokens.

## Prompt optimization

- Local prompt hints run in the extension.
- When the user selects **Optimize prompt**, the original prompt is sent to the ContextOS API.
- The ContextOS API forwards the prompt to Groq for inference using the configured model.
- The API does not intentionally persist prompt content.
- The Groq API key is held in the server environment and must never be embedded in extension code.
- Do not include passwords, API keys, health information or other sensitive personal data in prompts.

## Current limitations

- Browser local storage is not encrypted by ContextOS in this initial beta.
- The extension does not yet provide account sync, account deletion or subscription management.
- The initial API uses IP-based rate limiting, not per-user subscription quotas.
- Groq free-tier usage is subject to provider rate limits and availability.
- Production managed-AI endpoints must not be exposed publicly until authentication, per-user quotas, abuse monitoring and a reviewed privacy notice are implemented.
- Provider website layouts can change, so visible-text extraction may be incomplete or include unrelated visible page text.

## User controls

Users should review all captured content and remove sensitive or irrelevant information before sharing a handoff with another model.