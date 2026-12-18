# M.GH.AL Phase 0 — Evidence-Based Baseline Report

**Program:** M.GH.AL Engineering Excellence & Digital Identity Program  
**Roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md) — MGHAL-MASTER-ROADMAP-001 v1.0.0  
**Snapshot date:** 2026-12-18  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Baseline branch:** `main`  
**Baseline commit:** `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`  
**Status:** WORKING EVIDENCE SNAPSHOT — PHASE 0 NOT CLOSED

> This report records observed repository, database, CI and Vercel evidence. It is not a competing roadmap. The canonical roadmap remains the only governing plan. No production deployment, merge, production migration, branch deletion, secret change or destructive action was performed during this inspection.

## 1. Repository and roadmap reference

| Item | Observed state |
|---|---|
| Repository default branch | `main` |
| Main HEAD | `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4` |
| Roadmap branch | `docs/mghal-single-source-of-truth-2026-12-18` |
| Roadmap commit | `d16efcf3501bf7790f8b8a779fca7d1f764ddb0b` |
| Roadmap PR | [#163](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/163) |
| PR #163 state | Open, not merged; base `main`; head is one commit ahead and zero behind |
| PR #163 files | One file only: `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` |
| PR #163 check observed | Vercel check reported success |
| Repository permission observed | Connected GitHub identity has admin, maintain and push permissions |

The roadmap file was read in full from its named branch. It is 2,086 lines and 84,374 characters. It defines 20 execution phases (0–19), 16 permanent engineering tracks, the target architecture, data governance, acceptance rules, innovation program and change control.

PR #163 remains open. Its document is being used as the execution reference under the owner's instruction; this report does not merge or otherwise change that PR.

## 2. Branch and pull-request inventory

- GitHub branch search returned 173 branch records, including `main`; all 172 non-main branches were compared against `main`.
- Comparison result: 146 branches diverged from `main`, 24 were behind `main` with no unique commits, and two were ahead without being behind (`docs/mghal-single-source-of-truth-2026-12-18` and `feat/mghal-content-catalog-unification`). No branch was deleted, reset, merged or rewritten.
- The open-PR search returned 29 open PRs at the time of the baseline query, including PR #163. PR #164 and PR #165 were created afterward for supporting Phase 0 records and a test-only remediation, so they are not part of that original count. The current open-PR count is 27 if both remain open.
- All 25 baseline open-PR records were inspected for stated scope, base/head metadata and current state. Their complete patch sets were retrieved and file-level footprints recorded in the [PR disposition register](PR_DISPOSITION_REGISTER_2026-12-18.md). Semantic hunk-by-hunk review remains open for overlapping/high-risk groups. The inventory includes older feature stacks and PRs targeting non-main feature branches; these are not safe to batch-merge.

Representative branch evidence:
- `feat/mghal-content-catalog-unification`: 107 commits ahead of `main`, zero behind; 55 changed files.
- `feature/mghal-audit-implementation-2026-12-17`: diverged; 21 commits ahead and 27 behind; 15 changed files.
- `feat/credentials-release-hardening-final-2026-12-17`: diverged; 98 commits ahead and 13 behind; 23 changed files.
- `feat/research-section-v2-2026-12-12`: diverged; 4 commits ahead and 54 behind; 4 changed files.
- `docs/mghal-single-source-of-truth-2026-12-18`: one commit ahead and zero behind; one added roadmap file.

The catalog-unification branch is a distinct unmerged workstream. Its code and staging schema must be reconciled as a separate change set; its 107 commits are not automatically approved for integration.

### Open PR groups requiring disposition

| PRs | Scope observed | Disposition |
|---|---|---|
| #163 | Canonical master roadmap | Keep open pending owner review/approval; do not merge automatically |
| #134 | Canonical certificate archive/sitemap alias | Review against current canonical route and current sitemap before disposition |
| #115 | Exact uploaded portrait across identity surfaces | Verify image provenance and current approved asset before disposition |
| #109, #16 | Google identity / follow flow | Require full real-browser OAuth acceptance and production credential review |
| #87, #12 | Credentials, projects, research expansion | Reconcile with current main and catalog-unification work; avoid duplicate implementation |
| #85, #15 | Follow, reactions and engagement | Reconcile with current APIs, privacy model and newer work |
| #83, #72 | Mobile navigation and touch targets | Compare overlapping UI changes; preserve the best verified implementation |
| #78 | Post-deploy accessibility and credential assets | Verify fixes against current main and current live deployment |
| #70, #22, #10, #9 | Design and visual redesign work | Treat as historical design evidence; do not replace current approved design without review |
| #41 | Legacy HTML to bilingual React migration | Large divergent architectural proposal; inspect carefully against current main before any reuse |
| #47 | Knowledge Hub plan | Supporting specification only; align it to the canonical roadmap |
| #31, #26 | Historical recovery and Phase 1 audits | Preserve as evidence; do not treat historical provider statements as current |
| #14 | AI provider foundation | Out of immediate core-foundation scope; defer until data, privacy, security and API foundations are stable |
| #11, #8 | Historical dual-hosting / D1 platform build | Superseded where they conflict with current Vercel + Neon direction |
| #5, #4 | Earlier static-site/profile and media work | Historical lineage; preserve unique asset provenance, do not merge as-is |

This is a disposition register, not authorization to close PRs. No PR was closed, retargeted or merged.

## 3. Current application stack and repository structure

Observed from `package.json`, workflow files and source:

| Component | Current main |
|---|---|
| Framework | Next.js 15.5.29 |
| UI runtime | React 19.1.2 |
| Language | TypeScript 5.8.3 |
| Database client | `pg` 8.23.1 |
| Backend validation | Zod 4.x in backend package |
| Hosting direction | Vercel |
| Database provider | Neon PostgreSQL 17 |
| ORM | No Prisma dependency or `prisma/schema.prisma` found in current main |
| Database migrations | Versioned SQL artifacts and `public._mghal_migrations` ledger |

The current application is a hybrid Next.js application with a static admin document under `public/admin/index.html`, a catch-all API route at `app/api/[...path]/route.ts`, and a shared Node/PostgreSQL runtime. The main tree contains 23 App Router page/route files matching the inspected page/route inventory; this count is not a claim that every public or administrative workflow is complete.

### Public App Router inventory observed in main

- `/`
- `/about`
- `/certificates` and `/certificates/[slug]` (legacy aliases)
- `/credentials` and `/credentials/[slug]`
- `/contact`
- `/diaries`
- `/edunivora`
- `/en/projects` and `/en/projects/[slug]`
- `/institutions`
- `/labs`
- `/organizations` and `/organizations/[slug]`
- `/organizations/edunivora` (legacy redirect route)
- `/photos`
- `/projects` and `/projects/[slug]`
- `/research`
- `/skills`
- `/language/[locale]`
- `/api/[...path]`

The route inventory must be extended with middleware, rewrites, redirects, static public files and API subroutes before Phase 0 is closed.

## 4. Backend and request flow

Observed request path:

1. Next.js catch-all route `app/api/[...path]/route.ts` dispatches to `handleMghalApiRequest`.
2. `lib/mghal-api-runtime.mjs` validates methods/body size and creates/reuses a Node `pg.Pool`.
3. The runtime wraps the pool with `PgPreparedDatabase`.
4. The shared handler in `mghal-backend/api-handler.mjs` receives a compatibility database interface.
5. The PostgreSQL adapter translates positional `?` parameters to PostgreSQL `$n` placeholders and executes prepared queries.
6. Readiness uses the PostgreSQL health module.

Observed pool controls include a maximum of two connections per warm function instance, bounded idle/connection timeouts, and TLS certificate verification. The shared handler retains a prepared-query interface that resembles the earlier D1/SQLite API; the active Vercel runtime injects the PostgreSQL adapter. This is a compatibility boundary to document and gradually simplify, not evidence of an active D1 production database.

The current main tree has no `app/admin` page route; it contains `public/admin/index.html` and related static admin assets, plus server-side admin API logic behind the catch-all API. Full authenticated end-to-end CMS acceptance remains unverified.

## 5. Database snapshot — read-only

Neon project: `billowing-snow-49569906`  
Database: `mghal_portfolio`  
PostgreSQL: 17  
Production/main branch: `br-morning-cherry-b9l25msz`  
Staging branch: `br-plain-thunder-b9zubygw`

| Read-only observation | Production main | Staging |
|---|---:|---:|
| Public base tables | 31 | 40 |
| `_mghal_migrations` rows | 13 | 22 |
| Latest migration ID | `0013_credentials_catalog_sync` | `0022_project_division_ownership_reconciliation` |

The staging branch is a child of the production main branch. Staging has nine additional migration records and nine additional public tables compared with production. The nine additional staging tables include `credly_skill_wallet`, `institutions`, `institution_people`, `institution_repositories`, `learning_progress`, `organizations`, `organization_repositories`, `profile_links`, and `resume_sections`.

The production ledger IDs are `0001` through `0013`; staging additionally records `0014` through `0022`. The migration ledger schema uses `id`, `checksum`, and `applied_at`.

No database write was made during this inspection.

## 6. Content data reconciliation
Read-only row counts and source-identity comparisons were captured for Production and Staging. Production has 21 project rows (19 published), 33 certificates (all 33 with verification URLs), 21 skills, one education row, two identity profiles, 53 technologies and 19 daily posts. Staging has 26 project rows (25 published, 19 portfolio-visible), the same 33 certificates (all with verification URLs and all with a new `source_key`), 39 skills, 84 Credly wallet entries, three learning-progress records, 12 resume sections, seven profile links, two organizations with ten repositories, and two institutions with three people and three repositories.

Production does not have a `source_key` column or the nine new catalog tables. The follower count differs by two (1,548 Production vs 1,546 Staging). Both environments have zero rows in `media`, `articles` and `achievements`. Full interpretation and rules are recorded in [data catalog reconciliation](../database/DATA_CATALOG_RECONCILIATION_2026-12-18.md). In particular, Staging `source_key` maps all 33 code credential IDs exactly; the 19 code project slugs and 19 Staging-visible project slugs differ by one item each (`fixtrack` code-only; `abdulmalik-erp` Staging-only visible). These are count-level observations only; no record content was changed.

## 7. Migration governance finding — P0

Current main contains two SQL directories:
- `mghal-backend/migrations/`: historical artifacts 0002–0006.
- `mghal-backend/postgres/`: PostgreSQL baseline 0001 and PostgreSQL migration artifacts 0006–0013.

Both directories contain a file named `0006_google_follower_identity.sql`, but the contents differ. The historical file uses SQLite-style timestamp defaults and has no PostgreSQL ledger reconciliation block; the PostgreSQL version uses PostgreSQL timestamp expressions and checks/inserts the migration ledger checksum. This is a real migration-source ambiguity.

The current documentation explicitly says a canonical checked-in runner/source sequence has not been established. The production ledger confirms 13 applied IDs; the presence of SQL files is not evidence that they were executed.

Absolute safeguards:
- Never replay `0001_initial.sql` against populated Production.
- Never use `prisma db push`.
- Never recreate Cloudflare D1.
- Never rewrite, rename, delete or replay applied migration artifacts.
- No Production migration without a separately reviewed diff, isolated test and explicit owner approval.

## 8. CI and deployment evidence

### GitHub Actions
The latest listed Next.js quality workflow for main HEAD `23854200...` is run [50125680935](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50125680935), which completed with failure. Its failing step was the bilingual content acceptance capture matrix. The log shows the official portrait image itself loaded (337×337), while a second deferred/hidden duplicate image had an empty source; the assertion treated that duplicate as a failure. This is test logic evidence, not proof that the primary portrait failed to load.

### Vercel
Vercel project observed: `mghalaosimi-web`.

The latest READY production-target deployment returned by Vercel was `dpl_6frNejou9QHMWyEpuThnJUSLGaAu`, commit `236fca5956be1687869b2891c0270fda3aa8ded9`, with the canonical alias `mghalaosimi-web.vercel.app`.

A later production-target deployment `dpl_45ySYhBMUcEE3BFddnaCwrFGW1aj` for commit `ed98c2f07d2f79ed985fdeba15a2868867087a82` is in ERROR state. Its build log reports a JavaScript syntax error in `scripts/test-organizations.mjs` at line 68. This failed deployment does not own the canonical production alias in the returned metadata.

The current main HEAD `23854200...` has Vercel status checks reporting a build-rate-limit failure. No successful deployment for that exact main HEAD was established in this snapshot. The official site and API were not successfully smoke-tested through the public web fetch path in this inspection; therefore live route readiness is UNVERIFIED here.

### Environment and secrets metadata
Vercel environment metadata was inspected with `decrypt=false`; no secret values were decrypted or recorded. Production has `DATABASE_URL`, Google client ID, auth-enabled flag, redirect URI and public site URL. No Production-scoped `GOOGLE_CLIENT_SECRET` entry was returned; the only client-secret entry is preview-scoped to `feat/google-backed-follow-header-cta`. The live public OAuth config endpoint returns `enabled=false`, so Google OAuth is not currently enabled by the Production API.

Vercel metadata flags several encrypted `DATABASE_URL` records, including Production and preview records, with `readable-secret`. This is a metadata security finding requiring account-owner review; no values were decrypted or read. The Render API preview service also has DB/bootstrap environment key names whose values and database scope were not accessed. See [environment and secrets inventory](../operations/ENVIRONMENT_AND_SECRETS_INVENTORY_2026-12-18.md).

### Render legacy infrastructure
A read-only Render inventory returned 23 services: 16 M.GH.AL/portfolio services, three DEBWAN LIVE services, two ALNASR previews and two academic-system services. Twenty-two are not suspended and one DEBWAN football web service is suspended. All 16 M.GH.AL services are configured for auto-deploy.

The `mghal-official` Render Static Site tracks `main`, auto-deploys, and has a live deployment on the exact current main SHA `23854200...`. A read-only fetch shows it serves the legacy static `public/index.html` experience and declares the Vercel domain as canonical. This is a second public deployment path, not the same Next.js App Router rendering path as Vercel.

The active `mghal-node-api-preview` Render service tracks `feat/node-postgres-backend-2026-11-08`; its environment variable names include `DATABASE_URL` and `OWNER_BOOTSTRAP_TOKEN` (values were not accessed). The target database scope is unknown and requires owner verification. DEBWAN LIVE also has active Render API/preview services. No Render service was modified, suspended or deleted. See [Render legacy infrastructure inventory](../operations/RENDER_LEGACY_INFRASTRUCTURE_INVENTORY_2026-12-18.md).

### Non-mutating production smoke tests
The official Vercel domain was fetched without submitting forms or mutating state:
- `GET /api/health` returned `status=ok`, `database=connected`.
- `GET /api/ready` returned `status=ready`, `database=connected`.
- `GET /api/admin/bootstrap/status` returned `available=false`, `ownerExists=true`, `rotationRequired=false`. No login, bootstrap or credential operation was attempted.
- Page content was successfully extracted for the homepage, About, projects, organizations, EduNivora, WAYNAH detail, credentials, credential detail, skills, research, labs, diaries and English projects.
- `/institutions` returned a 404 from the current canonical production alias, even though the route file exists in current main. This is a confirmed live mismatch; the exact cause has not been proven. It is consistent with the alias pointing to an earlier commit than current main.

No state-changing API was called.

### Important separation
- PR #163's Vercel check success is not a production deployment.
- A successful CI run on a non-main feature branch is not a main/production verification.
- A READY deployment on an earlier commit is not proof that current main is deployed.
- A database branch being READY is not proof that backup restoration has been tested.

### Quality remediation branch
A one-file test-only correction is prepared in [PR #165](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/165). It changes the homepage portrait assertion to require at least one successfully loaded image that references the approved official portrait asset, instead of requiring every hidden/deferred duplicate to be loaded. PR #165 has been marked Ready for Review; no GitHub Actions run has been returned for its head SHA, and Vercel reports build-rate-limit. It is not merged.

## 9. Phase 0 open gates

| Gate | Status | Evidence still required |
|---|---|---|
| Current main SHA | VERIFIED | SHA recorded above |
| Roadmap PR #163 | VERIFIED | Open, doc-only, no merge |
| Branch inventory | PARTIALLY VERIFIED | 172 non-main branches compared; a durable per-branch CSV and unique-diff classification still required |
| Open PR inventory | PARTIALLY VERIFIED | 25 records inspected; full per-PR patch/CI/dependency matrix still required |
| Route/API inventory | PARTIALLY VERIFIED | App Router file inventory captured; all API subroutes, middleware, redirects and static route behavior remain |
| Database tables and ledger | VERIFIED | Read-only counts and full migration IDs captured |
| Schema data dictionary | PARTIALLY VERIFIED | [Live schema dictionary](../database/SCHEMA_DICTIONARY_2026-12-18.md) generated from read-only catalogs: Production 31 tables / 239 columns / 100 constraints / 73 indexes; Staging 40 tables / 416 columns / 139 constraints / 92 indexes. Sensitivity, retention and public/private classifications still require review |
| Migration source reconciliation | PARTIALLY VERIFIED | Duplicate 0006 confirmed; all SQL file checksums/source mappings still required |
| Admin owner readiness | PARTIALLY VERIFIED | Safe bootstrap status confirms an owner exists and rotation is not required; actual login/owner recovery acceptance remains untested |
| Vercel production commit | PARTIALLY VERIFIED | Alias metadata identifies commit 236fca; read-only health/readiness passed, but /institutions returned 404 and current main is not confirmed deployed. Render mghal-official serves main through a legacy static entry point |
| GitHub CI baseline | VERIFIED AS FAILING; REMEDIATION DRAFTED | Run 50125680935 and exact failing step captured; one-file correction proposed in PR #165, pending its own CI evidence |
| Backup and restore drill | NOT VERIFIED | Isolated restore and data/application validation |
| Accessibility baseline | PARTIALLY VERIFIED | Browser evidence exists in older PRs; current main full audit required |
| Performance baseline | NOT VERIFIED | Current Core Web Vitals and route-level measurements |
| SEO/Search Console | NOT VERIFIED | Current sitemap fetch, metadata checks and owner-authorized Search Console state |

## 10. Actions explicitly not performed

- No merge of PR #163 or any other PR.
- No Production deployment or promotion.
- No Production database migration or write.
- No D1 recreation.
- No Render infrastructure action.
- No secret or environment-variable modification.
- No branch deletion/reset.
- No account or collaborator permission changes.

## 11. Next Phase 0 actions

1. Persist the full branch comparison data as a machine-readable reconciliation artifact.
2. Produce the per-PR dependency/patch/check disposition register.
3. Complete route/API/middleware/admin inventory.
4. Generate a read-only PostgreSQL data dictionary for both main and staging.
5. Reconcile every migration file and checksum against the live ledger.
6. Establish current production deployment and live smoke evidence using an approved browser path.
7. Verify admin-owner readiness without exposing credentials.
8. Document backup capabilities and perform an isolated restore rehearsal only with the required approval.
9. Publish the Phase 0 acceptance report and obtain owner review before Phase 1 implementation work.

**Phase 0 exit status: OPEN.**

## 12. Supplemental verification — 2026-12-18

The Production and Staging migration ledgers were queried again using read-only SELECT statements. Results remained 13 rows in Production through `0013_credentials_catalog_sync`, and 22 rows in Staging through `0022_project_division_ownership_reconciliation`. Both ledgers record migration 0006 with checksum `postgres-google-follower-identity-v1-2026-11-11`.

The duplicate-name migration finding is now more precise: the two 0006 files are different cross-engine artifacts, not identical duplicates. The historical `mghal-backend/migrations/` version is SQLite-style; the `mghal-backend/postgres/` version is PostgreSQL-specific and its embedded checksum guard agrees with the live ledger. The source files were not changed and neither was replayed.

A check of current backend package scripts and both migration READMEs did not identify a canonical checked-in migration runner. The migration source/runner gate therefore remains PARTIALLY VERIFIED and OPEN. A full operational-script and workflow trace plus immutable source-to-ledger manifest is still required.

The exact head SHA of PR #164 at this check was `d2159c6b7dd8aa9b2f3a17ee8e0be0232155e3eb`. GitHub Actions returned no workflow run for that exact SHA/event; the only combined status was a failing Vercel check reporting the deployment rate limit. This is not a passing CI result. PR #164 remains draft and unmerged.

No Production/Staging database writes, migration execution, merge, deployment, environment change or infrastructure action occurred.


## 13. Branch and PR inventory refresh

Current GitHub API state: 175 branches (174 non-main) and 25 open PRs. The original branch comparison covered 172 non-main refs; the two Phase 0 branches have now been separately compared with main and are ahead-only (PR #164: 72 commits / 18 files; PR #165: 1 commit / 1 file). A complete current PR-by-PR disposition table was added to the PR register. No branch or PR was deleted, rewritten, merged or deployed.


## 14. CI trigger and portrait acceptance gate

The Next.js quality workflow targets PRs into main and includes the portrait/content acceptance script, but it has no manual workflow_dispatch trigger. PR #165 targets main yet no Actions run exists for its exact head SHA; the Vercel check remains build-rate-limited. The portrait fix is therefore untested and Phase 0 cannot close this gate based on source review alone.


## 15. Live CI refresh — 2026-12-18 22:52 +03

A fresh GitHub Actions query for the exact current PR #164 head, `6a7fde21e26e10dc1fc5250a677f33848e3da296`, now returns workflow run [50375731627](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50375731627), run number 1852. This supersedes the earlier statement in sections 12 and 14 that no run existed for that exact head at the prior check.

At the latest job snapshot, the `validate` job was still IN PROGRESS. The following completed successfully: dependency installation/audit, credential/profile/design/PWA audits, API runtime/security-header/structured-data tests, SEO/sitemap/URL/navigation/search tests, backend dependency audit, lint, TypeScript typecheck and Next.js production build. Certificate browser captures were in progress; later responsive captures, the bilingual content matrix and artifact uploads had not yet run. Therefore this is encouraging partial CI evidence, **not a passing workflow**.

PR #165 remains on exact head `63d855dd47470d8a26f559a970739dbffdc10451`; a fresh query still returns no Actions run for that exact PR head. Both PR #164 and PR #165 currently show a Vercel check failure caused by the provider's deployment-rate limit. This Vercel status is separate from GitHub Actions and does not negate or replace the in-progress GitHub workflow.

No CI was bypassed, no workflow definition was changed, and no merge, deployment, database write, secret change or infrastructure mutation occurred during this refresh. Phase 0 remains OPEN until the complete required checks and artifacts are available and the remaining non-CI exit gates are satisfied.


## 13. Follow-up provider audit — 2026-12-18

This section records read-only checks performed after the initial Phase 0 snapshot. It does not rewrite the historical baseline above.

### Vercel environment metadata

- The Vercel project environment inventory was read with decryption disabled.
- `MGHAL_API_BASE` exists only in the Development target and points to the legacy `mghal-node-api-preview.onrender.com` service.
- A source search of the current default branch found no active application-code reference to `MGHAL_API_BASE`; matches are in historical documentation and audit records.
- No Production `MGHAL_API_BASE` variable was returned.
- `ALLOWED_ORIGINS` is not currently listed as a configured Vercel environment variable. The current API handler therefore falls back to its source default, which permits the canonical Vercel public origin only. The independent admin host must be added as one exact HTTPS origin after its final hostname is deployed; no wildcard is permitted.
- No environment variable was changed and no secret value was decrypted.

### Vercel deployment evidence

- The canonical alias `mghalaosimi-web.vercel.app` is attached to a READY Production deployment serving commit `236fca5956be1687869b2891c0270fda3aa8ded9` (deployment `dpl_6frNejou9QHMWyEpuThnJUSLGaAu`).
- The later Production-target deployment for main commit `ed98c2f07d2f79ed985fdeba15a2868867087a82` is ERROR; Vercel reports `npm run build` exited with code 1 (`syntax_error`).
- PR #166 currently has a Vercel check failure whose target indicates a build-rate-limit restriction. No GitHub Actions workflow run was returned for its current head commit during this check; the static/CORS tests are therefore not reported as executed by CI yet.
- No Vercel deployment was created, promoted, or changed during this audit.

### Render service inventory

A read-only inventory of the connected Render workspace returned 15 unsuspended services linked to `mghalaosimi-web/mghalaosimi-web`. All 15 currently have automatic deploys enabled. They include historical preview services, the legacy static `mghal-official` service on the `main` branch, and the old `mghal-node-api-preview` service. The workspace also contains a separate `mghal-digital-os` service linked to a different repository; it is not part of the 15-service repository inventory.

Other workspace services for DEBWAN LIVE, Al-Nasr previews and scheduling systems were identified as separate products and were not included in the M.GH.AL retirement scope.

The current repository source does not use the Render API URL for its Vercel-native production API path. However, external traffic, DNS references, historical consumers and rollback dependencies for the Render service URLs have not been exhaustively verified. No Render service was suspended, deleted or modified. Retire the 15 repository services only after the Vercel production path, public domain, independent admin host and required rollback checks are accepted.

### Cloudflare account capability

- The connected Cloudflare account is accessible.
- Its existing Workers subdomain is `m-gh-alaosimi`, so a free `*.workers.dev` address can be used without registering a custom domain.
- The account currently has no custom DNS zones.
- No Worker, Pages project, D1 database, or other Cloudflare data resource was created during this audit.

### Owner-approved administration hosting change

On 2026-12-18, the owner approved an independent static-only administration host. The public website and Node.js API remain on Vercel, and Neon PostgreSQL remains the only application database. The Worker is limited to serving static admin assets and security headers; it must not host API routes or bind to D1/KV/R2. Implementation is tracked in PR #166 and remains unmerged/un deployed pending build, security and browser acceptance.
