# Hemanta Malik Portfolio — Editable Profile Update

This patch updates the existing project; it does not replace the full application.

## Files included
- `frontend/src/App.tsx` — CMS-driven homepage profile, LinkedIn links, structured Profile Editor, live preview, photo picker, dynamic CMS skills.
- `frontend/src/styles.css` — responsive editor and preview styling.
- `cloudflare-worker/src/index.js` — authenticated R2 photo upload/delete and public image read routes with MIME/signature/size validation.
- `cloudflare-worker/wrangler.toml` — `PROFILE_BUCKET` R2 binding.
- `cloudflare-worker/migrations/0003_profile_and_demo_content.sql` — editable demo skills/education/certificate/achievement/blog records and profile social links.

The existing `/hemanta-portrait.webp` asset from the earlier neon patch is used as the default portrait. Keep it in `frontend/public/`.

## Apply locally first (Termux)
```bash
cd ~/hemanta-portfolio-pro
mkdir -p ~/portfolio-backup-profile
cp frontend/src/App.tsx ~/portfolio-backup-profile/App.tsx
cp frontend/src/styles.css ~/portfolio-backup-profile/styles.css
cp cloudflare-worker/src/index.js ~/portfolio-backup-profile/worker-index.js
cp cloudflare-worker/wrangler.toml ~/portfolio-backup-profile/wrangler.toml
unzip -o ~/storage/downloads/hemanta-profile-editor-update.zip -d ~/hemanta-portfolio-pro
cd frontend
npm run build
```

Do not deploy if the build fails. Restore backups from `~/portfolio-backup-profile` if needed.

## Cloudflare photo storage setup (needed only for photo upload)
The text/profile CMS editor uses the existing D1 CMS. Photo upload needs an R2 bucket.

```bash
cd ~/hemanta-portfolio-pro/cloudflare-worker
npx wrangler r2 bucket create hemanta-profile-media
npx wrangler d1 migrations apply hemanta-portfolio-db --remote
npx wrangler deploy
```

If the bucket already exists, skip the create command. If Wrangler asks to authenticate, complete `npx wrangler login` in the browser. Do not share Cloudflare tokens or passwords in chat.

## Admin use
1. Open `/admin` and sign in with the existing owner credentials.
2. Choose **profile** in the left sidebar.
3. Edit name, headline, bio, location, email, GitHub and LinkedIn, then Save Profile.
4. Choose a JPG/PNG/WebP photo (max 5 MB). Save Profile after upload to persist all edited text.
5. Skills, education, experience, projects, certificates, achievements and blog remain in their respective CMS modules; use New / Edit / Delete and Published checkbox.

Certificate/achievement/blog examples are intentionally draft or clearly labelled demo content. Replace them with genuine details before publishing. No fake certificate or job claim is added.

## 2026-11-26 — Fixed holographic portrait background redesign
- Added a fixed portrait backdrop layer with halo/grid/wave/vignette effects.
- The backdrop remains stationary while the site content scrolls.
- Existing Worker, D1 schema/data, API configuration and admin content are intentionally preserved.
- Frontend build should be verified after a clean `npm ci` on the target environment.
