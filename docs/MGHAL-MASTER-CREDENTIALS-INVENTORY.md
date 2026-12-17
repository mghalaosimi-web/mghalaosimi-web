# M.GH.AL — Master Credentials Inventory & Evidence Audit

**Audit date:** 17 December 2026  
**Repository:** https://github.com/mghalaosimi-web/mghalaosimi-web  
**Baseline:** `main` @ `618a70c50877f91012ec9c8895ff84e749754dd9`  
**Audit branch:** `feat/master-credentials-refresh-2026-12-17`

## Executive inventory

- Repository tree: 743 entries, 653 file blobs.
- Credential-related paths identified by filename/path matching: **221**.
- Unique Git blob SHAs among those paths: **126**.
- Repeated blob groups: **56**. Repeated paths with identical Git blob SHA are storage duplicates, not additional credentials.
- Cisco production certificate folder: **16 PDF files**.
- Shiraa production folder: **10 certificate PDFs** (one hackathon + nine workshops) and **10 saved MHT verification-page captures**.
- Edraak: **6 existing credential records**, each with an individual public verification URL that was checked successfully; five are listed in the newly supplied Edraak record and the sixth is the older UI/UX Design record, independently verified by Edraak.
- The repository contains an existing canonical credential catalog in `lib/credentials-data.ts` and a current credentials center at `/credentials`, with a separate `/certificates` route and `/skills` explorer.

## Platform evidence

### Cisco / Credly

- Public Credly profile lists **16 Cisco badges**, each marked Issued; no expired/revoked item appeared in the profile extract.
- All 16 supplied badge public URLs were fetched; the returned records identify the badge title, Cisco issuer and holder name **Mohammed Ghaleb Alaosimi**.
- The current repository has 16 PDFs in `public/certificates/cisco/`; individual PDF-to-badge mapping still requires extraction/checksum/title matching.
- Skills Wallet count supplied by the owner: **84**. This is a separate wallet-wide list, not a count of unique skills across badge detail pages. Skill provenance must remain distinct from credential records.

Profile: https://www.credly.com/users/mohammed-ghaleb-al-aosimi

### Edraak

- Six existing records in the current catalog were checked against six public Edraak verification pages. All six pages state that Edraak issued the certificate to **Mohammed Ghaleb Nasir Al-Aosimi** on successful completion:
  1. UI/UX Design — 2026-08-02
  2. Communications Skills — 2026-07-29
  3. Interaction Design Fundamentals — 2026-08-02
  4. UX Research — 2026-07-29
  5. UX Design — 2026-07-27
  6. User Interface Design Principles — 2026-08-02
- The new supplied Edraak record lists five completed courses and omits UI/UX Design. The sixth is not an unsupported placeholder: its verification URL returned a successful issuer statement and its PDF asset is already present. **Preserve all six verified completed records** unless a later issuer-side correction is found.
- Three additional courses are in progress (0%, 5%, 28% in the owner-supplied record); do not count them as certificates.
- Course certificate pages returned login-required through the public extractor; public verification pages succeeded. No account login was attempted.
- Edraak's issuer page spells the holder as “Mohammed Ghaleb Nasir Al-Aosimi”; retain this as issuer-side name variant while the site's canonical identity remains “Mohammed Ghaleb Alaosimi”.

### EMC — Shiraa 2026

- All ten verification URLs returned **“شهادة صحيحة ومعتمدة”**, the expected certificate ID, and the holder name **محمد غالب العصيمي / Mohammed Ghaleb Alaosimi**.
- IDs checked: `SHR-2026-HK-0144`, `SHR-2026-WS01-0330` through `SHR-2026-WS09-0079`.
- The ten public PDF assets exist under `public/certificates/shiraa/`.
- Existing `lib/credentials-data.ts` and Neon Production `certificates` currently include only the first five workshops. The hackathon and workshops 6–9 must be added as separate credential records.
- The workshop and hackathon records must not be represented as a prize or award. Project rank 84/267 and team-space rank 24 are distinct contextual facts, not certificate classifications.
- Correct team roster identity: Mohammed Ghaleb Alaosimi (not “Mohammed Anwar”).

## Current website and data architecture

- `lib/credentials-data.ts`: canonical static catalog, currently **26 records**: 14 Cisco, 6 Edraak, 1 OpenJS/JSNAD, 5 EMC workshops.
- `app/credentials/CredentialsCenter.tsx`: existing search, issuer/domain/type filters, sort, statistics and bilingual presentation.
- `app/credentials/page.tsx`, `app/credentials/[slug]/page.tsx`: current credentials listing and detail routes.
- `app/certificates/page.tsx`, `app/certificates/[slug]/page.tsx`: separate certificates route family.
- `app/skills/SkillsExplorer.tsx`: existing skills page.
- Existing automated scripts: `scripts/audit-credentials.mjs`, `scripts/test-certificate-sync.mjs`, `scripts/test-credentials-center.mjs`, `scripts/test-certificate-pages.mjs`, `scripts/test-skills-explorer.mjs`.
- `prisma/schema.prisma` is absent from the repository tree. The live app has a PostgreSQL backend and migration lineage in `mghal-backend/postgres/`; historical `mghal-backend/migrations/` is explicitly not the production deployment mechanism.

## Neon Production — read-only inspection

Project: `mghal-portfolio-db`  
Project ID: `billowing-snow-49569906`  
Default branch: `main` (`br-morning-cherry-b9l25msz`)  
Database: `mghal_portfolio`

Read-only counts on 17 Dec 2026:

| Table | Rows |
|---|---:|
| `certificates` | 26 |
| `skills` | 21 |
| `_mghal_migrations` | 12 |

Certificate issuer distribution:

| Issuer | Published records |
|---|---:|
| Cisco Networking Academy | 14 |
| Edraak | 6 |
| Master EMC · Shiraa 2026 | 5 |
| OpenJS Foundation · The Linux Foundation | 1 |
| **Total** | **26** |

The 21 rows in `skills` are the site's general technical skill records (e.g. React, Next.js, PostgreSQL, Python). They are **not** the Credly Skills Wallet's 84 skills. Do not merge the two datasets or infer proficiency. The existing `certificates` table already has fields for issuer, category, credential ID, issue/expiry dates, verification URL, media IDs, description and publication state; no new table is justified yet. The `_mghal_migrations` ledger currently contains IDs `0001_core_platform` through `0012_project_stories_follows`.

No Neon writes, migrations, destructive SQL, or production data changes were performed during this audit.

## Reconciliation decisions and open items

1. Add two new Cisco records (Ethical Hacker and Introduction to Cybersecurity) to the existing 14; preserve the existing 14 and their exact identifiers.
2. Preserve all six Edraak records because all six public verification pages succeeded. Add the three in-progress courses only in a separate learning-progress area, never in completed credential totals.
3. Add the Shiraa hackathon plus four workshops (WS06–WS09) to the existing five workshop records, resulting in ten distinct completion certificates.
4. Preserve the existing OpenJS JSNAD record; it is separate from Cisco, Edraak and EMC.
5. Keep the 84 Credly Skills Wallet entries separate from the 21 existing portfolio skill records. Add per-credential skill associations only with source attribution.
6. Review the existing CMS/static-catalog mismatch before syncing. Use the current schema and migration ledger; no `prisma db push`.
7. PDF content extraction and visual confirmation of every original PDF remains a separate verification step; this audit confirms repository paths, Git blob identity, issuer-side public records and the existing matching report, but does not claim to have parsed every binary PDF in this run.

## Evidence files and tools

- `docs/certificates-inbox/MATCHING-REPORT.md` — prior matching decisions, image mappings, duplicate exclusions and publication reconciliation.
- `docs/certificates-inbox/README.md` — inbox scope and matching rules.
- `public/certificates/cisco/` — 16 PDFs.
- `public/certificates/edraak/` — screenshots; individual certificate PDFs also exist under `public/assets/certificates/` and repository root.
- `public/certificates/shiraa/` — 10 PDFs and 10 MHT verification captures.
- `mghal-backend/postgres/README.md` and `mghal-backend/migrations/README.md` — production migration instructions and historical migration caveats.
- Complete path/SHA/size inventory: `docs/MGHAL-CREDENTIALS-FILE-INVENTORY.json`.

**Safety status:** audit-only. No production deployment or database mutation.


## Phase 1 execution addendum — 17 December 2026

The Phase 1 automation completed its repository-state check before writing. The requested audit branch already existed at `45b7636fb058f2a3cf9a62192d6692fa8f6b0536`; it was reused rather than recreated or reset. Its prior inventory work was retained.

Additional durable artifacts were committed under `docs/credentials-audit/`:
- `normalized-credentials.json`: normalized snapshot of the 26 records in the audit branch's existing canonical `lib/credentials-data.ts`, including evidence pointers and field-confidence notes.
- `normalized-skills.json`: 53 distinct catalog tags extracted from the 26 canonical records. These are explicitly not mislabeled as the 84-item Credly Skills Wallet.
- `DUPLICATES-MISSING-CONFLICTS.md`: duplicate blob groups, unassigned assets, missing catalog records, and reconciliation decisions.
- `BACKUP-lib-credentials-data.md`: exact UTF-8 snapshot of the pre-Phase-1 canonical catalog source and its blob SHA.

The repository-wide path inventory remains `docs/MGHAL-CREDENTIALS-FILE-INVENTORY.json` (221 matching paths, 126 unique blobs, 56 repeated-blob groups). It includes the exact path, Git blob SHA and size for each matching path.

Important boundary: the GitHub repository connector exposes binary PDFs as metadata but does not decode PDF pages in this run. The inventory uses existing matching work, PDF filenames, Git blob identities and issuer verification evidence. Fresh page-by-page extraction/visual comparison of every PDF remains outstanding and is not represented as completed. The 84 individual Skills Wallet labels are also not duplicated into the normalized skill file because the complete item list is not embedded in the repository catalog; only the reported count is recorded with this limitation.

No application implementation files were changed. No production database, migration, environment setting, or deployment was changed. The audit branch's existing canonical catalog was snapshotted without editing it.
