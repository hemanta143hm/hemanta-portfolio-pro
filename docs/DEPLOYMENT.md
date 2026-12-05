# Deployment — Cloudflare Free-first

Recommended target:
- Frontend: Cloudflare Pages
- API: Cloudflare Workers
- Database: Cloudflare D1
- Source and weekly SQL backup: private GitHub repository

Follow `cloudflare-worker/README-HI.md` for exact Termux commands.

## Pages build configuration
- Root: `frontend`
- Build command: `npm run build`
- Output: `dist`
- Environment: `VITE_API_BASE_URL=https://<worker-url>/api/v1`

## Worker secrets
- `OWNER_USERNAME`
- `OWNER_PASSWORD`
- `ALLOWED_ORIGIN` (exact Pages origin)

Create D1 and copy the generated database ID into `cloudflare-worker/wrangler.toml`. Apply the migrations before deployment.

## Backup
The package includes:
- Manual `wrangler d1 export` script.
- Weekly GitHub Actions export to the private repository when `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets are configured.

Backups contain contact messages and other personal information. Never use a public repository. Test restore to a separate database before relying on backups.

## Before production
Configure rate limiting/Turnstile, review CORS, use strong owner credentials, verify HTTPS, test public and admin endpoints, run a backup and restore test, and confirm provider limits. 100% uptime is not guaranteed by any free hosting plan.

## V3 source update
See `V3-UPDATE-REPORT.md` for the source changes and verification limits. Before production, export D1, test-restore to a separate database, and apply the new additive migration `0006_truthful_profile_and_project_status.sql` to the test database first. Do not re-run legacy seed migrations.
