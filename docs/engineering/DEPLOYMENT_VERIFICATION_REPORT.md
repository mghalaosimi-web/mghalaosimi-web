# Deployment Verification Report — 2026-12-26

## Production deployment inspected
- Project: `mghalaosimi-web`.
- Domain alias: https://mghalaosimi-web.vercel.app
- Deployment ID: `dpl_8aw8Qnnv5EtyVtuw3eJK5adNxXTN`.
- State: **READY**.
- Target: `production`.
- Git ref: `main`.
- Source commit: `f0f1eb0c950ff08d62185fb98e8a9933e9655a73`.
- This is the exact current main HEAD observed during the inspection.

## Preview history
Vercel also reports a READY preview for PR #239 head `83d659802dad00979183d09f6e5cd156acb8c7d2`. Earlier main deployments in the inspected history include failures; those do not change the state of the latest production deployment.

## Scope and limitation
This report verifies provider deployment metadata and SHA alignment. It does not claim a full post-deployment route-by-route browser smoke test, accessibility pass, or Core Web Vitals pass. The current GitHub quality run #2979 failed independently.

## Change control
No new deployment, rollback, alias mutation or environment change was initiated. A subsequent production release requires explicit owner approval and a green quality gate on the exact candidate SHA.

## Current disposition
**DEPLOYMENT METADATA VERIFIED; RELEASE QUALITY GATE OPEN.**


## Public route and SEO endpoint smoke — 2026-12-26
A read-only HTTP fetch of the deployed production origin returned **200 OK for all 34 checked public routes**: `/`, `/en`, and the Arabic/English pairs for About, Skills, Projects, Labs, Research, Credentials, Photos, Contact, Diaries, Timeline, CV, Academic, Surveys, Institutions, Organizations and EduNivora. This verifies HTTP availability only; it is not a responsive/browser interaction test.

Additional endpoint checks:
- `/robots.txt`: 200; allows public crawling and disallows `/admin` and `/api`; advertises `sitemap.xml` and `public-sitemap.xml`.
- `/sitemap.xml`: 200; 154 `<loc>` entries, all unique; 462 hreflang links across `ar`, `en`, `x-default`; no /profile, /admin or /api entries. Latest `lastmod` found: 2026-12-25.
- A deliberately nonexistent path returned 404 with `noindex, follow` metadata.

These endpoint results do not prove Google indexing, canonical correctness on every page, structured-data validity, visual correctness or user-interaction success.


## PR #240 preview status
A Vercel commit status was observed as **pending** for PR #240 at `https://vercel.com/mghalaosimi-webs-projects/mghalaosimi-web/BJjWEKYv5B9jQ4Up9efrEbRNv23b`. This is an automatically associated preview status from the PR; no production deployment was requested or initiated. Do not treat the preview as ready until Vercel reports a terminal state and its source SHA is checked.


## Current preview / production boundary — 2026-12-26
The latest PR #240 head `bdd728a0afb98dbb391b50ba61e22b821b6782bd` has an automatically generated Vercel preview deployment pending (status target: [preview deployment](https://vercel.com/mghalaosimi-webs-projects/mghalaosimi-web/3DDu7QNnhNzNcbYfkkTGuj8p7Djj)). Production remains on the previously verified main SHA. No production deployment or merge was initiated. Candidate-build accessibility and performance checks now run locally in GitHub Actions against the same commit; wait for run #2990 before accepting the fixes.
