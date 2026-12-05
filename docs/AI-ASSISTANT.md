# HM AI Assistant — Cloudflare Workers AI

The portfolio already had an assistant UI and a disabled `/api/v1/assistant/ask` route. This update connects that route to Cloudflare Workers AI using a server-side binding. No provider API key is placed in the frontend, and chat messages are not written to D1.

## Provider and free allowance

- Model: `@cf/google/gemma-4-26b-a4b-it` (Cloudflare Workers AI).
- Cloudflare's current published Free allocation is **10,000 Neurons per day**, shared across Workers AI usage. It resets daily at 00:00 UTC. This is a limited free allocation, not unlimited free AI. If the daily allocation is exceeded on the Free plan, further AI requests fail until reset; the portfolio shows a friendly error.
- Check current model availability and usage in the Cloudflare dashboard before production deployment. Provider quotas and model availability can change.
- This app uses only the existing D1 database for portfolio data; it does not add R2, KV, paid API keys or a new database.

## Configure the binding

`cloudflare-worker/wrangler.toml` now contains:

```toml
[ai]
binding = "AI"
```

This exposes `env.AI` only inside the Worker. The browser calls the existing `/api/v1/assistant/ask` API route.

## Deploy after reviewing

From `cloudflare-worker/`:

```bash
npm install
npx wrangler deploy
```

No D1 migration is required for this feature. The existing Worker name, D1 binding, database ID, routes and owner secrets remain unchanged. The deployment command updates the Worker and may affect the live API, so run it only when you explicitly choose to publish this update.

The frontend can be built as usual from `frontend/`:

```bash
npm install
npm run build
npm test
```

Then deploy the generated frontend using the existing Pages workflow.

## Safety and limits

- User question length is capped at 1,200 characters.
- Best-effort per-Worker-isolate limit: 8 requests per IP per minute. This is not a durable global rate limiter; add a Cloudflare dashboard rate-limiting rule before high-traffic launch.
- The system prompt restricts Hemanta-specific claims to verified portfolio facts and warns the model not to invent qualifications or experience.
- AI output can still be wrong. Do not treat it as a source of truth for hiring decisions or critical advice.
- AI calls are not stored in D1 by this implementation.
- Cloudflare documents that Workers AI local development uses the account's AI service and consumes usage; test calls are not a free offline simulation.
