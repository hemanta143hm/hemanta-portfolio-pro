# Security notes

- Never commit real secrets, `.dev.vars`, `.env.local`, Cloudflare API tokens, database credentials or AI keys.
- Keep the GitHub repository private. D1 SQL exports include contact messages and personal data.
- Use Cloudflare Worker secrets for `OWNER_USERNAME`, `OWNER_PASSWORD` and `ALLOWED_ORIGIN`.
- Production owner authentication must be sent over HTTPS only. Use a long unique password and never share it.
- Set `ALLOWED_ORIGIN` to the exact frontend origin; do not use `*` for authenticated API calls.
- Configure Cloudflare rate limiting and Turnstile for the public contact endpoint before broad public launch.
- The included Worker is a foundation, not a security-audited system. Basic Auth, sessionStorage credential handling in the existing frontend, lack of 2FA and missing account recovery are known limitations.
- Backups contain personal data. Store them privately and test restoration.
- Do not store image/PDF file bytes in D1; use separate object storage and store object metadata/keys.
