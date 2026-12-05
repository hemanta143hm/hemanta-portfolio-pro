# Email notifications for portfolio activity

This update sends owner emails for: (1) a new browser session visiting the public portfolio, (2) a contact form message, and (3) a project request. Visit email is deduplicated per browser tab/session so refreshes do not repeatedly email. A random session ID is used; the notification does not collect a visitor name, email address, or IP address. Existing aggregate analytics remain in D1.

## Email provider and cost

The Worker uses Resend's HTTPS Email API. Resend currently lists a free plan with 3,000 emails/month and a 100-email/day limit; limits and terms can change. See https://resend.com/pricing. Email sending is optional: if secrets are absent, form submissions and analytics continue to save normally, but no email is sent.

## Configure on Cloudflare (production Worker)

1. Create a free Resend account at https://resend.com and create an API key.
2. For production delivery, add and verify a domain you control in Resend, then use a sender address on that verified domain. Do not use a made-up sender/domain.
3. In Termux, from `~/hemanta-portfolio-v3/cloudflare-worker`, set secrets (commands prompt you to paste values):

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put NOTIFY_EMAIL
npx wrangler secret put RESEND_FROM
```

`NOTIFY_EMAIL` is the inbox where alerts should arrive. `RESEND_FROM` must be an allowed sender, e.g. `Portfolio Alerts <alerts@your-verified-domain.com>`. Never paste the API key into frontend files, chat, GitHub, or `wrangler.toml`.

4. Apply the additive D1 migration to the intended database, then deploy the Worker only after checking the target account/database: `npx wrangler d1 migrations apply hemanta-portfolio-db --remote` and `npx wrangler deploy`. These commands change production; do not run them until you intentionally approve deployment.

## Local development

For local Worker testing, place the same values in `cloudflare-worker/.dev.vars` (never commit it):

```dotenv
RESEND_API_KEY=re_xxxxxxxxx
NOTIFY_EMAIL=your-inbox@example.com
RESEND_FROM=Portfolio Alerts <alerts@your-verified-domain.com>
```

The local D1 database must also have migration `0007_visitor_notification_sessions.sql` applied. Wrangler's local `workerd` runtime is not supported by Android Termux; use a desktop environment or Cloudflare remote development for Worker testing.

## Notes

- Contact and project-request records are saved in D1 before email is attempted. Email delivery failure does not discard a submitted message.
- New-visit emails are sent once per browser session (not on every refresh).
- Resend's free quota is not unlimited. Check its current pricing and usage dashboard.
