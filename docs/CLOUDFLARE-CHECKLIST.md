# Cloudflare deployment checklist

- [ ] Cloudflare account created
- [ ] `npx wrangler login`
- [ ] D1 database created
- [ ] `database_id` copied into `cloudflare-worker/wrangler.toml`
- [ ] `0001_initial.sql` applied remotely
- [ ] `0002_seed_portfolio.sql` applied remotely
- [ ] `OWNER_USERNAME` secret set
- [ ] `OWNER_PASSWORD` secret set
- [ ] `ALLOWED_ORIGIN` secret set to exact Pages origin
- [ ] Worker deployed and `/api/v1/health` returns database connected
- [ ] GitHub repository is private
- [ ] Pages connected with root `frontend`, build `npm run build`, output `dist`
- [ ] Pages build variable `VITE_API_BASE_URL` set to Worker API
- [ ] Public content, contact form and owner CMS tested
- [ ] Cloudflare rate limiting / Turnstile configured
- [ ] Weekly GitHub backup secrets configured
- [ ] D1 export downloaded and restore tested on a separate database
