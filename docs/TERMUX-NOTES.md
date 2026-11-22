# Termux notes

- Android background process limits can stop long-running servers. Use `termux-wake-lock` if available during local testing and keep the app session active.
- Node and Java packages depend on Termux repository and CPU architecture.
- On 4 GB RAM, avoid running IDE-like web editors, frontend dev server, Maven compilation and local PostgreSQL simultaneously.
- Prefer managed PostgreSQL and remote backend for production. Termux is for editing, frontend preview, Git and lightweight tests.
- If Java 21 is unavailable in your current Termux repo, build backend on a cloud Linux runner/VM; do not install random unofficial APKs.
