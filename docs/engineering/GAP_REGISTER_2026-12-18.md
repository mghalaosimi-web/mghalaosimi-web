# M.GH.AL — Phase 0 Evidence-Based Gap Register

**Authority:** M.GH.AL_MASTER_ENGINEERING_ROADMAP.md (PR #163)  
**Phase:** 0 — Baseline, Repository Reconciliation & Evidence Freeze  
**Snapshot date:** 2026-12-18  
**Status:** OPEN — this register records blockers; it does not authorize implementation, deployment, database writes, or merges.

| Gap ID | Finding | Evidence / scope | Severity | Phase 0 disposition |
|---|---|---|---|---|
| GAP-P0-001 | Historical migration runner/operator sequence is unknown | No runner found in root/backend package scripts, quality workflow, or active API runtime; seven-day PostgreSQL endpoint log search found no _mghal_migrations matches | High | Block migration promotion; identify source/operator execution evidence |
| GAP-P0-002 | Exact applied PostgreSQL source lineage for 0001–0005 is not proven | Existing ledger labels do not establish byte-level source provenance; 0004 historical artifact is D1/BLOB while live PostgreSQL schema uses BYTEA | High | Preserve artifacts; do not replay or rename |
| GAP-P0-003 | Production and Staging migration ledgers diverge | Production 13 rows; Staging 22 rows; Staging-only 0014–0022 | High | Keep environments separate; no promotion |
| GAP-P0-004 | Staging catalog schema materially diverges from Production | Nine additional tables plus project, credential, education, achievement, profile and skill fields, constraints, indexes, FKs and grants | High | Review source and domain contracts before any later migration proposal |
| GAP-P0-005 | Public visibility/ownership seed conflicts with owner exclusion | Staging seeds NASR MARKET PRO and Humanity System as published and portfolio-visible | High | Do not promote staged catalog seed; resolve through the approved planned content-governance phase |
| GAP-P0-006 | Restore/recovery has not been demonstrated | One historical manual snapshot from 2026-12-04; no automatic schedule returned for either branch; no restore drill evidence | High | Keep recovery acceptance open; do not claim recoverability |
| GAP-P0-007 | Comprehensive CI baseline is not yet accepted | Portrait assertion previously failed due unloaded deferred duplicate; test-only correction now exists on Phase 0 branch and workflow run 50381808394 is in progress | Medium | Wait for exact-head workflow completion and review all steps/artifacts |
| GAP-P0-008 | Credential detail canonical URL mismatch | /credentials/[slug] currently emits /certificates/[slug] canonical | Medium | Carry as evidence to the planned route/SEO workstream; no untracked fix in Phase 0 |
| GAP-P0-009 | Institutions route production discrepancy | Live /institutions returned 404 although app/institutions/page.tsx exists on main | Medium | Reconcile deployed source/route availability before acceptance |
| GAP-P0-010 | Search Console sitemap/indexing signals disagree | Sitemap reports zero indexed while direct URL inspection marks six core routes indexed | Medium | Preserve both raw signals; resolve with current Search Console evidence |
| GAP-P0-011 | Admin static-host authenticated acceptance is incomplete | Public entry page and noindex metadata verified; /api, /api/health and /login return 404; authenticated login, browser CORS, RBAC and CRUD not tested | Medium | Verify only through approved owner session; never request/read token |
| GAP-P0-012 | Complete screenshot acceptance is pending | 375px/1440px, AR/EN, light/dark matrix is part of workflow; latest workflow run still executing at time of register creation | Medium | Record exact run and artifacts after completion |

## Non-negotiable controls retained

- No Production or Staging database writes.
- No migration replay, promotion, schema alteration, or data correction.
- No PR merge, deployment, secret read/change, infrastructure deletion, or branch deletion.
- No recreation of Cloudflare D1.
- No Phase 1 or Phase 2 implementation before Phase 0 exit acceptance.
- The Phase 2 documentation branch remains isolated and is not counted as completed work.

## Exit decision

Phase 0 is **NOT ACCEPTED** while any High gap remains unresolved and while the comprehensive baseline run lacks a complete passing result. The owner must receive an evidence-backed Phase 0 acceptance report before Phase 1 starts.
