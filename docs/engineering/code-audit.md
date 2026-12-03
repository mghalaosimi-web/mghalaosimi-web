# Code Audit

- Audit date: 2026-12-03
- Repository: `mghalaosimi-web/mghalaosimi-web`
- Current main HEAD: `3db774cff2c6ae01d6eb4ac09be91a9855e556a4` (documentation-only commit)
- Current Production application-code release: `cfd1175e272cefefbc5398f4a60833eb3496be60`
- Current stack: Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3, PostgreSQL driver `pg`.

## Application and release

The App Router includes the homepage, About, Contact, Credentials, Labs, Photos, Projects, Research, Skills, and API/language routes. The homepage is the canonical public identity page; no separate profile page is intended. Legacy profile URL variants redirect to their localized homepage and are excluded from the sitemap.

Root quality scripts cover profile and credential audits, accessibility, project navigation accessibility, design/PWA, contact inbox, navigation/search, security headers, structured data, SEO, sitemap, clean URLs, image optimization, project pages, engagement hydration, API runtime, and the Next.js production build.

PR #80 was merged. Its application-code head `e6e062d1c5b4967160b0d4ca2e39cb3223a8edd0` produced Production release `cfd1175e272cefefbc5398f4a60833eb3496be60`. The latest main commit `60da3d3...` only updates documentation; Vercel also created a READY Production deployment for that documentation-only commit. This does not mean a new application-code change was introduced after the release. main HEAD advanced with the documentation-only `docs/MGHAL_UPGRADE_PLAN_V2.md` approval-gated proposal. The plan explicitly preserves the current `/credentials` canonical and does not authorize implementation of new diary or credential-detail routes.

## Database architecture

- Production hosting/API: Vercel.
- Production database: existing Neon PostgreSQL project `billowing-snow-49569906`, branch `br-morning-cherry-b9l25msz`, database `mghal_portfolio`.
- Current read-only schema inspection: 29 public application tables and 9 applied migration ledger rows.
- No Production database writes or migrations were performed.
- Migration source SQL is split between `mghal-backend/migrations/` and `mghal-backend/postgres/`; 0006 is duplicated by filename, and no single canonical checked-in migration runner/source sequence was established. See `docs/database/migration-status.md`.
- Cloudflare D1 is not a Production database and must not be recreated.

## Repository governance and backlog

- GitHub inventory: 87 branches; 20 open PRs; 60 closed PRs; 47 merged and 13 closed without merge.
- All 87 branch API records returned `protected: false`; repository rulesets endpoint returned an empty list. A direct branch-protection read was denied with HTTP 403, so the effective branch-protection/ruleset policy is not conclusively verified.
- PR #80 is merged and is the current SEO/profile-consolidation release.
- PR #78 is superseded: its confirmed accessibility, language-switch, search-label, contrast, and certificate-asset fixes were incorporated into PR #80. Do not merge PR #78 separately.
- PR #72 is a draft mobile navigation/touch-target proposal based on an older main revision; retain for a deliberate rebase and current-device review, not a direct merge.
- PR #70 is a draft Figma/public-page audit proposal; review its documentation and any code changes separately.
- PR #47 is a draft Knowledge Hub plan targeting a non-main branch; treat as future scope, not current Phase 1.
- PRs #41, #31, #26, #22, #21, #16, #15, #14, #13, #12, #11, #10, #9, #8, #5, and #4 are stale, chained, superseded, or future-scope workstreams. Review individually before closing or archiving; do not merge as a batch.
- No PRs were merged or closed during this continuation audit.

## Render legacy infrastructure

The Render workspace contains 15 services linked to the M.GH.AL repository. All 15 are unsuspended and have auto-deploy enabled. Latest-deployment history shows 9 services in `live` state and 6 in `build_failed` state. The `mghal-official` static service tracks `main` and its latest deployment from commit `60da3d3...` is `live`; it exposes `https://mghal-official.onrender.com`. This is a still-live secondary deployment surface, although actual traffic, DNS, canonical behavior, and dependency status have not been established. No Render resource was changed.

Before retirement, inspect DNS, inbound traffic, client/API references, and rollback requirements. Obtain explicit owner approval before disabling auto-deploy, suspending, archiving, or deleting any service.

## Media and content inventory

- Native credentials page: 26 structured records (14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa).
- Skills page: 34 technologies/practices across five domains, with learning interests distinguished from demonstrated practice.
- Photo gallery: 12 referenced images; all files exist in the repository tree and all have bilingual alt text.
- Gallery files have 12 distinct Git blob SHAs, so no byte-identical duplicate was detected by repository object identity. This does not replace a human visual review for near-duplicates, crop quality, or privacy.

## Remaining verification

- Google Search Console recrawl and indexing after the Production release.
- Human visual review of gallery and certificate media, and issuer-side checks for three Cisco records lacking individual Credly badge image/verification fields.
- Identify the authoritative migration runner and reconcile the split SQL directories only through a reviewed plan.
- Verify Production `DATABASE_URL` target without reading or exposing its value.
- Verify Render DNS/traffic/rollback dependencies before retirement.
- Obtain authenticated browser/mobile acceptance and Core Web Vitals data.

No Production DB writes/migrations, secret reads/rotation, environment-variable changes, DNS changes, resource suspension/deletion, or D1 provisioning were performed.
