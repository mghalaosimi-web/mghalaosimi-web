# Credential Audit — Duplicate, Missing & Conflict Register

Audit date: 17 December 2026  
Branch: `feat/master-credentials-refresh-2026-12-17`  
Scope: repository-wide credential-related paths and canonical catalog.

## Confirmed inventory
- 221 credential-related paths were enumerated; 126 unique Git blob SHAs; 56 repeated-blob groups.
- Current canonical static catalog at audit branch: 26 records (14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC workshops).
- Expected reconciled collection: 33 records (16 Cisco, 6 Edraak, 1 OpenJS, 10 Shiraa).
- Repository production asset directories contain 16 Cisco PDFs, 6 Edraak evidence images, and 10 Shiraa PDFs plus 10 MHT verification captures.

## Duplicates and alternates
- `CybersecurityDefenseAnalystCareerPathv120261112-20-as0po8.pdf` and `...-hshmai.pdf` share identical Git blob SHA `ae626d3b7837db0b4e0971f99c382337ac0aa9c0`; count once.
- Shiraa WS01 has two distinct PDF blobs; the canonical published PDF is the one mapped in the asset report. The suffixed `(1)` variant remains unassigned pending visual/content comparison.
- Python Essentials has two badge-style exports with different SHAs and dates in filenames; preserve both as evidence and do not create two badges.
- Data Science Essentials and Endpoint Security each have badge-style exports as well as holder-specific course-completion PDFs; the latter are the preferred record attachments in the matching report.
- Repeated Git blob SHA across multiple directories represents copied storage assets, not separate credentials.

## Missing / unresolved
- Current branch catalog omits two Cisco badges relative to the 16-item Credly profile snapshot: Ethical Hacker and Introduction to Cybersecurity. Their original PDFs are present in `public/certificates/cisco/`.
- Current branch catalog contains only five Shiraa workshop records and omits the hackathon certificate plus WS06–WS09, although all ten PDFs are present under `public/certificates/shiraa/`.
- Edraak course certificate pages may require account access; issuer verification URLs for six existing records are recorded in the canonical catalog. No account login was attempted.
- Five records have no confidently matched PDF in the previous matching report: Edraak Communications Skills, Edraak UX Research, Cisco Operating Systems Support, Cisco English for IT 1, and OpenJS JSNAD. Existing images/verification references must be preserved.
- PDF binaries could not be fully extracted through the GitHub text-file connector in this audit run. This report uses repository SHA/size metadata and previously recorded content-matching evidence; it does not claim fresh page-by-page visual review of all PDFs.

## Conflicts requiring explicit treatment
1. **Edraak count:** supplied latest list says five completed; repository has a sixth UI/UX Design record with its own certificate PDF, credential ID and issuer verification URL. The prior audit says the issuer page confirmed it. Preserve all six; do not discard the sixth absent issuer revocation/correction.
2. **Cisco total:** current canonical catalog has 14 records, while the supplied Credly snapshot says 16 issued badges. The two missing titles are present as PDFs and must be matched by badge IDs before canonical catalog addition.
3. **Shiraa team identity:** older source material says “Mohammed Anwar” for the owner slot. Canonical owner identity is Mohammed Ghaleb Alaosimi / محمد غالب العصيمي. Use the canonical identity once; never create a second person.
4. **Shiraa standings:** project rank 84/267 and team-space rank 24 are separate metrics; neither is a prize/award credential.
5. **Skills provenance:** 84 is the owner-reported Credly Skills Wallet count. It is not the count of distinct skills across badge detail pages and must not be merged with the site's 21 general skills or catalog tags.

## Safety decisions
- No certificate, badge, skill, date or credential ID was invented.
- No valid old catalog record or source asset was deleted.
- No application implementation file, database, migration, production environment or deployment was changed.
