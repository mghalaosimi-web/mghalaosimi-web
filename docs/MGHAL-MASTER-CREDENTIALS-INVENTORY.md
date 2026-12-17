# M.GH.AL — Master Credentials Inventory & Evidence Audit

**Audit date:** 17 December 2026  
**Repository:** https://github.com/mghalaosimi-web/mghalaosimi-web  
**Audit baseline:** `main` @ `618a70c50877f91012ec9c8895ff84e749754dd9` (before the credentials catalog merge).  
**Initial implementation:** `feat/credentials-complete-catalog-2026`; PR #146 merged into `main` as `c3924b596bd336ca78f6744d1a1c2559262bf794`.  
**Current release-hardening branch:** `feat/credentials-release-hardening-final-2026-12-17`.
**Audit artifacts:** committed to this branch during this phase

## Executive inventory

- Repository tree: 743 entries, 653 file blobs.
- Credential-related paths identified by filename/path matching: **221**.
- Unique Git blob SHAs among those paths: **126**.
- Repeated blob groups: **56**. Repeated paths with identical Git blob SHA are storage duplicates, not additional credentials.
- Cisco production certificate folder: **16 PDF files**.
- Shiraa production folder: **10 certificate PDFs** (one hackathon + nine workshops) and **10 saved MHT verification-page captures**.
- Edraak: **6 existing credential records**, each with an individual public verification URL that was checked successfully; five are listed in the newly supplied Edraak record and the sixth is the older UI/UX Design record, independently verified by Edraak.
- The repository contains an existing canonical credential catalog in `lib/credentials-data.ts` and a current credentials center at `/credentials`, with `/credentials` as the canonical archive, `/certificates` as a locale-aware redirect alias, and `/skills` linking to the separate Credly wallet.

## Platform evidence

### Cisco / Credly

- Public Credly profile lists **16 Cisco badges**, each marked Issued; no expired/revoked item appeared in the profile extract.
- All 16 supplied badge public URLs were fetched; the returned records identify the badge title, Cisco issuer and holder name **Mohammed Ghaleb Alaosimi**.
- All 16 PDFs in `public/certificates/cisco/` were text-extracted; each holder name and issue date matches its corresponding Credly badge record.
- Per-badge skill mapping contains **171 skill associations across all 16 badges**, with English and Arabic labels. Five lists are explicitly visible in public Credly badge Skills sections; eleven are transcribed from the supplied Credly profile master record snapshot dated 17 Dec 2026. Their provenance is distinguished in the detail UI.
- The Credly Skills Wallet contains **84 unique English skill labels**. It remains a separate wallet-wide list, not a count of unique skills across badge detail pages and not the same as the site's 21 general portfolio skills.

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

## Original-file extraction and identity checks

- **Cisco:** all 16 PDFs under `public/certificates/cisco/` were text-extracted. Each returned `Mohammed Ghaleb Alaosimi` and an issue date matching the corresponding Credly record. All 16 individual Credly public pages were also fetched.
- **Edraak:** four original PDFs (UI/UX Design, Interaction Design Fundamentals, UX Design, User Interface Design Principles) were text-extracted; they identify `Mohammed Ghaleb Nasir Al-Aosimi` and the dates recorded in the catalogue. The Communications Skills and UX Research screenshot previews were not OCR-extractable in this run; their issuer verification pages succeeded.
- **Shiraa:** the hackathon PDF text extraction confirmed EMC, the holder, project/team and certificate ID. Nine workshop PDFs did not return extractable text through the PDF reader, but all ten saved MHT verification snapshots were parsed and each contains the exact certificate ID, “شهادة صحيحة ومعتمدة”, and `محمد غالب العصيمي Mohammed Ghaleb Alaosimi`; all ten live issuer verification pages also succeeded.
- **Non-owner file found:** `public/assets/certificates/PythonEssentials1Update20260725-20-uj3hqq.pdf` extracts as `Arfat Abdullah Alkamly`, issued 25 Jul 2026. It is not Mohammed's credential and is not linked or counted. The published Cisco Python Essentials PDF extracts as `Mohammed Ghaleb Alaosimi`, issued 26 Jul 2026. Keep the former excluded from the M.GH.AL record.
- The two Shiraa WS01 inbox PDFs have different blob hashes but the same issuer credential ID; only the canonical filename without `(1)` is linked. They are not two credentials.

## Current website and data architecture

- At the audit baseline, `lib/credentials-data.ts` held **26 records** (14 Cisco, 6 Edraak, 1 OpenJS/JSNAD, 5 EMC workshops). The implemented catalog now contains **33 records** (16 Cisco, 6 Edraak, 1 OpenJS/JSNAD, 10 EMC completion certificates).
- `app/credentials/CredentialsCenter.tsx`: existing search, issuer/domain/type filters, sort, statistics and bilingual presentation.
- `app/credentials/page.tsx`, `app/credentials/[slug]/page.tsx`: current credentials listing and detail routes.
- `app/certificates/page.tsx`, `app/certificates/[slug]/page.tsx`: separate certificates route family.
- `app/skills/SkillsExplorer.tsx`: existing skills page.
- Existing automated scripts: `scripts/audit-credentials.mjs`, `scripts/test-certificate-sync.mjs`, `scripts/test-credentials-center.mjs`, `scripts/test-certificate-pages.mjs`, `scripts/test-skills-explorer.mjs`.
- `prisma/schema.prisma` is absent from the repository tree. The live app has a PostgreSQL backend and migration lineage in `mghal-backend/postgres/`; historical `mghal-backend/migrations/` is explicitly not the production deployment mechanism.

## Phase 2 implementation — current state after merge

- Phase 2 is merged into `main` at `543f76d77487bdfb4491e498098dcac8472fc559`. This supersedes the earlier PR #146 / release-branch references above, which describe the preceding implementation stage only.
- Canonical application catalog: 33 records — 16 Cisco, 6 Edraak, 1 OpenJS and 10 EMC/Shiraa.
- Cisco badge skills: 16 bilingual badge lists, 171 badge-skill associations, with provenance split between five public Credly badge-page sources and eleven Credly profile-record sources.
- Separate Credly Skills Wallet: 84 entries. These are not the 171 badge associations or the 21 general portfolio skills.
- Edraak learning progress: three in-progress courses are displayed separately and excluded from completed credential totals.
- Route and navigation behavior: `/certificates` is a locale-aware redirect to the canonical credentials archive; `/skills` links to `/credentials#credly-skills-wallet`; homepage counts are derived from the canonical catalog and wallet data.
- Normalized audit artifacts are committed: `normalized-credentials.json` (33 records), `normalized-skills-wallet.json` (84 skills), and `normalized-edraak-progress.json` (3 courses).
- Migration 0013 and its status documentation are present. The repository documentation records its additive/idempotent application and post-migration counts. This document review does not independently connect to Neon or mutate Production.
- GitHub Actions quality checks completed successfully on the Phase 2 merge commit. Vercel deployment checks were blocked by the account's daily build-rate limit; therefore this repository verification does not claim that Production has been deployed with the new catalog.

## Historical reconciliation notes

The preceding sections preserve the original evidence-gathering baseline and decisions made before Phase 2. Items in the old “Reconciliation decisions” list that say records “must be added” are historical action notes, not outstanding work: the two Cisco badges and five Shiraa records have since been added, bringing the canonical catalog from 26 to 33 records. The three Edraak in-progress courses remain separate from completed credentials.

## Evidence files and tools

- `docs/certificates-inbox/MATCHING-REPORT.md` — prior matching decisions, image mappings, duplicate exclusions and publication reconciliation.
- `docs/certificates-inbox/README.md` — inbox scope and matching rules.
- `public/certificates/cisco/` — 16 PDFs.
- `public/certificates/edraak/` — screenshots; individual certificate PDFs also exist under `public/assets/certificates/` and repository root.
- `public/certificates/shiraa/` — 10 PDFs and 10 MHT verification captures.
- `mghal-backend/postgres/README.md` and `mghal-backend/migrations/README.md` — production migration instructions and historical migration caveats.
- Normalized credential catalog (33 records): `docs/credentials-audit/normalized-credentials.json`.
- Normalized Credly Skills Wallet (84 entries): `docs/credentials-audit/normalized-skills-wallet.json`.
- Normalized Edraak in-progress courses (3): `docs/credentials-audit/normalized-edraak-progress.json`.
- Complete path/SHA/size inventory and duplicate blob groups: `docs/MGHAL-CREDENTIALS-FILE-INVENTORY.json` and `docs/MGHAL-CREDENTIALS-DUPLICATE-REPORT.md`.

**Safety status:** Neon Production migration 0013 applied and verified. PR #146 is merged; the current follow-up release branch contains route/SEO hardening, all 16 bilingual Cisco badge-skill lists with source attribution, normalized audit records and regression tests. Vercel Production deployment is still pending; the live site remains on the previous 26-record deployment because Vercel rejected new deployments under the daily quota.
