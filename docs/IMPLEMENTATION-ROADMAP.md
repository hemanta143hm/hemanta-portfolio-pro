# Implementation status — Cloudflare update (2026-11-22)

## Added in this update
- Cloudflare Worker REST API source.
- D1 schema for projects, CMS, contact messages and visitor analytics.
- D1 seed data adapted from the existing portfolio seed.
- Owner Basic-auth protection for admin APIs.
- Public projects/content/contact/analytics endpoints.
- Admin CMS CRUD, contact inbox and analytics summary endpoints.
- Wrangler configuration and Termux deployment guide.
- Manual D1 SQL export script.
- Optional weekly GitHub Actions D1 export to a private repository.
- Frontend API default changed to same-origin `/api/v1`; production Pages build must set `VITE_API_BASE_URL`.

## Retained
- Original Java Spring Boot + PostgreSQL backend is retained as an alternative/local backend.
- Existing React frontend and admin UI retained.

## Not yet production-complete
- Dedicated object storage and upload migration.
- WebSocket live chat.
- Email delivery.
- AI assistant provider integration and retrieval.
- GitHub API sync.
- Full analytics dashboard.
- Session-cookie auth, CSRF design, 2FA and account recovery.
- Cloudflare rate limiting/Turnstile configuration.
- Automated backup restore tests, end-to-end tests, load tests and security audit.

Do not represent unfinished integrations as live features. A successful ZIP creation does not mean a cloud deployment has been performed.
