# Cloudflare D1 API — Hindi setup

Yeh project ka recommended free-hosting backend hai. Isme Java Spring Boot ko production par chalane ki zaroorat nahi: Cloudflare Worker API run karta hai aur D1 data save karta hai. Purana `backend/` Spring Boot code reference/local alternative ke roop mein rakha gaya hai.

## 1. Cloudflare account aur Wrangler login

Termux mein:

```bash
cd ~/hemanta-portfolio-pro/cloudflare-worker
npm install
npx wrangler login
```

Browser khulega; Cloudflare account se authorize karo.

## 2. D1 database banao

```bash
npx wrangler d1 create hemanta-portfolio-db
```

Command jo `database_id` de, use `wrangler.toml` mein `REPLACE_WITH_DATABASE_ID_FROM_WRANGLER` ki jagah paste karo. Database ID public secret nahi hoti, lekin configuration mein hi rakho.

## 3. Production schema aur seed apply karo

```bash
npx wrangler d1 execute hemanta-portfolio-db --remote --file=./migrations/0001_initial.sql
npx wrangler d1 execute hemanta-portfolio-db --remote --file=./migrations/0002_seed_portfolio.sql
```

Seed command existing records ko duplicate nahi karega.

## 4. Owner secrets set karo

```bash
npx wrangler secret put OWNER_USERNAME
npx wrangler secret put OWNER_PASSWORD
npx wrangler secret put ALLOWED_ORIGIN
```

Har command par value enter karo. `ALLOWED_ORIGIN` mein deployed frontend ka exact origin do, jaise `https://your-project.pages.dev` (last slash nahi). Local development ke liye `.dev.vars.example` copy karke `.dev.vars` banao aur local origin rakho.

Strong unique password use karo. Secrets ko GitHub, ZIP, screenshots ya chat mein paste mat karo.

## 5. Worker deploy karo

```bash
npm run deploy
```

Deploy output mein Worker URL milega, jaise `https://hemanta-portfolio-api.<account>.workers.dev`.

Health test:

```bash
curl https://YOUR-WORKER-URL/api/v1/health
```

Expected JSON: `{"status":"ok","service":"hemanta-portfolio-api","database":"connected"}`

## 6. Frontend ko Cloudflare Pages par deploy karo

GitHub par project ko **private repository** mein push karo. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.

Build settings:
- Root directory: `frontend`
- Build command: `npm run build`
- Build output directory: `dist`
- Build environment variable: `VITE_API_BASE_URL=https://YOUR-WORKER-URL/api/v1`

Deploy hone ke baad Pages ka exact `https://...pages.dev` origin Worker secret `ALLOWED_ORIGIN` mein set hona chahiye. Agar origin change ho, secret update karke Worker redeploy karo.

## 7. Local test

`.dev.vars.example` ko `.dev.vars` naam se copy karo, values change karo, phir:

```bash
npm run dev
```

Frontend alag Termux session mein:

```bash
cd ~/hemanta-portfolio-pro/frontend
printf 'VITE_API_BASE_URL=http://127.0.0.1:8787/api/v1\n' > .env.local
npm install
npm run dev
```

Browser: `http://127.0.0.1:5173`

## 8. HM AI Assistant (Workers AI)

`wrangler.toml` mein `[ai] binding = "AI"` add hai. Cloudflare Worker ke server-side endpoint se `@cf/google/gemma-4-26b-a4b-it` model call hota hai; browser mein koi AI API key nahi rakhi jaati. Koi D1 migration zaroori nahi.

Free plan par Workers AI ka published allowance 10,000 Neurons/day hai (account usage shared; unlimited nahi). Limit cross hone par Free plan par AI request fail ho sakti hai. Usage Cloudflare dashboard mein check karo. Details: `../docs/AI-ASSISTANT.md`.

Deploy karne se pehle files review karo; phir `cloudflare-worker/` mein `npx wrangler deploy` chalao. Ye live Worker update karega, isliye bina permission production deploy mat karo.

## 9. Independent backup

Manual export:

```bash
npm run db:backup
```

Export file `backups/d1-latest.sql` mein banegi. Isko private storage ya encrypted backup location par copy karo.

Weekly GitHub Actions backup ke liye:
1. GitHub repository **private** rakho.
2. Repository Settings → Secrets and variables → Actions mein `CLOUDFLARE_API_TOKEN` aur `CLOUDFLARE_ACCOUNT_ID` add karo.
3. Token ko minimum D1 database read/export ke liye required account permission do; Wrangler permission error de to Cloudflare dashboard ke token permission guide se D1 read access adjust karo.
4. Actions enable karo; workflow weekly Sunday ko export karke private repo mein latest backup commit karega.
5. Contact messages personal data hain. Backup repo ko public mat karna. Periodically restore test zaroor karo.

## Important limits (checked 22 Nov 2026)

Cloudflare Workers Free: 100,000 Worker requests/day; 10 ms CPU time per invocation. D1 Free: 500 MB maximum per database, 5 GB total D1 storage per account, 5 million rows read/day, 100,000 rows written/day, 7-day Time Travel recovery. Free tier daily limits cross hone par queries reset tak fail ho sakti hain. Limits provider change kar sakta hai; launch se pehle official docs verify karo.

D1 Time Travel 7-day recovery ko independent backup mat samjho. Weekly GitHub export alag copy deta hai, lekin backup bhi tabhi useful hai jab restore test ho.

## Current implementation boundaries

- Worker implements health, published projects/content, contact submission, analytics event ingestion, owner Basic-auth check, CMS CRUD, contact inbox and analytics summary.
- AI assistant returns a clear 503 until a trusted AI provider is configured.
- File upload/S3, WebSocket live chat, email notifications, full analytics UI, 2FA/session cookies and automated restore are not implemented in this Cloudflare Worker package.
- Worker Basic Auth is sent only over HTTPS in production. Keep owner password strong, use exact CORS origin, keep the GitHub repository private, and configure Cloudflare rate limiting / Turnstile for public contact endpoint before broad public launch.
- This is a deployable foundation, not a claim of audited production security or 100% uptime.


## V3 content correction migration

`migrations/0006_truthful_profile_and_project_status.sql` is an additive content correction for legacy seed records. Back up the live D1 database first, verify the migration on a test database, then apply it once using Wrangler migrations or the documented SQL execution workflow. It does not drop tables or delete existing records.
