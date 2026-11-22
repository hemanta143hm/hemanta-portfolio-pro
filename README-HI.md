# Hemanta Malik Portfolio PRO — Cloudflare D1 update

Ab project mein free-first Cloudflare deployment path add kiya gaya hai:
- React + Vite frontend → Cloudflare Pages
- REST API → Cloudflare Workers
- Persistent database → Cloudflare D1
- Source code + weekly SQL backup → private GitHub repository

**Termux development ke liye hai, production hosting ke liye nahi.** Phone band hone par deployed Cloudflare website independently online rahegi.

## Quick start
1. `cloudflare-worker/README-HI.md` kholo.
2. Cloudflare account mein login karke D1 database create karo.
3. Wrangler output ka database ID `cloudflare-worker/wrangler.toml` mein paste karo.
4. D1 migrations aur seed apply karo.
5. Owner secrets set karke Worker deploy karo.
6. GitHub par private repo push karke Cloudflare Pages connect karo.
7. Pages build variable `VITE_API_BASE_URL` set karo.

Original Java Spring Boot backend `backend/` mein alternative ke roop mein retained hai. Cloudflare free deployment ke liye Worker API recommended hai.

Cloudflare free plan ki limits, backup setup, security aur unfinished features ke liye `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md` aur `cloudflare-worker/README-HI.md` padho.
