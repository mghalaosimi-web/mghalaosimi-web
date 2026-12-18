# M.GH.AL — Initial Engineering Risk Register

**Snapshot:** 2026-12-18  
**Governing roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Status:** Initial evidence-based register; scores and owners require Phase 0 review.

| ID | Severity | Risk | Evidence | Required treatment |
|---|---|---|---|---|
| R-001 | Critical / P0 | Migration source ambiguity and duplicate migration ID | Two directories contain different `0006_google_follower_identity.sql` files; no canonical checked-in runner documented | Freeze new migration layout changes; reconcile all source checksums to live ledgers; define forward-only manifest and runner |
| R-002 | Critical / P0 | Production deployment does not match current main | Canonical Vercel alias was on READY commit 236fca; latest attempt at ed98 is ERROR; main HEAD 238542 has build-rate-limit checks; live `/institutions` returns 404 while route exists in main | Confirm live deployment via approved browser; resolve route/commit mismatch; fix build gate; do not promote until exact SHA and live smoke match |
| R-003 | High / P1 | Expanded catalog is not integrated in current main | Staging has nine extra tables; current main public/admin maps omit organizations, institutions, profile links, resume sections, Credly wallet and learning progress | Reconcile feature branch and add public/admin contracts only after architecture/data model approval |
| R-004 | High / P1 | Content sources are hybrid and duplicated | Projects/organizations/credentials are code-backed; institution profile copy is inline; some identity/education fields also exist in DB | Build a field-level source-of-truth map and migration plan; do not create duplicate records |
| R-005 | High / P1 | CMS is incomplete as an end-to-end workflow | Static `public/admin` shell exists; current main has no `app/admin` route; APIs exist but expanded catalog entities lack CRUD | Browser-test auth, CRUD, validation, permissions, audit and public publication for every module |
| R-006 | High / P1 | Current CI quality gate fails | Main run 50125680935 fails only at bilingual screenshot matrix due hidden/deferred duplicate image; one-file correction is Draft PR #165 with no own CI evidence yet | Run the PR's full quality workflow and verify the approved portrait asset; do not weaken the authenticity requirement |
| R-007 | High / P1 | Vercel deployment failure on older commit | Production-target deployment at ed98 fails with syntax error in `scripts/test-organizations.mjs:68` | Verify current main file and deployment build path; remove stale syntax defect and confirm Vercel build quota availability |
| R-008 | High / P1 | Large branch and PR sprawl creates integration risk | 172 non-main branches: 146 diverged, 24 behind, 2 ahead; 25 baseline open PRs | Maintain disposition register; extract unique changes; no bulk merge or branch deletion |
| R-009 | High / P1 | Legacy static and App Router pages coexist | Current main contains 70 tracked HTML files and 23 App Router route files | Produce route ownership matrix and canonical redirects; retire legacy files only after proof and approval |
| R-010 | Medium / P2 | Media blobs stored in PostgreSQL | Admin upload writes `media.blob_data`, max 1.5 MiB, provider `postgres` | Evaluate database growth, backup impact, media delivery and approved storage adapter after core data/security work |
| R-011 | High / P1 | Backup restore capability is not proven | Historical backup branches exist but no restore drill evidence | Perform isolated restore rehearsal and record RPO/RTO; do not modify Production |
| R-012 | Medium / P2 | External identity integration not fully accepted | Google OAuth code exists and open PRs remain; browser callback and production credentials not proven | Complete provider contract, consent, PKCE/state, account linking and disconnect acceptance |
| R-013 | Medium / P2 | Performance baseline absent | No current Web Vitals or route-level measurements captured | Defer optimization until functional/data/security baseline; measure before tuning |
| R-014 | High / P1 | Public/private content boundaries need field-level review | API resources and new catalog fields have mixed publication/visibility controls | Build data classification and public DTO allow-list; test private/unpublished records never leak |
| R-015 | Medium / P2 | Accessibility and responsive evidence incomplete | Some route captures pass, full matrix fails, admin keyboard/screen reader not verified | Complete route-level WCAG checks after stable shared components |
| R-016 | Medium / P2 | Research/publication status and provenance not established end-to-end | Research page exists; source/citation and publication workflows not verified | Separate planned, active, submitted, accepted and published research states; preserve evidence |
| R-017 | High / P1 | Multiple Render deployments remain active alongside Vercel | 23 Render services; 16 M.GH.AL services not suspended; `mghal-official` auto-deploys from main and serves legacy static HTML; DEBWAN has active Render API/preview services | Map domains and dependencies; preserve service history; migrate/retire only after canonical replacement proof and explicit owner approval |
| R-018 | High / P1 | Render Node/Postgres preview may hold sensitive database/bootstrap credentials | Active `mghal-node-api-preview` service has env key names `DATABASE_URL` and `OWNER_BOOTSTRAP_TOKEN`; values and target database were not read | Verify environment scope via owner-approved non-secret metadata; confirm preview isolation, access controls and bootstrap disablement; never copy or expose values |
| R-019 | High / P1 | Vercel encrypted database credentials flagged by connector metadata | Production and several Preview `DATABASE_URL` records include `securityIssues: readable-secret`; values were not decrypted | Review the metadata semantics, team access and least-privilege settings with owner; rotate only if actual exposure is confirmed |
| R-020 | Medium / P2 | Production Google OAuth configuration is inconsistent/inactive | Production has `GOOGLE_AUTH_ENABLED` metadata but no Production-scoped client-secret entry; live config endpoint returns `enabled=false`; client secret is Preview-only | Keep OAuth disabled in Production until a deliberate, reviewed provider setup and browser acceptance are complete |
| R-021 | High / P1 | Production and Staging content records are not reconciled | Projects 21 vs 26; skills 21 vs 39; certificates same count but source_key column exists only in Staging; followers differ by two | Perform stable-ID/source-level diff, explain every row, and prepare additive migration/data mapping only after review |

## Risk handling rules

- P0 issues block unsafe schema or release changes.
- P1 issues must have a mitigation task before dependent module implementation.
- P2 issues are scheduled according to the roadmap; performance tuning is intentionally not pulled ahead of correctness, security and data integrity.
- No risk is closed without a linked test, review, migration or operational evidence record.

## 2026-12-18 additional blocking risks

| Risk | Evidence | Severity | Required handling |
|---|---|---|---|
| Staging catalog promotion could expose excluded projects | Staging seed marks nasr-market-pro and humanity-system published and portfolio-visible | High | Do not promote 0014–0022; resolve ownership/visibility against approved portfolio rules in the relevant planned phase |
| Production/Staging schema divergence | Nine new Staging tables plus extensive catalog fields, FKs, indexes and grants | High | Keep environments separate; require source review, migration manifest and explicit DB approval |
| Migration execution provenance incomplete | Runner/operator sequence unknown; 0001–0005 exact applied source unproven | High | No replay or production migration; establish immutable manifest |
| Recovery not demonstrated | One historical manual snapshot, no automatic schedules returned, no restore drill | High | Restore/recovery evidence remains required before release acceptance |
| CI baseline remains red/unproven | PR #164 failed portrait assertion; PR #165 patch has no CI run | Medium | Prove test-harness correction on exact commit; preserve failure evidence |
| Admin browser acceptance incomplete | Static entry page and API-path 404 verified; authenticated browser flow not tested | Medium | Verify login/CORS/RBAC/CRUD only through approved owner session, without reading or exposing secrets |
| Credential detail canonical mismatch | /credentials detail route emits /certificates canonical | Medium | Resolve in the planned route/SEO workstream, not by an untracked Phase 0 fix |
