# ContextOS deployment guide

This guide deploys the managed API and packages the Chrome extension. Do not publish the extension until the production API origin has been added to the extension manifest and the extension has been tested against that deployed API.

## 1. Deploy the API

Use a Node.js hosting service that supports a persistent Express process.

- Runtime: Node.js 20 or newer
- Install command: `npm install`
- Build command: `npm run build:api`
- Start command: `npm run start --workspace @contextos/api`
- Health check: `/health/ready`

Set these environment variables in the hosting dashboard:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `GROQ_API_KEY` | Secret created in Groq Console |
| `GROQ_MODEL` | `openai/gpt-oss-120b` |
| `ALLOWED_ORIGINS` | Exact `chrome-extension://<published-extension-id>` origin |
| `TRUST_PROXY_HOPS` | `1` when one trusted reverse proxy is in front; otherwise `0` |
| `PORT` | Leave unset if the host injects it |

Never commit the key, put it in Vite variables, or include it in the extension package. The API health endpoint reports whether the key is configured, not the key itself.

After deployment, verify:
- `GET /health` returns service metadata.
- `GET /health/ready` returns HTTP 200.
- A valid prompt request returns a structured optimization.
- Missing/invalid requests return JSON errors.
- Provider quota exhaustion returns HTTP 429.

The Groq free tier is quota-limited and may change. Apply conservative beta limits, watch usage in Groq Console, and be prepared to disable AI optimization if quota is exhausted.

## 2. Configure the extension for the deployed API

Before building the release bundle:

1. Set `VITE_CONTEXTOS_API_URL` to the deployed API origin (for example, `https://api.example.com`) in the extension build environment. Do not include a trailing slash.
2. Add that exact API origin to `host_permissions` in `apps/extension/public/manifest.json`, using a match pattern such as `https://api.example.com/*`.
3. Set the same deployed Chrome extension origin in the API's `ALLOWED_ORIGINS` environment variable after the Chrome Web Store assigns the production extension ID.
4. Build again with `npm run build:extension`.

The checked-in manifest includes localhost for development only. The production API origin must be added explicitly; do not solve this by granting the extension access to every website.

## 3. Package and load the extension

Run:

```bash
npm install
npm run build:extension
```

In Chrome, open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select `apps/extension/dist`.

Test each supported provider:
- ChatGPT: capture a conversation and insert an optimized prompt.
- Claude: capture a conversation and insert an optimized prompt.
- Gemini: capture a conversation and insert an optimized prompt.
- Perplexity: capture a conversation and insert an optimized prompt.

For every provider, test a short thread, a long thread, a page with no messages, and a page after navigation. Verify that capture is user-triggered, the handoff can be edited, and nothing is automatically sent to another provider.

## 4. Public beta safety gates

Do not announce a public beta until all gates pass:

- Clean install and production build pass in CI.
- API readiness check passes with the production Groq key.
- Extension host permissions and API CORS origin match the deployed values.
- Prompt optimization handles success, invalid input, provider timeout and HTTP 429.
- Context capture and handoff have been manually tested on all supported providers.
- No provider key appears in extension files, source maps, logs, or browser network responses.
- Privacy notice explains that prompts are sent to ContextOS and then Groq when optimization is requested.
- Rate limits and provider usage are monitored. Current API protection is IP-based; it is not a per-user subscription quota.
- A rollback path exists for both API and extension releases.

## 5. Not included in the first public beta

Account registration, cross-device sync, cloud project memory, paid subscriptions, billing, and account-level usage quotas are not implemented in this release. Local capture and handoff history remain browser-local. Do not advertise these future capabilities as available.
