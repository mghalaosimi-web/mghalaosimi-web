# M.GH.AL Foundations Execution Register
## Evidence snapshot — 2026-12-19

**Authority:** `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` v2.0.0 (only governing roadmap).
**Scope:** Phases 0–5. This register is supporting execution evidence, not a competing roadmap.
**Snapshot base:** `cffb52bf21396349bd4e4e42ace46212ed642eb3` (`main`).
**Status semantics:** NOT_STARTED / IN_PROGRESS / BLOCKED / IMPLEMENTED / VERIFIED. VERIFIED requires recorded evidence; no status is upgraded merely because code or documentation exists.

## 1. Live baseline re-check

| Item | Observed state | Evidence / consequence |
|---|---|---|
| Main | `cffb52bf21396349bd4e4e42ace46212ed642eb3` | Main commit subject: `style(admin): refine light and dark administration experience (#193)`. |
| Open PR inventory | 35 open PRs returned (first 100-page listing) | Inventory is not a merge queue; each PR needs conflict, scope, CI, and data-impact review. |
| Admin work | PR #196, draft/open, head `af9e0f6cefe77fdb7510491213300d188fa56594`, 34 files, 119 commits | Not merged. CI on this head: Backend CI, Node API CI, Projects Center v2, Next.js quality all completed successfully. This is CI evidence for that head, not production acceptance. |
| Phase 0 documentation | PR #164 draft/open | Its body describes 18 supporting Markdown files and no app/DB/deployment changes. Not part of main yet. |
| Phase 1 architecture | PR #170 draft/open | Product/domain architecture specification is documentation-only and not part of main yet. |
| Execution ledger | PR #169 draft/open | Separate ledger is open; reconcile rather than create a competing source of truth. |
| Production DB | 31 public base tables; 13 ledger entries, IDs 0001–0013 | Read-only live query on Neon production branch `br-morning-cherry-b9l25msz`. |
| Validation DB | 49 public base tables; 26 ledger entries, IDs 0001–0026 | Read-only live query on validation branch `br-raspy-band-b9ng2i52`. Validation has 13 additional migrations not applied to production. |
| Migration ledger shape | columns: `id`, `checksum`, `applied_at` | Do not query a nonexistent `version` column; migration identity is held in `id`. |
| Neon branch state | production `main` and validation branch both ready | Other historical branches exist; no branch deletion/creation in Neon was performed. |

## 2. Governance decisions reaffirmed

1. Keep the canonical roadmap on `main` as the sole scope/priority authority. Supporting plans and ledgers link to it.
2. Preserve the modular-monolith direction; no microservice split or hosting/database replacement without evidence and approved change control.
3. Production PostgreSQL remains the live source of truth. Validation schema/data is not assumed to be production-ready.
4. Never replay an applied migration, rewrite an applied migration, use `prisma db push`, or apply validation-only SQL to production without review, backup/recovery evidence, explicit authorization, and release gates.
5. Separate schema-only/admin changes from public identity/catalog/content data changes. A schema migration does not implicitly authorize content updates.
6. Do not bypass session validation, CSRF protections, authorization checks, owner recovery controls, or least-privilege policy to make an admin workflow appear functional.
7. Do not add credentials, tokens, private contact details, or raw secrets to Git, docs, logs, PR comments, or public endpoints.
8. Final acceptance testing remains Phase 17. Until then, implementation may be advanced with narrowly scoped diagnostics only when needed to prevent unsafe changes.

## 3. Stable phase task register

| Task ID | Phase | Work package | Current status | Exit evidence required |
|---|---:|---|---|---|
| MGHAL-P0-001 | 0 | Freeze exact main/production/DB baseline and preserve active work | IN_PROGRESS | Main SHA, production deployment SHA, current PR/branch inventory, DB ledger/schema snapshot, backup reference. Production deployment SHA still needs live confirmation. |
| MGHAL-P0-002 | 0 | Reconcile existing Phase 0 evidence PR #164 with main and this register | IN_PROGRESS | Review its 18-file inventory against current live facts; update stale snapshots; merge only after owner review and conflict resolution. |
| MGHAL-P1-001 | 1 | Consolidate product requirements and seven-domain architecture | IN_PROGRESS | Review PR #170 against roadmap; record accepted decisions and unresolved decisions; avoid duplicate architecture documents. |
| MGHAL-P1-002 | 1 | Define canonical entity identity, lifecycle, visibility and provenance contracts | IN_PROGRESS | Domain/entity dictionary, ownership/source-of-truth matrix, stable IDs, bilingual completeness rules, public/private field policy. |
| MGHAL-P2-001 | 2 | Repository/branch/PR governance and branch disposition | IN_PROGRESS | Full paginated branch and PR inventory; classify active/stale/duplicate/blocked; preserve all work before closure/deletion. |
| MGHAL-P2-002 | 2 | CI and contribution governance | IN_PROGRESS | Required checks, protected branch rules, CODEOWNERS/review model, reproducible local/CI commands, artifact retention policy. |
| MGHAL-P3-001 | 3 | Canonical data dictionary and provenance model | IN_PROGRESS | Table/column/constraint/index inventory for both branches; source lineage and ownership for each public field; privacy classification. |
| MGHAL-P3-002 | 3 | Canonical record IDs, localization and relation integrity | NOT_STARTED | Explicit ID strategy, locale fallback, relation cardinality, uniqueness and duplicate reconciliation rules. |
| MGHAL-P4-001 | 4 | Canonical migration manifest and single runner contract | IN_PROGRESS | One ordered manifest, checksum algorithm, transactional behavior, lock/idempotency rules, failure semantics, drift detection. |
| MGHAL-P4-002 | 4 | Production/validation migration divergence review | IN_PROGRESS | Per-migration SQL and data-impact classification for 0014–0026; explicit schema-vs-content split; no production execution in this task. |
| MGHAL-P4-003 | 4 | Recovery/restore and rollback playbook | BLOCKED | Verified backup/restore drill, RPO/RTO, point-in-time recovery steps, migration forward-fix policy, rollback evidence. No restore drill is claimed. |
| MGHAL-P5-001 | 5 | Authentication/session threat model and owner recovery | IN_PROGRESS | Session lifecycle, cookie flags, rotation/revocation, CSRF, rate limits, recovery proof, audit trail and failure-safe procedure. |
| MGHAL-P5-002 | 5 | Role/permission matrix and server-side enforcement | IN_PROGRESS | Permission matrix across every route/action, deny-by-default behavior, role-change audit, owner-only administration and negative tests. |
| MGHAL-P5-003 | 5 | Admin frontend/API trust boundary | BLOCKED | Confirmed API origin/routing, CORS/cookie/CSRF/CSP behavior, deployed matching backend commit and authenticated smoke evidence. |

## 4. Migration state and promotion boundary

Production ledger is unchanged at 0013. Validation ledger includes 0014–0026:
- 0014–0022 contain catalog normalization, seeds/reconciliation and public identity/project/credential/skill data changes; they are not purely schema-only.
- 0023–0026 add admin domain structures, archive snapshots and expanded role matrix/least-privilege changes.
- Validation-only presence is not permission to promote. Each migration requires source review, data-impact classification, deterministic checksum/runner review, and recovery evidence.
- In particular, 0026 includes a permission-row deletion scoped to the Administrator role in validation. Its exact semantics and impact must be reviewed before any production consideration.
- No production write, migration, data mutation, deployment, merge, secret change or infrastructure creation was performed in this snapshot.

## 5. PR/branch reconciliation order

1. PR #164 — validate Phase 0 baseline and evidence freshness.
2. PR #170 — review Phase 1 architecture for alignment with canonical roadmap.
3. PR #169 — reconcile task IDs/statuses and retain one execution ledger.
4. PR #196 — review admin implementation independently; resolve the API origin/routing boundary before deployment. Its green CI does not establish live API integration.
5. Older overlapping branches/PRs — classify by exact diff against current main; preserve unique work, close duplicates only after evidence is retained.

Do not merge these PRs merely because they are listed here.

## 6. Immediate implementation sequence

- Complete a paginated repository inventory and attach machine-readable evidence.
- Establish migration manifest/runner design before adding more production-facing migrations.
- Build an explicit provenance/data dictionary from current schema and actual source records.
- Reconcile auth/session code against the role matrix, then implement only gaps supported by source inspection.
- Resolve the admin UI/API origin contract without weakening same-site/session/CSRF protections.
- Keep production untouched until Phase 18 gates are met.

## 7. Verification state

This register was created from read-only GitHub and Neon queries on 2026-12-19. The four CI workflows listed above belong to PR #196 head SHA `af9e0f6cefe77fdb7510491213300d188fa56594`. No new application tests were run in this phase. No production migration, deployment, merge, or data write was performed. This document itself has not yet passed CI or review.
