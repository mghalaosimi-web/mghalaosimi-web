# M.GH.AL — Data Catalog Reconciliation Snapshot

**Snapshot:** 2026-12-18  
**Source:** Read-only `COUNT(*)` and schema catalog queries on Neon Production main and Staging.  
**No row content or private user data was read. No database writes were made.**

## 1. Production vs Staging counts

| Table/domain | Production main | Staging | Interpretation |
|---|---:|---:|---|
| projects | 21 | 26 | Staging contains five additional rows |
| published projects | 19 | 25 | Publication state differs |
| visible-in-portfolio projects | Field absent | 19 | Staging visibility rule is new |
| certificates | 33 | 33 | Same record count |
| certificates with verification URL | 33 | 33 | All records have verification URL |
| certificates with `source_key` | Column absent | 33 | Staging adds a stable source/route key |
| skills | 21 | 39 | Staging adds 18 records |
| published skills | 21 | 39 | All counted skill records are published |
| technologies | 53 | 53 | Same record count |
| education | 1 | 1 | Same record count |
| identity profiles | 2 | 2 | Same record count |
| organizations | Table absent | 2 | New Staging domain |
| organization repositories | Table absent | 10 | New Staging relationships |
| institutions | Table absent | 2 | New Staging domain |
| institution people | Table absent | 3 | New Staging relationships |
| institution repositories | Table absent | 3 | New Staging relationships |
| resume sections | Table absent | 12 | New Staging domain |
| profile links | Table absent | 7 | New Staging domain |
| Credly skill wallet | Table absent | 84 | New Staging domain |
| learning progress | Table absent | 3 | New Staging domain |
| daily posts | 19 | 19 | Same record count |
| followers | 1,548 | 1,546 | Two-row difference; reconcile snapshot/write history |
| media | 0 | 0 | No rows in either database at snapshot |
| articles | 0 | 0 | No rows in either database at snapshot |
| achievements | 0 | 0 | No rows in either database at snapshot |

## 2. Code-to-database identity reconciliation

### Credentials
The current code catalog `lib/credentials-data.ts` contains 33 records with stable code IDs such as `cisco-01`, `edraak-01`, `emc-01` and `jsnad-01`. The Production database has 33 rows but does not have a `source_key` column; only seven code IDs match the descriptive database slugs literally. Staging adds `source_key` and maps all 33 code IDs exactly to their corresponding database records. This proves the Staging source-key mapping is materially important for stable detail routes and source traceability.

### Projects
The current `data/projects.ts` code catalogue contains 19 slugs. Staging has 19 portfolio-visible rows, but the sets are not identical: `fixtrack` exists in code but not in the Staging project table, while `abdulmalik-erp` is portfolio-visible in Staging but is not in the current code catalogue. Seven other Staging database-only rows are hidden from portfolio visibility. Do not assume equal counts mean equal content.

### Organizations and institutions
The two slugs in `data/organizations.ts` match the two Staging organization slugs exactly. The two institutional records in Staging correspond to Al-Manar College and EduNivora represented in the current institution page. Current Production has no normalized tables for these domains.

## 3. Important schema/data differences

### Credentials
- Both environments contain 33 certificate records and all 33 have `verification_url`.
- Production does not have a `source_key` column.
- Staging has `source_key` for all 33 records.
- This field is part of the new stable route/source identity work. It must be integrated without breaking existing slugs or legacy `/certificates` aliases.

### Projects
- Production has 21 rows, 19 published and 20 non-archived.
- Staging has 26 rows, 25 published, and 19 visible in the portfolio.
- Staging separates publication from portfolio visibility and adds division/ownership metadata.
- Do not equate `published` with `visible in portfolio`; these are different lifecycle concepts.

### Skills and Credly
- Production has 21 skill records.
- Staging has 39 skill records and a separate Credly wallet of 84 entries.
- The 84 Credly entries must remain separate from the curated skills table unless an explicit, field-mapped synchronization contract is approved.

### Organizations and institutions
- Production main has no organizations/institutions catalog tables.
- Staging has two organizations, ten organization repositories, two institutions, three institution people and three institution repositories.
- Repository links and institutional affiliations must not be confused with project ownership or employment.

### Resume and profile links
- Staging has 12 resume sections and seven profile links; Production has no corresponding tables.
- These records require review against the current public CV and identity links before they become the source of truth.

### Followers
- Production has 1,548 follower rows and Staging has 1,546.
- The difference is not explained by this read-only snapshot. Review branch creation time and any subsequent test writes before treating it as loss or corruption.

## 3. Empty content tables

Both environments currently return zero rows for:
- `media`
- `articles`
- `achievements`

This means those tables are not currently populated in the captured databases, even though related API/UI code exists. Do not treat a route or CRUD handler as proof of populated content.

## 4. Reconciliation rules

1. Use the canonical roadmap's domain model and source-of-truth rules.
2. Preserve all 33 credential records and verification URLs.
3. Add stable source keys only through reviewed, additive SQL migrations.
4. Preserve the existing public slug routes and redirect behavior.
5. Reconcile 21 Production projects against 26 Staging projects by stable IDs and repository evidence; do not blindly insert all rows.
6. Keep project publication, portfolio visibility, development status and ownership as distinct fields.
7. Keep the Credly wallet separate from curated skill claims.
8. Preserve organization/institution relationships without implying ownership or employment.
9. Reconcile the 1,548 vs 1,546 follower difference from a known snapshot and audit history.
10. Keep empty articles/media/achievements tables distinct from code-backed static content.

**This is a count-level reconciliation snapshot. It does not validate every row's content or approve a data migration.**

## 2026-12-18 read-only refresh

- Production remains at 13 ledger rows; Staging remains at 22. First 13 ledger IDs/checksum labels/applied timestamps match; Staging alone contains 0014–0022.
- Read-only schema comparison confirms Staging has nine additional catalog tables and new localized/project/credential/profile/skill fields, indexes, foreign keys and runtime grants. See PHASE0_BASELINE_REPORT_2026-12-18.md section 17.1 for the exact structural summary.
- Staging has 26 project rows, 25 published and 19 portfolio-visible. The staged seed explicitly marks nasr-market-pro and humanity-system published and portfolio-visible. This conflicts with the owner's existing public-portfolio exclusion for those projects. Do not promote Staging catalog migrations/data to Production in the current state.
- No database writes were issued. This is a reconciliation blocker, not an approved data correction.
