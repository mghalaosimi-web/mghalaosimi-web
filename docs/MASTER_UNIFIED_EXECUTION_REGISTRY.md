# M.GH.AL — Master Unified Engineering Execution Registry

**Snapshot:** 2026-12-25 (UTC)  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Baseline:** `main` at `ffef37e7eecaadfb60c675d5ed00c9c12e57bd66`  
**Production target:** https://mghalaosimi-web.vercel.app  
**Authority:** `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` v2.0.0 (PR #163)  
**Status:** ACTIVE — discovery baseline recorded; execution and production acceptance remain open.

> This registry reconciles the currently discoverable work without replacing the governing roadmap. Status is evidence-based. A design, source file, merged commit, isolated test, or preview is not equivalent to production verification. The separate Cloudflare Admin Worker, DNS, production database mutation, secret management, and paid resources are outside this execution scope.

## 1. Baseline and operating constraints

- GitHub repository access verified; repository is public, default branch `main`, connected identity has admin/push permissions.
- Recursive Git tree inspected: **819 tracked files** at baseline SHA above.
- Root package is Next.js; package scripts include a long sequential build/acceptance chain, backend lint, TypeScript, and Node API tests.
- Existing code and records include both the newer Next.js/Neon architecture and historical Cloudflare/D1/legacy release evidence. Historical D1 documents are not authorization to introduce or use D1.
- Current main quality run `51672575712` on baseline SHA concluded **failure**. Its failed job must be inspected before release.
- PR #220 (`3ee6cfc76eefa995ca670b3722d3c734c41fec7d`) was squash-merged; merge commit `883b7f7703c081b34eaa26dd0d1334552b9b0234`. Its two PR-head checks succeeded; post-merge main run `51681127469` was still in progress at the latest inspection, so mainline/production acceptance is not established.
- PRs #214 and #216 are closed documentation/contract foundations. Neither establishes a production shared-cache/invalidation system.
- No actual delegated multi-agent runtime or isolated worktree facility was established in this execution environment. Workstreams below are logical ownership boundaries, not claims of independently running agents.
- The GitHub connector permits repository file/branch/PR operations, but this environment has not established a local checkout, package manager runtime, browser, or Playwright process. Do not report local tests as run.

## 2. Status vocabulary

| Status | Meaning |
|---|---|
| NOT_STARTED | No implementation evidence found. |
| IN_PROGRESS | Partial implementation or incomplete validation exists. |
| IMPLEMENTED | Source change exists; acceptance not yet fully verified. |
| VERIFIED | Acceptance evidence exists for the exact source/environment and scope. |
| BLOCKED | A named external permission, boundary, or prerequisite prevents safe completion. |
| SUPERSEDED | Replaced by a newer authoritative requirement; historical record retained. |

A task may have implementation and validation status separately. Production verification is always a separate acceptance dimension.

## 3. Workstream ownership

| Workstream | Responsibility | Files / evidence boundary |
|---|---|---|
| WS-01 Program integration | Reconcile roadmap, dependencies, PRs, issues, status and release gates | Roadmaps, registers, GitHub PR/issue metadata |
| WS-02 Public rendering / Static-First | Route rendering, locale, cookies, SSG/ISR, public read models and safe CDN caching | `app/`, `lib/`, `middleware.ts`, public cache tests and docs |
| WS-03 Backend / data integrity | API contracts, PostgreSQL/Neon access, migrations, indexes, data lifecycle | `mghal-backend/`, `migrations/`, database records; no production writes |
| WS-04 Public UX / design | Public routes, responsive UI, design tokens, RTL/LTR, themes and interaction | Public `app/`, `components/`, `public/`, visual acceptance |
| WS-05 Security / privacy | AuthZ, sessions, ownership, public projections, secrets and cache isolation | Backend security modules, public API and security tests; admin Worker excluded |
| WS-06 QA / performance / accessibility | CI, Playwright, unit/integration tests, axe, responsive, SEO and Core Web Vitals | `scripts/`, `.github/workflows/`, artifacts and production measurements |
| WS-07 Release / operations | CI/CD, controlled deployment, monitoring, rollback and smoke checks | GitHub Actions, Vercel public deployment evidence; no DNS/admin changes |

These are execution ownership labels only. No delegated agents are claimed.

## 4. Unified task registry

### Foundations, architecture and governance

| ID | Requirement | Source of truth / provenance | Depends on | Owner | Status | Acceptance evidence / remaining work |
|---|---|---|---|---|---|---|
| MGH-FND-001 | Preserve one governing roadmap and authority hierarchy | `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` | — | WS-01 | VERIFIED (authority) | Roadmap v2.0.0 states authority; PR #163 merge reference. Reconcile subordinate records without replacing it. |
| MGH-FND-002 | Inventory every plan, register, audit, backlog, workflow and open PR | Recursive Git tree; inventory §5 | — | WS-01 | IN_PROGRESS | 819 tracked files inspected; relevant documentation catalog recorded below. Full issue/PR/branch history and TODO scan remain. |
| MGH-FND-003 | Unified requirements and canonical domain model | `docs/architecture/UNIFIED_PRODUCT_REQUIREMENTS_AND_DOMAIN_MODEL_2026-12-18.md` | FND-001 | WS-01 / WS-03 | IN_PROGRESS | Specification exists; verify every domain against current source/schema and roadmap phases. |
| MGH-FND-004 | Single task registry with dependencies and evidence | This document | FND-002 | WS-01 | IN_PROGRESS | Initial registry created; expand IDs and update after each verified execution slice. |
| MGH-FND-005 | Git governance, branch protection, required checks and PR policy | `ENGINEERING_STANDARDS.md`, `.github/workflows/**` | — | WS-01 / WS-07 | IN_PROGRESS | Workflow source exists. Branch protection/ruleset read, required-check audit and exact-main green run remain. |
| MGH-FND-006 | Resolve mainline CI failure | Workflow run #51672575712 | FND-005 | WS-06 / WS-07 | BLOCKED pending log inspection | Inspect failed job/step and compare with passing PR #220 run; fix root cause, add regression coverage and rerun exact main candidate. |
| MGH-FND-007 | Reconcile open PRs, stale branches, duplicates and superseded work | GitHub open PR inventory | FND-002 | WS-01 | IN_PROGRESS | 30 open PRs surfaced in current search (including #220 and older draft work); review each diff and dependency before closure/merge. |
| MGH-FND-008 | Keep changes reversible and scoped; preserve original history | Roadmap and release standards | — | All | VERIFIED (policy) | Use focused branch/PR, no force-push, no unrelated branch overwrite. |

### Database, backend and data lifecycle

| ID | Requirement | Source of truth / provenance | Depends on | Owner | Status | Acceptance evidence / remaining work |
|---|---|---|---|---|---|---|
| MGH-DB-001 | Neon PostgreSQL is authoritative; no D1/provider switch | Roadmap; `docs/VERCEL_NEON_ARCHITECTURE.md`; database registers | FND-003 | WS-03 | IN_PROGRESS | Verify runtime configuration and all active DB adapters. Historical D1 evidence is legacy only. |
| MGH-DB-002 | Migration manifest, provenance, checksum and safe runner | `docs/database/migration-source-manifest-2026-12-19.md`; `docs/database/migration-status.md` | DB-001 | WS-03 | IN_PROGRESS | Review migration lineage and validation/prod divergence; no production migration in this mission without backup and approved rollback. |
| MGH-DB-003 | Schema, relation, index and constraint integrity | `docs/database/PRODUCTION_DATA_DICTIONARY_2026-12-20.md`; `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md` | DB-001 | WS-03 | IN_PROGRESS | Existing read-only snapshots; update with source-current checks and safe query-plan tests. |
| MGH-DB-004 | Transaction boundaries, query efficiency and N+1 audit | `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md`; backend source | DB-003 | WS-03 | IN_PROGRESS | Diary query-plan audit exists; audit all domains and instrument latency without exposing data. |
| MGH-DB-005 | Backup, restore and rollback drill | Foundations register; migration records | DB-002 | WS-03 / WS-07 | BLOCKED pending authorized safe environment | Backup branches are documented; a restore drill is not evidenced. Perform only in isolated validation branch/environment. |
| MGH-API-001 | API schema validation, error semantics and rate limits | Backend source, API inventory and roadmap | FND-003 | WS-03 / WS-05 | IN_PROGRESS | Inventory routes, validate all input and enforce bounded resource usage; attach adversarial tests. |
| MGH-API-002 | Public/private projection boundaries | Core modules register; public API inventory | API-001 | WS-03 / WS-05 | IN_PROGRESS | Allow-listed projections exist in source history; verify all routes and legacy visibility defaults. |
| MGH-API-003 | CRUD lifecycle and ownership checks for every managed domain | Core modules register; implementation task ledger | API-001 | WS-03 / WS-05 | IN_PROGRESS | Existence of handlers is not full lifecycle acceptance; test create/edit/publish/hide/archive/restore/delete and ownership. |

### Identity, content and product domains

| ID | Requirement | Source of truth / provenance | Depends on | Owner | Status | Acceptance evidence / remaining work |
|---|---|---|---|---|---|---|
| MGH-CMS-001 | Structured content and publish/revise/archive/restore lifecycle | Core modules register; backend admin records | API-003 | WS-03 / WS-04 | IN_PROGRESS | Verify each domain's constraints, transitions, audit events and cache effects. |
| MGH-CMS-002 | Public/private read models and visibility enforcement | Public API inventory; content freshness policy | API-002 | WS-02 / WS-05 | IN_PROGRESS | Test unpublished, hidden, archived and private records cannot leak via API, page, sitemap, search or cache. |
| MGH-ID-001 | Canonical identity, aliases and bilingual biography | Roadmap; identity consistency audit | FND-003 | WS-04 | IN_PROGRESS | Verify source facts and Arabic/English parity; no invented profile facts. |
| MGH-ID-002 | CV sections, versioning and export | Roadmap; implementation task ledger | ID-001 | WS-04 | IN_PROGRESS | Verify all sections, print/PDF behavior, links and privacy. |
| MGH-ID-003 | Original portrait provenance and safe media display | `docs/identity-photos-followup-2026-12-17.md` | ID-001 | WS-04 / WS-05 | IN_PROGRESS | Use only approved authentic source image; verify public asset mapping and responsive variants. |
| MGH-PROJ-001 | Canonical project catalog, lifecycle and attribution | Roadmap; unified domain model | FND-003 | WS-03 / WS-04 | IN_PROGRESS | Verify owned/collaborative/educational/third-party/in-development distinctions and evidence URLs. |
| MGH-ORG-001 | Organizations/institutions separated from projects | Unified domain model; core modules register | FND-003 | WS-03 / WS-04 | IN_PROGRESS | Verify membership, role, period and ecosystem relationships; do not infer classifications. |
| MGH-CRED-001 | Credential catalog, issuer, duplicate prevention and evidence | Credentials inventory/audits | FND-003 | WS-03 / WS-04 | IN_PROGRESS | Compare original files, normalized records, verification links and issuer data; do not invent certificates. |
| MGH-EDU-001 | Academic years, terms, subjects, lectures, assignments and exams | Master roadmap; domain model | FND-003 | WS-03 / WS-04 | IN_PROGRESS | Audit completeness, locale, ownership and lifecycle for each academic record type. |
| MGH-RES-001 | Research lifecycle, references, reproducibility and export | Master roadmap; domain model | FND-003 | WS-03 / WS-04 | IN_PROGRESS | Distinguish draft/submitted/accepted/published; validate BibTeX/RIS/ORCID only where supported. |
| MGH-MEDIA-001 | Media library, provenance, rights, visibility and lifecycle | `docs/PUBLIC_MEDIA_INVENTORY_AND_POLICY.md`; backend media | API-003 | WS-03 / WS-05 | IN_PROGRESS | Validate MIME/signature, size, rights, private/public delivery, revisions and orphan cleanup. |
| MGH-SOC-001 | Diaries, posts, stories, feeds, comments, reactions and interactions | Core modules register; engineering ledger | CMS-001 | WS-03 / WS-04 / WS-05 | IN_PROGRESS | Verify server persistence, moderation, visitor privacy and archive/restore behavior. |
| MGH-INT-001 | Safe integrations (GitHub, ORCID, Credly, Google, Vercel, Search Console) | Master roadmap; final integration release register | API-001 | WS-03 / WS-05 | IN_PROGRESS | Read-only sync where authorized; no tokens in client bundle/logs; GSC connection is documented as absent. |

### Public experience, Static-First, SEO and accessibility

| ID | Requirement | Source of truth / provenance | Depends on | Owner | Status | Acceptance evidence / remaining work |
|---|---|---|---|---|---|---|
| MGH-PUB-001 | Route inventory and data dependency map | `docs/PUBLIC_ROUTE_INVENTORY.md`; `docs/PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md` | FND-002 | WS-02 / WS-04 | IN_PROGRESS | Current matrix explicitly has provisional/pending rows; finish transitive source tracing. |
| MGH-PUB-002 | Complete public routes and templates | Public Experience master plan/task register | PUB-001 | WS-04 | IN_PROGRESS | Verify every route and state at 320/375/768/1024/1440px, AR/EN and light/dark. |
| MGH-PUB-003 | Design system and brand consistency | `docs/PUBLIC_DESIGN_SYSTEM_OWNERSHIP.md`; design audits | PUB-002 | WS-04 | IN_PROGRESS | Preserve approved identity; no generic redesign. Verify contrast, token ownership and CSS cascade. |
| MGH-PUB-004 | Locale and direction correctness | Middleware, root layout, locale route sources | PUB-001 | WS-02 / WS-04 | IN_PROGRESS | Root layout reads locale cookie and middleware rewrites English paths; choose static architecture only after safe locale boundaries are proven. |
| MGH-PUB-005 | Keyboard, screen-reader, focus, zoom and reduced-motion acceptance | `docs/PUBLIC_ACCESSIBILITY_BASELINE.md`; accessibility audits | PUB-002 | WS-06 / WS-04 | IN_PROGRESS | Existing automated scripts do not prove WCAG 2.2 AA. Complete axe plus manual keyboard/AT and 200%/400% reflow. |
| MGH-SEO-001 | Metadata, canonical, hreflang, sitemap, robots and structured data | SEO docs and public route inventory | PUB-001 | WS-02 / WS-06 | IN_PROGRESS | Validate deployed HTML for every route, locale and redirect; verify indexability and Search Console only if authorized. |
| MGH-STATIC-001 | Phase 0 route/data/rendering audit | Static-First strategy, phase status, route matrix | PUB-001 | WS-02 / WS-06 | IN_PROGRESS | Phase status says partial: 52/52 HTML response sample private/no-store; transitive tracing, waterfalls, cold/warm cache and manual checks remain. |
| MGH-STATIC-002 | Static shell and rendering strategy (Phase 1) | Static-First strategy and phase status | STATIC-001 | WS-02 | NOT_STARTED / gated | Root layout locale cookie and middleware behavior must be redesigned safely; preserve dynamic/private interactions. |
| MGH-STATIC-003 | Shared public data access/cache (Phase 2) | `docs/PUBLIC_DATA_ACCESS_LAYER_DESIGN.md`; merged PR #220 | STATIC-001 | WS-02 / WS-03 / WS-05 | IMPLEMENTED — production verification open | PR #220 merged as `883b7f7703c081b34eaa26dd0d1334552b9b0234`; it adds a seven-resource CDN allow-list with five-minute TTL. Still verify production HIT/MISS, cache separation and no-store exclusions. |
| MGH-STATIC-004 | Authenticated publish invalidation (Phase 3) | `docs/PUBLIC_PUBLISH_INVALIDATION_CONTRACT.md`; PR #216 | STATIC-003 | WS-02 / WS-05 | BLOCKED | No sender authorization/secret, durable idempotency/outbox, receiver endpoint or real publisher integration. Admin Worker is out of scope. |
| MGH-STATIC-005 | API/database/assets optimization (Phase 4) | Query-plan audit; performance plans | STATIC-003 | WS-02 / WS-03 / WS-06 | IN_PROGRESS | API query timing, indexes, image/font transfer and waterfalls need measured baseline and post-change proof. |
| MGH-STATIC-006 | Verification, rollout and rollback (Phase 5) | Static-First rollback plan and phase status | STATIC-002..005 | WS-06 / WS-07 | NOT_STARTED | Require cold/warm cache, privacy isolation, route tests, real production measurements and rollback drill. |
| MGH-PERF-001 | LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 | Public performance plans and baselines | PUB-002 | WS-06 | IN_PROGRESS | Existing historical Lighthouse mobile score 51 / LCP 14.1s is stale context; obtain fresh lab and field data. No target is claimed met. |

### Security, CI, production and release

| ID | Requirement | Source of truth / provenance | Depends on | Owner | Status | Acceptance evidence / remaining work |
|---|---|---|---|---|---|---|
| MGH-SEC-001 | Authentication/session lifecycle and owner recovery | Master roadmap; backend auth modules | API-001 | WS-05 | IN_PROGRESS | Test expiry, rotation, CSRF, origin, recovery and logout; never modify admin Worker. |
| MGH-SEC-002 | Server-side RBAC, IDOR and least privilege | Core modules register; release register | SEC-001 | WS-05 | IN_PROGRESS | Run role × endpoint denial matrix, ownership cross-account tests and audit logging checks. |
| MGH-SEC-003 | Secrets, CSP, headers, dependency and supply-chain security | Engineering standards; security workflows | — | WS-05 / WS-06 | IN_PROGRESS | Scan source/dependencies without printing secret values; inspect deployed headers and client bundles. |
| MGH-SEC-004 | Cache privacy isolation | Static-First strategy; public/private policy | STATIC-003 | WS-02 / WS-05 | IN_PROGRESS | Verify locale, visibility, auth, session and user-specific state cannot share cache entries. |
| MGH-QA-001 | Unit, integration, typecheck, lint and production build | `package.json`; quality workflow | FND-005 | WS-06 | IN_PROGRESS | Inspect current main failure; run on exact final SHA. No local execution evidence currently available. |
| MGH-QA-002 | Playwright E2E and responsive/locale/theme matrix | Existing Playwright scripts and quality workflow | PUB-002 | WS-06 | IN_PROGRESS | Extend existing setup; attach screenshots/traces per locale/theme/viewport. |
| MGH-QA-003 | SEO, accessibility, API security and database integrity tests | Package scripts and domain audits | QA-001 | WS-06 | IN_PROGRESS | Distinguish static contract tests from browser/production acceptance. |
| MGH-OPS-001 | CI/CD and controlled production release | Workflows; release gates | QA-001 | WS-07 | IN_PROGRESS | Main latest quality run failed; PR #220 head run passed. Resolve exact SHA gate before release. |
| MGH-OPS-002 | Production smoke and deployment SHA verification | Live smoke workflow; production URL | OPS-001 | WS-07 / WS-06 | IN_PROGRESS | No current-turn successful live production smoke evidence obtained. Verify real deployment URL and SHA. |
| MGH-OPS-003 | Rollback readiness and recovery | Static-First rollback plan; release docs | OPS-001 | WS-07 | BLOCKED pending validated recovery drill | Document/test rollback in safe environment; do not redeploy or change DNS as a workaround. |
| MGH-OPS-004 | Cost/deployment restraint | User mission boundaries; deployment history | — | WS-07 | VERIFIED (policy) | Avoid extra Vercel deploys/builds; no paid resources or subscriptions. |

## 5. Discovered documentation and plan inventory

The following tracked files were surfaced by the recursive repository tree and classified as in-scope engineering evidence. This catalog is a discovery index, not a claim that every document has been read line-by-line. The governing roadmap remains authoritative; subordinate documents remain historical/evidence sources.

### Root authority and state
- `README.md`
- `ENGINEERING_STANDARDS.md`
- `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md`
- `M.GH.AL_MASTER_PROJECT_STATE.md`
- `PHASE_1_LATEST_RECONCILIATION.md`

### Public experience / design / route / performance / Static-First
- `docs/PUBLIC_EXPERIENCE_FINAL_MASTER_PLAN.md`
- `docs/PUBLIC_EXPERIENCE_PLANNING_CLOSURE.md`
- `docs/PUBLIC_EXPERIENCE_EXECUTION_PROGRESS.md`
- `docs/PUBLIC_EXPERIENCE_IMPLEMENTATION_REPORT.md`
- `docs/PUBLIC_EXPERIENCE_MASTER_ROADMAP.md`
- `docs/PUBLIC_EXPERIENCE_TWO_DAY_EXECUTION_PLAN.md`
- `docs/PUBLIC_EXPERIENCE_TASK_REGISTER.md`
- `docs/PUBLIC_EXPERIENCE_PHASE_GATES.md`
- `docs/PUBLIC_EXPERIENCE_DECISION_LOG.md`
- `docs/PUBLIC_EXPERIENCE_RISK_REGISTER.md`
- `docs/PUBLIC_EXPERIENCE_TEST_STRATEGY.md`
- `docs/PUBLIC_EXPERIENCE_VERIFICATION_ADDENDUM.md`
- `docs/PUBLIC_EXPERIENCE_ACCEPTANCE_RUNNER.md`
- `docs/PUBLIC_EXPERIENCE_ARCHITECTURE_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_ARCHITECTURE_INVENTORY.md`
- `docs/PUBLIC_EXPERIENCE_BASELINE_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_PAGE_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_ROUTE_ACCEPTANCE_MATRIX.md`
- `docs/PUBLIC_EXPERIENCE_ACCESSIBILITY_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_CONTENT_SEO_INTEGRITY.md`
- `docs/PUBLIC_EXPERIENCE_PERFORMANCE_PLAN.md`
- `docs/PUBLIC_EXPERIENCE_PERFORMANCE_MEASUREMENT_PLAN.md`
- `docs/PUBLIC_EXPERIENCE_UX_VISUAL_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_DESIGN_SPEC.md`
- `docs/PUBLIC_ABOUT_READING_FLOW_REVIEW.md`
- `docs/PUBLIC_ACCESSIBILITY_BASELINE.md`
- `docs/PUBLIC_API_ROUTE_DATA_INVENTORY.md`
- `docs/PUBLIC_ASSET_DEPENDENCY_INVENTORY.md`
- `docs/PUBLIC_CLIENT_BUNDLE_INVENTORY.md`
- `docs/PUBLIC_COMPONENT_VARIANT_CONTRACT.md`
- `docs/PUBLIC_CONTENT_FRESHNESS_POLICY.md`
- `docs/PUBLIC_CSS_CASCADE_INVENTORY.md`
- `docs/PUBLIC_DESIGN_SYSTEM_OWNERSHIP.md`
- `docs/PUBLIC_ENTITY_TAXONOMY.md`
- `docs/PUBLIC_MEDIA_INVENTORY_AND_POLICY.md`
- `docs/PUBLIC_PAGE_TEMPLATE_MAP.md`
- `docs/PUBLIC_PERFORMANCE_BASELINE.md`
- `docs/PUBLIC_ROUTE_INVENTORY.md`
- `docs/PUBLIC_SHELL_OWNERSHIP_CONTRACT.md`
- `docs/PUBLIC_STATIC_FIRST_ARCHITECTURE_STRATEGY.md`
- `docs/PUBLIC_STATIC_FIRST_PHASE_0_ARCHITECTURE.md`
- `docs/PUBLIC_STATIC_FIRST_PHASE_STATUS.md`
- `docs/PUBLIC_STATIC_FIRST_EXECUTION_PROGRESS.md`
- `docs/PUBLIC_STATIC_FIRST_EXECUTION_REPORT.md`
- `docs/PUBLIC_STATIC_FIRST_ROLLBACK_PLAN.md`
- `docs/PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md`
- `docs/PUBLIC_STATIC_FIRST_PERFORMANCE_BASELINE_2026-12-24.md`
- `docs/PUBLIC_DATA_ACCESS_LAYER_DESIGN.md`
- `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md`
- `docs/PUBLIC_PUBLISH_INVALIDATION_CONTRACT.md`
- `docs/audits/PUBLIC_EXPERIENCE_COMPREHENSIVE_AUDIT.md`
- `docs/audits/PUBLIC_EXPERIENCE_DEFECT_REGISTER.md`
- `docs/audits/PUBLIC_EXPERIENCE_IMPROVEMENT_BACKLOG.md`
- `docs/audits/PUBLIC_EXPERIENCE_PERFORMANCE_RESULTS.md`
- `docs/audits/PUBLIC_EXPERIENCE_SCORECARD.md`
- `docs/audits/PUBLIC_EXPERIENCE_UX_VISUAL_FINDINGS.md`

### Architecture, database, core modules and engineering registers
- `docs/architecture.md`
- `docs/architecture/UNIFIED_PRODUCT_REQUIREMENTS_AND_DOMAIN_MODEL_2026-12-18.md`
- `docs/VERCEL_NEON_ARCHITECTURE.md`
- `docs/foundations-execution-register-2026-12-19.md`
- `docs/core-modules-execution-register-2026-12-19.md`
- `docs/final-integration-release-register-2026-12-19.md`
- `docs/engineering/IMPLEMENTATION_TASK_LEDGER.md`
- `docs/engineering/bugs-and-fixes.md`
- `docs/engineering/code-audit.md`
- `docs/engineering/continuation-audit.md`
- `docs/engineering/credentials-and-media-audit.md`
- `docs/engineering/deployment-report.md`
- `docs/engineering/testing-report.md`
- `docs/database/POSTGRES_DATA_DICTIONARY_VALIDATION_2026-12-19.md`
- `docs/database/PRODUCTION_DATA_DICTIONARY_2026-12-20.md`
- `docs/database/database-audit.md`
- `docs/database/migration-source-manifest-2026-12-19.md`
- `docs/database/migration-status.md`
- `docs/admin/ADMIN_MASTER_IMPLEMENTATION_AUDIT_2026-12-19.md`
- `docs/admin/MIGRATION_PROVENANCE_REVIEW_2026-12-20.md`
- `docs/admin/PHASE_1_MIGRATION_API_COMPATIBILITY_REVIEW_2026-12-19.md`
- `docs/admin/PHASE_2_4_LOCAL_VERIFICATION_EVIDENCE_2026-12-19.md`
- `docs/admin/PRODUCTION_COMPATIBILITY_MATRIX_2026-12-19.md`
- `docs/admin/PRODUCTION_DATA_RBAC_RECONCILIATION_2026-12-19.md`
- `docs/admin/PRODUCTION_SCHEMA_RECONCILIATION_2026-12-19.md`
- `docs/admin/RELEASE_GATE_STATUS_2026-12-19.md`
- `docs/admin-central-control-center-2026-12-19.md`
- `docs/node-neon-phase2-audit-2026-11-08.md`
- `docs/platform-phases-4-8.md`

### Identity, credentials, research, operations and SEO
- `docs/MGHAL-CREDENTIALS-DUPLICATE-REPORT.md`
- `docs/MGHAL-MASTER-CREDENTIALS-INVENTORY.md`
- `docs/MGHAL-CREDENTIALS-FILE-INVENTORY.json`
- `docs/credential-verification-audit-2026-11-07.md`
- `docs/identity-data-consistency-audit-2026-12-17.md`
- `docs/identity-photos-followup-2026-12-17.md`
- `docs/credentials-audit/normalized-credentials.json`
- `docs/credentials-audit/normalized-edraak-progress.json`
- `docs/credentials-audit/normalized-skills-wallet.json`
- `docs/credentials-backup/credentials-data-2026-12-17.ts`
- `docs/credentials-backup/neon-production-postmigration-verification-2026-12-17.json`
- `docs/credentials-backup/neon-production-readonly-2026-12-17.json`
- `docs/content-expansion-audit-2026-12-07.md`
- `docs/site-content-evidence-ledger.md`
- `docs/site-experience-expansion-v1-audit.md`
- `docs/seo/indexing-report.md`
- `docs/seo/seo-audit.md`
- `docs/seo/sitemap-report.md`
- `docs/seo/technical-seo.md`
- `docs/operations/MGHAL-RELEASE-STATUS-2026-11-05.md`
- `docs/operations/changelog.md`
- `docs/operations/pending-tasks.md`
- `docs/releases/2026-11-05-mghal-release.md`
- `docs/production-release-gates-2026-11-10.md`
- `docs/preview-api-isolation-2026-11-07.md`
- `docs/recovery/PHASE_1_HISTORICAL_RECOVERY_INVENTORY_2026-11-12.md`
- `docs/recovery/PHASE_1_INFRASTRUCTURE_AND_CONFLICT_RECONCILIATION_2026-11-12.md`
- `docs/performance-review-2026-12-17.md`
- `docs/ux-accessibility-seo-follow-up-2026-12-17.md`
- `docs/social-admin-mobile-hardening-2026-11-07.md`
- `docs/photos-management-architecture.md`
- `docs/unified-ui-ux-system.md`
- `docs/portfolio-audit.md`
- `docs/project-status.md`
- `docs/final-report.md`
- `docs/launch-schedule-2026-12-04.md` (if present under the exact tracked filename `docs/LAUNCH_SCHEDULE_2026-12-04.md`)
- `docs/superpowers/plans/2026-12-06-about-cv-responsive-polish.md`
- `docs/superpowers/specs/2026-12-06-about-cv-responsive-design.md`

### CI / workflows and package-level execution entry points
- `.github/workflows/mghal-backend.yml`
- `.github/workflows/mghal-live-production-smoke.yml`
- `.github/workflows/mghal-next-quality.yml`
- `.github/workflows/mghal-node-api.yml`
- `.github/workflows/projects-center-v2-ci.yml`
- `.github/quality-checks.md`
- `package.json` and `package-lock.json`

## 6. Pull request and CI baseline

| Item | Observed state | Decision |
|---|---|---|
| PR #220 public catalog CDN cache | Merged; merge commit `883b7f7703c081b34eaa26dd0d1334552b9b0234` | Verify post-merge main CI and production cache HIT/MISS/privacy behavior. |
| PR #214 public data/cache design | Closed; design-only | Retain as design evidence; implementation is separate. |
| PR #216 publish invalidation | Closed; contract/fixtures only | Does not prove HMAC receiver, replay protection, durable idempotency or sender integration. |
| PR #206 public experience | Referenced by source docs; inspect current PR status and head before execution | Planning/execution evidence remains open until acceptance gates pass. |
| PR #219 and preceding cache slices | Referenced by #220 body; inspect PR and merged source | Reconcile all cache slices in dependency order. |
| Main quality run #51672575712 | Failure on baseline SHA | Blocking release gate; inspect job logs. |
| PR #220 quality run #51671655935 | Success on PR head | Evidence only for that exact head. |
| PR #220 Projects Center run #51671655868 | Success on PR head | Evidence only for that exact head. |

## 7. External blockers and explicit non-authorizations

1. **Main CI failure:** exact failing job/step has not yet been retrieved in this snapshot. Do not declare CI green.
2. **Local runtime unavailable:** no checkout/package install/browser/Playwright process was executed here. GitHub Actions is the available executable evidence source.
3. **Publish invalidation integration:** no approved sender contract, HMAC secret, durable replay/idempotency store, or permitted admin Worker modification. The admin Worker is explicitly excluded.
4. **Production database safety:** no production schema/data changes, migration application or data correction are authorized by this mission. A backup/restore drill requires isolated validation.
5. **Vercel rate/deployment constraints:** avoid extra deployment attempts. Use existing workflow/deployment evidence first; never create paid resources.
6. **Search Console:** integration/telemetry remains blocked until the owner authorizes and connects the required access.
7. **Manual accessibility and field performance:** automation/source audits do not substitute for assistive-technology review or real-user field data.

## 8. Next execution sequence

1. Resolve the mainline post-merge workflow run `51681127469`; compare its aggregate gate with PR #220's passing exact-head runs.
2. Fetch and review PR #220, PR #219, PR #206, PR #215 and any dependent Static-First PRs; reconcile against the current main SHA.
3. Inspect exact current route/data/cache source and test coverage. Preserve all no-store/private routes.
4. Execute safe independent fixes in focused branches; add regression tests; do not merge failing or unverified PRs.
5. Complete the full source/route inventory and static-rendering architecture decision.
6. Implement only safe public-side data/cache changes that do not require admin Worker or secret access.
7. Keep publish invalidation explicitly blocked until the sender/security prerequisites are authorized.
8. Run exact-commit CI and production verification only after the code gates pass.
9. Update this registry and original subordinate documents with evidence, not optimistic status.

## 9. Completion rule

The overall mission remains **INCOMPLETE** until every in-scope requirement is either VERIFIED or recorded as a specific external BLOCKED item with evidence and independent work completed. This snapshot is a discovery/integration artifact, not a final engineering completion report.


## Reconciliation update — 2026-12-25

- Current GitHub `main`: `1370aa132fee04ae4dd49ae3b8ab23e1eb9c9d7c`.
- Current production deployment returned by Vercel history: `dpl_2yo8hosUnHarbeFpBFPpcndJFaRq`, READY, deployed SHA `e266e94f876e0dcf488870099f719eff496bba2f`. A lookup for production deployment of main SHA `1370aa132fee04ae4dd49ae3b8ab23e1eb9c9d7c` returned no deployment. Do not treat merged main changes as production-live.
- Five commits separate production SHA from current main: SEO/sitemap correction `da01d6b`, article/diary shared read models `701bf96`, Labs hydration correction `ffef37e`, catalog CDN allow-list `883b7f7`, and local organization assets `1370aa1`.
- PR #219 (article/diary shared read models), #220 (seven-resource public catalog CDN cache), and #223 (local organization logos) are merged. PR #220 merge SHA: `883b7f7703c081b34eaa26dd0d1334552b9b0234`; PR #223 merge SHA: `1370aa132fee04ae4dd49ae3b8ab23e1eb9c9d7c`.
- PR #206 and PRs #214–#221 are also closed/merged. PR #222 remains open and documentation-only.
- PR #223 exact-head validation run `51679753633` succeeded. Post-merge main quality runs `51681127469` (head `883b7f7`) and `51682145821` (head `1370aa1`) were still in progress at this inspection. PR #222 validation run `51681553915` was still in progress at its performance-baseline capture step. Pending is not passing.
- Static-First status is now: Phase 0 open/not exit-approved; Phase 1 gated/not started; Phase 2 partially implemented on main (bounded 300-second article/diary read models and seven-resource catalog CDN allow-list), but production HIT/MISS, privacy isolation and lifecycle verification are still open; Phase 3 contract/fixtures only with no operational sender/receiver; Phase 4 evidence gathering; Phase 5 not started.
- Repository tree at current main: 822 tracked files, 124 Markdown/text documents under `docs/`, and 74 planning/audit/phase/roadmap/register/report candidates. This is a path inventory count, not a claim that every document's contents and every historical plan have been fully reconciled.
- No admin Worker, DNS, secrets, production database/schema/data, or paid infrastructure changes were made. No manual deployment was initiated.
