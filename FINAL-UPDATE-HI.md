HEMANTA PORTFOLIO - FINAL LOCAL UPDATE

Includes the profile-editor app, neon/3D project UI, default portrait, Worker profile-photo endpoints, and D1 migration 0003.

IMPORTANT:
- No Git push or deployment is performed by this patch.
- R2 is OPTIONAL. wrangler.toml intentionally has no PROFILE_BUCKET binding now. Text/profile CMS can work without R2; photo upload returns a clear 503 until R2 is configured later.
- Existing CMS generic CRUD remains available for skills, projects, education, experience, certificates, achievements, blog, etc.
- Profile editor is under Admin > profile.
- Default portrait is /hemanta-portrait.webp.
- LinkedIn URL: https://www.linkedin.com/in/hemanta-malik-4bb512399/
- Do not run migration 0003 manually until confirming it is not already applied remotely. GitHub Actions migration workflow should be the single migration path.
- Keep Cloudflare secrets private. Never commit .dev.vars or credentials.

LOCAL APPLY:
1) Back up current files.
2) Unzip patch at project root.
3) cd frontend && npm run build
4) Test local site and Admin before any push.
