# MGH-P7-IDN-001 — Canonical identity source and alias alignment

- Phase: 7 — Core Identity & CV Modules
- Status: **PARTIAL — STATIC IDENTITY FOUNDATION IMPLEMENTED; FINAL VERIFICATION PENDING**
- Branch: `feat/phase7-identity-cv-central-2026-12-19`
- Depends on: MGH-P7-CV-001 (bilingual CV baseline alignment)
- Data impact: no database writes; no schema changes; no production API or Cloudflare Worker changes.
- Deployment: intentionally not performed.

## Implemented

1. Added `lib/identity.ts` as the typed canonical source for the public identity facts used by the Next.js metadata and Person JSON-LD.
2. Centralized the owner-provided Arabic name variants:
   - محمد غالب ناصر العصيمي
   - محمد غالب العصيمي
   - محمد العصيمي
3. Centralized the English names:
   - Mohammed Ghaleb Alaosimi
   - Mohammed Alaosimi
4. Centralized the M.GH.AL brand, approved public role, Information Technology academic field, Al-Manar institution name, Yemen location, official portrait path, ORCID identifier, and public account links.
5. Updated root layout, homepage, and About metadata to consume the canonical identity source instead of maintaining separate descriptions.
6. Updated the shared localized social-metadata helper to use the canonical site origin, portrait, and English image alt text.
7. Reused the canonical Arabic and English names in metadata for Photos, Posts, Diaries, Skills, Projects, Research, and Contact.
8. Verified that the public search index contains the canonical Arabic and English name variants.
9. Connected the Arabic and English homepage, shared site header, footer links, and contact channels to canonical public profile URLs.
10. Updated the Arabic and English CV headings/metadata and moved both CV portraits to the approved official portrait asset.
11. Recorded the approved portrait's repository blob SHA and updated the responsive CV regression assertions.
12. Added the canonical identity test to the build chain and updated the master roadmap with the partial implementation state.
13. Updated Person JSON-LD to use the canonical name variants, public links, role, institution, name parts, ORCID identifier, and portrait.
14. Aligned the Arabic and English CV Person structured data with the same public name variants, canonical role, and all six public profile links.
15. Updated the existing structured-data regression assertions to check the canonical source.

## Deliberately not changed

- No new `/profile` route was created. `/about` remains the canonical profile page.
- No image was generated, deleted, or overwritten. The owner-approved `mghal-official-portrait-2026.png` asset is now the primary image across both homepages, About page content and social metadata, and both CV editions; the prior cultural portrait remains archived in the repository.
- No education dates, academic status, or identity-profile database rows were overwritten. Existing database identity and education records are older than the current approved public wording and require a source reconciliation.
- No new database table or migration was introduced.
- No administrator API fields were added for aliases, social links, CV sections, or CV versions.
- No production data, secrets, Neon branch, Cloudflare Worker, Vercel deployment, or production configuration was changed.

## Database and administration dependency

The current `identity_profiles` table supports one Arabic and one English row with name, professional title, headline, biography, location, avatar reference, and publication flag. It has no normalized alias, public-link, CV-section, or CV-version records.

The generic admin CRUD exposes the existing identity fields, but not the missing normalized records. The PostgreSQL repository still has overlapping historical migration directories and no confirmed single canonical runner/checksum process. Therefore this task establishes a safe canonical application-level identity source without pretending that the admin UI can yet edit all identity fields.

Before the dynamic identity/CV management layer is implemented:

1. Reconcile all 13 production ledger entries against the exact SQL files.
2. Confirm one canonical migration source, manifest, checksum policy, locking and execution path.
3. Define additive PostgreSQL records for aliases, public links, CV sections, and CV revisions only after checking for equivalent existing storage.
4. Test the proposed schema and migration path on an isolated Neon branch.
5. Review admin API validation, authorization, audit history, localization, and public publication behavior.
6. Obtain separate explicit approval before any Production migration.

## Acceptance checklist

- [x] Canonical owner-provided names and public role are represented in one typed module.
- [x] Home and About metadata use the canonical module.
- [x] Person JSON-LD uses the canonical module.
- [x] Both CV structured-data blocks include the same public aliases.
- [x] Arabic/English homepage, shared header/footer, and contact surfaces use canonical public profile URLs.
- [x] The About page and both CVs use the approved official portrait; both CVs include the canonical public name variants.
- [x] The approved portrait asset path and Git blob SHA are recorded.
- [x] A dedicated regression script is included in the build.
- [x] No `/profile` route was introduced.
- [x] No production data or schema was changed.
- [ ] Final CI and TypeScript/build checks pass on the complete release candidate.
- [ ] Dynamic admin editing, normalized aliases/links, CV sections and version history are implemented after migration governance is resolved.
- [ ] Final bilingual/responsive/browser acceptance is completed in Phase 17.

## Next dependency-ready work

Continue the Phase 7 CV source/compiler design and profile presentation using the existing static CV routes. Keep the public HTML/PDF output bilingual and evidence-led. In parallel, complete the migration-governance investigation; do not block safe frontend/source work on production schema changes.
