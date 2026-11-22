# Hemanta Malik Portfolio PRO

This repository contains a React + TypeScript portfolio frontend, the original Java Spring Boot/PostgreSQL backend, and a Cloudflare Workers + D1 backend for a free-first deployment.

## Recommended $0 starting deployment
- Cloudflare Pages: frontend
- Cloudflare Workers: API
- Cloudflare D1: persistent SQL database
- Private GitHub repository: source code and optional weekly SQL exports

Termux is a development client only. The deployed site does not depend on the phone being powered on.

## Start here
Read `cloudflare-worker/README-HI.md` for the exact Cloudflare account, D1, Worker, secrets, Pages, and backup setup.

## Alternative backend
The `backend/` folder retains the original Java 21 + Spring Boot + PostgreSQL implementation for a conventional cloud VM or local development.

## Important
Cloudflare free plans have usage and storage limits. As checked 2026-11-22, Workers Free allows 100,000 requests/day; D1 Free allows 500 MB per database, 5 GB total account storage, 5 million rows read/day, 100,000 rows written/day, and 7-day Time Travel. Exceeding daily limits can make requests fail until reset. No free provider guarantees 100% uptime.

The Cloudflare Worker currently implements health, projects, published CMS reads, contact submissions, analytics ingestion, owner-protected CMS CRUD, contact inbox and analytics summary. AI, media object storage, WebSocket chat, email, 2FA, complete production security hardening and restore drills are not complete.
