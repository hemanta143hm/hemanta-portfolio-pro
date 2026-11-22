# Runtime versions

Original application:
- Node.js: use an active LTS supported by Vite
- Java: 21
- Spring Boot: 3.5.8
- PostgreSQL: managed PostgreSQL compatible with the JDBC driver

Cloudflare deployment:
- Wrangler: 4.x
- Cloudflare Workers runtime
- Cloudflare D1 (SQLite-compatible SQL)
- Frontend: versions pinned in `frontend/package.json`

Cloudflare platform limits and compatibility dates can change. Verify official documentation before production deployment.
