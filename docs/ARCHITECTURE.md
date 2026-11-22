# Architecture — Cloudflare-first deployment (updated 2026-11-22)

Production target:

Browser -> Cloudflare Pages (React/Vite static frontend)
        -> Cloudflare Worker (REST API)
        -> Cloudflare D1 (SQLite-compatible managed database)

GitHub private repository stores source code and can receive weekly SQL exports through the included scheduled workflow. Media files should use a separate object-storage service; do not store image/PDF binary data in D1 rows.

## Why this replaces the previous default

The initial bundle used React + Spring Boot + PostgreSQL. A continuously running Java backend is not a good fit for a $0 always-hosted target. The new `cloudflare-worker/` folder implements the core REST API using Workers and D1. The original `backend/` Spring Boot project is retained as a local/alternative backend, but is not the recommended free production deployment.

## D1 tables

- `projects`
- `cms_entries`
- `contact_messages`
- `visitor_events`

All user content is parameterized SQL. Public reads return published content only. CMS mutations and inbox access require owner Basic authentication over HTTPS.

## Data durability

- D1 Free Time Travel: 7-day point-in-time recovery.
- Separate weekly export: GitHub Actions exports SQL to the private repository.
- Manual export command: `cd cloudflare-worker && npm run db:backup`.
- A backup is not proven until a restore test succeeds. Keep repository private because contact messages contain personal data.

## Limits

As checked 2026-11-22, Workers Free has 100,000 requests/day and 10 ms CPU per invocation. D1 Free has 500 MB per database, 5 GB total storage per account, 5 million rows read/day, 100,000 rows written/day, and 7-day Time Travel. Exceeding daily read/write limits causes D1 queries to fail until the daily reset. Confirm current official limits before launch.

## Security boundaries

The Worker uses Basic authentication with secrets stored as Cloudflare Worker secrets. Production must use HTTPS. Configure `ALLOWED_ORIGIN` to the exact Pages origin. Do not commit `.dev.vars`, credentials, exports containing personal data, or API keys. Add Cloudflare rate limiting and Turnstile to public contact before wide launch.

## Not implemented in this Worker

Production object storage/media library, WebSocket chat, email sending, real AI provider/retrieval, GitHub sync, full analytics dashboard, 2FA/session-cookie authentication, automated restore drills and security/load audits. Do not advertise these as complete.
