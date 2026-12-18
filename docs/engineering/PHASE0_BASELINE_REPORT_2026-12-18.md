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


## 16. Phase 0 current-state refresh — 2026-12-18

This section supersedes earlier statements in this report where the same resources were described as pending or unmerged. Historical observations remain preserved above.

### 16.1 Repository, branches and PRs

- Current main head observed: 05c61ffa03c70fd621fda14bfe410cd6f956010e — docs(admin): record Cloudflare admin deployment and CORS cutover.
- Current branch search returned 177 refs including main (176 non-main). The earlier inventory had 172 non-main branches; the four later-created refs were compared individually against current main:
  - Phase 0 evidence branch: 2d2d893d90773ac3172a43ab405cbc064861ff34, 93 ahead / 2 behind, 18 changed files.
  - Portrait assertion branch: 63d855dd47470d8a26f559a970739dbffdc10451, 1 ahead / 2 behind, one changed file.
  - Isolated Phase 2 branch: 8db6f2e4aa79121809da5559b10c9f2aafc749a4, 4 ahead / 2 behind, four documentation/governance files. It remains unaccepted and must not be merged or treated as completed Phase 2 work.
  - Admin static-host branch: 261fe01f3182ca2b9131589423b74e878dc7a0a5, 19 ahead / 2 behind, seven changed files; its PR has since merged as #166.
- The catalog-unification branch is 1da6a7025169141ba2481f000845a1060bbe07c4, 107 ahead / 2 behind and 55 changed files. It contains application/API changes as well as migrations 0014–0022; no open PR was found for it. It remains isolated.
- Fresh open-PR search returned 29 open PRs. PR #163 remains open and unmerged; PR #164 remains draft; PR #165 remains open and unmerged.
- Correction to the earlier PR #166 status: PR #166 merged at 2026-12-18 20:07:34Z as merge commit a4d2f473c10d1e1c9cd21a44b5e5e4efd01f71b1. Follow-up documentation commit 05c61ffa03c70fd621fda14bfe410cd6f956010e was committed shortly afterward. The earlier statement that #166 was still unmerged is historical and no longer current.

### 16.2 Database migration ledger and exact source evidence

Read-only SELECTs were rerun against Production branch br-morning-cherry-b9l25msz and Staging branch br-plain-thunder-b9zubygw in project billowing-snow-49569906.

- Production: 13 rows through 0013_credentials_catalog_sync.
- Staging: 22 rows through 0022_project_division_ownership_reconciliation.
- The first 13 rows have identical IDs, checksum labels and applied timestamps in both databases. Staging alone has nine additional rows, 0014–0022.
- The checksum labels stored in the ledger are migration identifiers/labels, not byte-level SHA-256 digests. SHA-256 values below were independently computed from the exact UTF-8 contents of the source artifact. The SHA-256 implementation was checked against the standard SHA-256 digest for abc.

| ID | Database(s) and applied_at (UTC) | Ledger checksum label | Source artifact and computed SHA-256 | Assessment |
|---|---|---|---|---|
| 0001_core_platform | Both · 2026-10-31 21:46:33.154Z | reviewed-schema-v1-2026-11-01 | postgres/0001_initial.sql · 17d49d0debf56ca5cab2cf9df9dfe52f2d6af69d1760b9a0bc7f3e54650e5208 | Baseline candidate only; exact artifact actually used to create the live schema is not proven. |
| 0002_admin_permissions | Both · 2026-11-01 20:39:26.642Z | reviewed-permissions-v1-2026-11-01 | migrations/0002_admin_permissions.sql · 19e647d94c7c32b72244586db978792fb186c3253432de49e23660613337829e | Historical migration lineage; no exact PostgreSQL applied artifact established. |
| 0003_project_localization | Both · 2026-11-01 21:07:58.299Z | project-localization-v1-2026-11-02 | migrations/0003_project_localization.sql · 736402fc36bf0952a0635c91a931bcc9c9a52672cd8638c7354437630e245e5c | Historical migration lineage; no exact PostgreSQL applied artifact established. |
| 0004_d1_media_storage | Both · 2026-11-04 22:43:33.573Z | d1-media-storage-v1-2026-11-04 | migrations/0004_d1_media_storage.sql · 220ce65c143f10aa83af9c7764041398376cadb9563304dd14c4470f49bae986 | Historical D1 SQL uses BLOB; it is not a PostgreSQL migration artifact. |
| 0005_technology_visibility | Both · 2026-11-04 22:43:33.573Z | technology-visibility-v1-2026-11-04 | migrations/0005_technology_visibility.sql · 50425e990c0aadc7b80f2a526787167f457a6a82691fdc3874a3c1cfe6b4b80e | Historical migration lineage; no exact PostgreSQL applied artifact established. |
| 0006_google_follower_identity | Both · 2026-11-21 19:05:09.711Z | postgres-google-follower-identity-v1-2026-11-11 | postgres/0006_google_follower_identity.sql · 4e63cc784ba798156fd18ed23eed889718467c127931b0110b6c4080585703ba | Ledger label matches the PostgreSQL artifact. The separate legacy file has SHA-256 62890995326f963d874ee5dbf0ccfbb5e0efcd3c741010ae11e57bc3f428d0ec; it is not byte-identical and is not the PostgreSQL source. |
| 0007_rate_limit_retention | Both · 2026-11-21 19:05:09.711Z | postgres-rate-limit-retention-v1-2026-11-20 | postgres/0007_rate_limit_retention.sql · 3a4c176a969ad7ea460f17fbc572e899a00d8506278a943ba4f7bead383b4289 | PostgreSQL source and checksum label match. |
| 0008_contact_messages | Both · 2026-11-21 20:12:42.332Z | postgres-contact-messages-v2-2026-11-21 | postgres/0008_contact_messages.sql · dc7751373c0395dd7913346f8a8a305c263504994351f8d2127f1b94de4ab2a0 | PostgreSQL source contains the v2 checksum label. |
| 0009_contact_inbox_permissions | Both · 2026-11-21 20:22:38.175Z | postgres-contact-permissions-v1-2026-11-21 | postgres/0009_contact_inbox_permissions.sql · 8b873c3d04329aee19b74c58b2c7d4f480a5e6f2d2d80f18c380f8e1bb363ce3 | PostgreSQL source and checksum label match. |
| 0010_daily_posts | Both · 2026-12-04 22:39:01.046Z | postgres-daily-posts-v1-2026-12-03 | postgres/0010_daily_posts.sql · 29ec311188256d546948e898b03e6f24012640fe2db9af9926f6aecb8c4b3bd9 | PostgreSQL source and checksum label match. |
| 0011_daily_posts_media_reels | Both · 2026-12-04 22:39:21.165Z | postgres-daily-posts-media-reels-v1-2026-12-04 | postgres/0011_daily_posts_media_reels.sql · dfed9b47e390d0388ca48bbb22ffc4294db9ba44a37b4300d45b25b4995b168d | PostgreSQL source and checksum label match. |
| 0012_project_stories_follows | Both · 2026-12-04 22:39:42.643Z | postgres-project-stories-follows-v1-2026-12-05 | postgres/0012_project_stories_follows.sql · 26950c89227609948012008c0381cd2147b8abc2f1d884254e3fe00630913e2d | PostgreSQL source and checksum label match. |
| 0013_credentials_catalog_sync | Both · 2026-12-17 02:45:16.465Z | postgres-credentials-catalog-sync-v1-2026-12-17 | postgres/0013_credentials_catalog_sync.sql · b6a99ec9f38719e89d9ac7b1b595326dc22ce64dcfda9d9dc4dbfde5250c52f2 | PostgreSQL source and checksum label match. |
| 0014_public_catalog_normalization | Staging only · 2026-12-18 16:21:01.810Z | postgres-public-catalog-normalization-v1-2026-12-18 | Catalog branch postgres/0014_public_catalog_normalization.sql · dcdb7e3e5e52234b17f63ff6763de58931882f11302aa29fdf7a29a84521c455 | Source exists only on the divergent catalog branch. |
| 0015_public_catalog_seed | Staging only · 2026-12-18 16:24:40.343Z | postgres-public-catalog-seed-v1-2026-12-18 | Catalog branch postgres/0015_public_catalog_seed.sql · 8c0cadded0bdb5c6f23be7d4cc851da05b923dd1e10e212f7dcadffe86815c24 | Source exists only on the divergent catalog branch. |
| 0016_portfolio_project_visibility | Staging only · 2026-12-18 16:25:28.593Z | postgres-portfolio-project-visibility-v1-2026-12-18 | Catalog branch postgres/0016_portfolio_project_visibility.sql · 1b30c0ac89854783df3ddc57597113af647ed3efc8c8c51ec64573036c649604 | Source exists only on the divergent catalog branch. |
| 0017_credential_source_and_learning_progress | Staging only · 2026-12-18 16:26:48.442Z | postgres-credential-source-learning-progress-v1-2026-12-18 | Catalog branch postgres/0017_credential_source_and_learning_progress.sql · 2493e5b0dc8da06b4b2d97c40d127d5293ca07ceaf62a77c6b7fa409f9f230f4 | Source exists only on the divergent catalog branch. |
| 0018_credentials_and_learning_progress_seed | Staging only · 2026-12-18 16:27:10.309Z | postgres-credentials-progress-seed-v1-2026-12-18 | Catalog branch postgres/0018_credentials_and_learning_progress_seed.sql · cbd690479ab1ee66894ba920f904e940034c8d4539fb6ce2d4f5ad4e3af3f4f3 | Source exists only on the divergent catalog branch. |
| 0019_project_localized_display_copy | Staging only · 2026-12-18 16:27:47.288Z | postgres-project-localized-display-copy-v1-2026-12-18 | Catalog branch postgres/0019_project_localized_display_copy.sql · 287b4fdba2bccdab6e137f4f7ea68033990cf42da45ef33e76adb01ad0a142a4 | Source exists only on the divergent catalog branch. |
| 0020_identity_and_institution_location | Staging only · 2026-12-18 16:34:21.947Z | postgres-identity-institution-location-v1-2026-12-18 | Catalog branch postgres/0020_identity_and_institution_location.sql · 00f7a468c3dc10b06afdb9397a4e6c1a02d4433e6bbfbec7fbd120ee0efbcecf | Source exists only on the divergent catalog branch. |
| 0021_unified_skill_catalog | Staging only · 2026-12-18 16:35:12.113Z | postgres-unified-skill-catalog-v1-2026-12-18 | Catalog branch postgres/0021_unified_skill_catalog.sql · 3ad3e73e95a139187c4fa67c16444413a4774068adb647577256ee30f2897d87 | Source exists only on the divergent catalog branch. |
| 0022_project_division_ownership_reconciliation | Staging only · 2026-12-18 17:41:00.814Z | postgres-project-ownership-reconciliation-v1-2026-12-18 | Catalog branch postgres/0022_project_division_ownership_reconciliation.sql · 15a6419cd725db21349dc8fb4e081546c8da5e8ae676723132e7902adda63d32 | Source exists only on the divergent catalog branch. |

Additional migration findings:

- The current PostgreSQL public.media.blob_data column is bytea in both live databases, and postgres/0001_initial.sql already defines it as BYTEA. The historical 0004 D1 artifact uses BLOB; its ledger row is not proof that this D1 SQL was executed against PostgreSQL.
- The connected Cloudflare account's D1 database list currently returns zero databases. No D1 database was created or changed.
- Root and backend package.json scripts contain no migration command. The quality workflow contains no migration execution step. The active API handler/runtime contain no migration runner or DDL path. The historical migrations README explicitly says that directory is not a deployment mechanism; the PostgreSQL README describes reviewed manual migration steps.
- Therefore the actual runner/operator sequence that produced the historical ledger rows remains unproven. The immutable migration manifest is not complete.
- No restore drill evidence was found. No migration was applied, no ledger row was changed, and no database write was performed in this refresh.

### 16.3 Current CI evidence

- PR #164 head 2d2d893d90773ac3172a43ab405cbc064861ff34 has workflow run 50376435533; it completed with failure at scripts/capture-content-matrix.mjs:71. The official portrait asset was loaded; a separate deferred duplicate image with empty src caused the assertion failure.
- PR #165 head 63d855dd47470d8a26f559a970739dbffdc10451 has no GitHub Actions workflow run returned for the commit, including an unfiltered commit-run lookup. Its only combined status is the Vercel provider build-rate-limit failure. The test assertion patch is not yet proven by CI.
- Current main commit 05c61ffa03c70fd621fda14bfe410cd6f956010e has run 50378595655, which failed during checkout before tests started because GitHub returned connection errors/HTTP 503. This is an infrastructure fetch failure, not an application test failure.
- The comprehensive Phase 0 suite has not produced a passing baseline result. Do not claim Phase 0 acceptance or repeat the entire suite simply because another phase begins.

### 16.4 Vercel and independent admin host

- Production Vercel deployment dpl_HvtZSV3rwaSTVSWPxQNGXSjhuU9c is READY and owns the official alias mghalaosimi-web.vercel.app; it is a redeployment of source commit 236fca5956be1687869b2891c0270fda3aa8ded9, not the current main documentation commit 05c61ffa03c70fd621fda14bfe410cd6f956010e.
- Read-only /api/health and /api/ready checks both returned HTTP 200 with database connected.
- Cloudflare API read confirms Worker mghal-admin exists with an ASSETS binding, assets present, workers.dev enabled and preview URLs disabled. The D1 database list is empty.
- The merged #166 follow-up documentation records the exact Worker origin in Vercel Production ALLOWED_ORIGINS and a READY Vercel redeployment. The environment value itself was not read or exposed during this audit.
- Browser-level checks of the Worker root, inbox and API-path rejection remain unverified in this refresh.
- Live route checks returned HTTP 200 for /, /about, /credentials, /projects, /research, and /diaries; /institutions returned 404. The app/institutions/page.tsx route exists on current main, so this is consistent with production running an older source commit rather than proof that the route is absent from main.

### 16.5 Search Console and route contract

- Search Console property: https://mghalaosimi-web.vercel.app/, owner permission.
- Sitemap /sitemap.xml: last submitted 2026-11-20, last downloaded 2026-12-14, 95 web URLs and 20 image URLs submitted, zero warnings/errors; the sitemap response reports zero indexed for both content types.
- Direct URL inspection nevertheless returns PASS / Submitted and indexed for the homepage, About, Credentials, Projects, Research and Diaries. This is a source-report discrepancy; do not interpret the sitemap's zero-indexed field as proof that no pages are indexed.
- Finalized Web performance for 2026-11-20 through 2026-12-15: 107 impressions, 17 clicks, CTR 15.89%, average position 7.94; 38 page rows were returned. Google anonymizes rare queries.
- /profile is currently a redirect with Google-selected canonical /. /certificates is a redirect with Google-selected canonical /credentials.
- A route-contract defect remains in certificate detail pages: live /credentials/cisco-04 and /certificates/cisco-04 both return 200 and both declare canonical /certificates/cisco-04. The main source app/credentials/[slug]/page.tsx also constructs canonical paths under /certificates/. This conflicts with the intended /credentials canonical route contract and must be resolved in the planned route/SEO workstream, not by an untracked Phase 0 patch.
- Google currently reports /institutions as URL unknown to Google, consistent with the live 404 noted above.
- Legacy /education and /skills.html resolve to clean canonical routes; /profile and /certificates resolve to their intended redirects.

### 16.6 Phase 0 closure status

Phase 0 remains OPEN. Closure is blocked by: (1) the baseline CI acceptance result and proof of the PR #165 assertion fix; (2) the untraceable 0001–0005 execution lineage and absence of a verified migration runner/source sequence; (3) the incomplete immutable migration manifest; (4) the missing restore drill; (5) the Production/Staging divergence at 0014–0022, whose source exists only on a divergent branch; (6) the sitemap/indexing report discrepancy and certificate-detail canonical defect; and (7) browser acceptance of the independent admin host. No Phase 1 or Phase 2 implementation is authorized by this report update.


## 17. Additional Phase 0 verification — database drift, recovery evidence and admin host

### 17.1 Production versus Staging schema drift

A read-only Neon schema comparison was run on 2026-12-18 using Staging branch br-plain-thunder-b9zubygw against Production branch br-morning-cherry-b9l25msz, database mghal_portfolio.

The schema diff confirms that Staging is not merely nine migrations ahead in its ledger; it has substantial structural additions:

- New tables: credly_skill_wallet, institution_people, institution_repositories, institutions, learning_progress, organization_repositories, organizations, profile_links, and resume_sections.
- New project catalog columns: readme_url, repository owner/name, category fields, stack_json, division, evidence_level, ownership_type, is_visible_in_portfolio, labels and status labels.
- New credential columns: localized title/issuer/description, badge/source/preview URLs, tags, badge skills, provider/source keys and display dates; plus a unique partial index on source_key.
- Additional localized columns in achievements and education, profile alternate names/avatar URL, and skill display/evidence fields.
- New foreign keys from education to institutions, institution people/repositories to institutions, and organization repositories to organizations/projects; plus related primary/unique keys and indexes.
- Staging grants the application runtime CRUD permissions on the new catalog tables.

Staging branch metadata confirms it was created from Production at parent timestamp 2026-12-18T16:16:50Z; it is currently a child branch and remains unprotected. Production remains the default/primary branch. This comparison is evidence only: no schema changes were made.

### 17.2 Backup and restore evidence

- Neon project snapshot inventory returned exactly one manual snapshot: pre-social-migrations-2026-12-05, created 2026-12-04T22:38:24Z, sourced from Production branch br-morning-cherry-b9l25msz.
- Snapshot schedule query returned no automatic snapshot schedule for either Production or Staging.
- No restore drill, restore operation, or recovery acceptance evidence was found in the current project operation inventory. No restore was attempted.
- The snapshot is a historical point-in-time artifact; it is not evidence that a restore has been successfully tested or that it covers the current catalog state.

### 17.3 Migration telemetry limitation

A read-only structured-log search for _mghal_migrations on both Production and Staging over the most recent seven days returned no matching PostgreSQL endpoint log records. This does not prove that migrations were never run; it means database logs do not provide an execution trace for the queried interval. The historical operator/runner sequence remains unresolved.

### 17.4 Admin static host — public unauthenticated surface

Read-only fetch of https://mghal-admin.m-gh-alaosimi.workers.dev/ returned the Arabic admin entry page, title إدارة M.GH.AL, and metadata noindex,nofollow,noarchive. The page instructs the owner to use the approved account and enter the Worker secret OWNER_BOOTSTRAP_TOKEN; no secret value was read or requested.

Requests to /api, /api/health, and /login on the Worker origin returned HTTP 404. The Worker source rejects /api paths and delegates only static assets to the ASSETS binding. This supports the static-only boundary at the unauthenticated HTTP surface. It does not prove authenticated login, admin API connectivity, CORS behavior in a browser, RBAC, CRUD, or audit-log behavior; those acceptance checks remain open.

### 17.5 Current portrait-matrix CI result

PR #164 is now at head 9b3ccaeca8653b71fba09debcc9f87086cb3141a. Its latest run 50379952727 completed with failure at scripts/capture-content-matrix.mjs:71. The failure is still the same duplicate portrait assertion: one image is the approved official portrait and is loaded at 337×337; a second deferred duplicate with the same alt text has an empty src and zero dimensions.

PR #165 remains open at 63d855dd47470d8a26f559a970739dbffdc10451. Its patch changes the assertion to require at least one successfully loaded image whose source contains mghal-official-portrait-2026.png, which matches the observed DOM. However, there is still no GitHub Actions run on the exact PR #165 head, and PR #164 does not contain that patch. The fix therefore remains unverified and the Phase 0 comprehensive baseline is not green.


### 17.6 Phase 0 test-harness correction applied on the evidence branch

The Phase 0 branch now contains commit 4ad36be58e7e17a4d322321c816d678003891336. It applies the same narrowly scoped assertion correction as PR #165: require at least one loaded homepage image whose source is the approved official portrait, rather than requiring every same-alt image (including deferred duplicates) to be loaded. The application code and production deployment were not changed.

After the commit, PR #164 remained draft/open and the GitHub workflow-run lookup returned no run for exact head 4ad36be58e7e17a4d322321c816d678003891336. The correction is implemented but not verified by CI. No claim of a green baseline is made. Do not mark Phase 0 complete or advance to Phase 1 until the exact test evidence and remaining exit-gate items are resolved.
