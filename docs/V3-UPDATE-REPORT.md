# Hemanta Malik Portfolio — V3 Source Update Report

This update is based on the uploaded source ZIP. It preserves the existing React/Vite application, Cloudflare Worker, D1 schema history, Java backend source, Admin routes, games, contact forms and existing project structure.

## Changes made

### Professional identity
- Corrected the homepage fallback headline and introduction to describe a B.Tech CSE student and Java full-stack learner without implying professional-level mastery.
- Replaced the inflated fallback technology list with the user's stated current skills: Core Java, OOP concepts, basic DSA, Operating Systems, MS Word and MS PowerPoint.
- Added visible skill-level labels. Python and SQL are described only as exploration areas in the new D1 content migration.
- Rebuilt the recruiter page with education, training, current skills, project status and a clear fresher profile. It does not claim employment experience.
- Corrected command-palette and terminal sample text so they no longer list React, SQL, Python, Power BI or AI/ML as established skills.

### Training and projects
- Added an additive D1 migration `0006_truthful_profile_and_project_status.sql`.
- The migration moves the legacy CTTC Java record out of the Experience module into Training and labels it as technical training, not an internship or employment.
- Corrects Guardian AI to Guardian One and marks it In Progress.
- Marks KIST Digital College and IntelliGate AI as Completed in their CMS records.
- Adds the verified core-skill CMS entries and explicit skill-level labels.
- Adds a Training section to the public homepage and Owner module navigation.
- Adds project status labels to project cards when status exists in CMS content.

### Worker response headers
- JSON API responses now default to `Cache-Control: no-store`.
- Global security headers no longer overwrite explicit media cache headers. This preserves the existing public-media cache policy while retaining `nosniff`, referrer policy and frame protection.

### Mobile and presentation
- Added responsive styling for skill levels, project statuses and the recruiter page.
- Preserved the existing neon/cyber visual system and mobile layout rather than replacing the design.

## Important limitations / not changed
- This ZIP does not contain a live D1 export. Production records are not changed by editing this source ZIP.
- The new migration has not been applied to the live database.
- AI Assistant still requires a trusted server-side AI provider; the existing endpoint intentionally returns HTTP 503 while it is not configured.
- Contact-form rate limiting, Turnstile, two-factor authentication, email notifications and a complete backup/restore workflow are not implemented in this source update.
- The Java Spring Boot backend is preserved as an alternative codebase; Cloudflare Worker + D1 remains the intended production path.

## Verification
- Cloudflare Worker JavaScript syntax check passed with Node.js.
- The new SQL migration was executed against a temporary SQLite schema containing representative existing CMS records; syntax and content transformations passed.
- Frontend production build could not be verified in this environment because dependency installation timed out and left incomplete local type packages. Run `npm ci` and `npm run build` in `frontend/` before deployment.

## Safe production rollout
1. Export the live D1 database and store the export privately.
2. Restore the export into a separate test database and verify the restore.
3. Apply migration 0006 to the test database first.
4. Inspect `/content/profile`, `/content/skills`, `/content/training` and `/projects` on the test Worker.
5. Run the frontend build and smoke tests.
6. Only after approval, apply the migration to production with Wrangler D1 migrations.
7. Deploy the Worker and frontend after confirming the correct Pages build configuration.

Do not run the old seed SQL files again against production.

## HM AI Assistant integration (2026-12-05)

- Connected the existing public Assistant UI to Cloudflare Workers AI using the server-side `AI` binding.
- Enabled `@cf/google/gemma-4-26b-a4b-it`; no provider key is exposed in browser code.
- Added question length validation, a best-effort per-isolate request guard, concise error handling, and a verified-facts system prompt for Hemanta-specific answers.
- Added mobile-friendly chat history, loading state, suggested prompts and free-quota disclosure.
- No D1 migration, R2, KV, paid API key or AI conversation storage was added.
- Cloudflare's published Free allocation is limited to 10,000 Neurons/day; not unlimited. See `docs/AI-ASSISTANT.md`.
- Validation: Worker syntax, Wrangler TOML parsing, and mocked assistant endpoint/empty-question smoke tests passed. Frontend build/test could not be rerun in this environment because dependency installation timed out; rerun `npm run build` and `npm test` on the Termux project before deployment.
- Not deployed to production. No live D1 data was modified.
