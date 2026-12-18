# MGH-P7-IDN-001 — Canonical public identity foundation

**Status:** PARTIAL — static source and public metadata integration implemented; dynamic CMS ownership remains deferred.

## Scope delivered

- Added `lib/identity.ts` as the canonical, bilingual, code-level identity source.
- Consolidated the owner-approved Arabic name variants: `محمد غالب ناصر العصيمي`, `محمد غالب العصيمي`, and `محمد العصيمي`.
- Consolidated the English public name, short brand identity, role line, academic field, institution, official website, approved portrait path, and public profile links.
- Updated homepage and About metadata to consume the canonical Arabic/English biographies and names.
- Updated the shared Person/ProfilePage/WebSite JSON-LD graph to consume canonical names, aliases, role, description, institution, portrait, and `sameAs` links.
- Updated the homepage, English homepage, shared header, and Arabic/English contact channels to consume canonical public profile URLs.
- Aligned Arabic and English CV JSON-LD alternate names with the canonical alias set.
- Added a dedicated regression test and wired it into the production build test chain.
- Kept the existing `/about` and CV routes. No `/profile` route was introduced.

## Data integrity decisions

- No production database records were modified.
- No PostgreSQL migration was created or applied.
- No Cloudflare Worker or Vercel deployment was changed.
- The approved official portrait path was verified to exist in the repository.
- The institution label remains **Al-Manar College for Science and Technology**; no unsupported university title was substituted.
- No cybersecurity-specialist title or unsupported achievement was added.

## Deferred work / exit-gate gaps

This task does not complete Phase 7. The following remain:

1. A reviewed identity/alias record in the admin-managed content model.
2. A safe, unified PostgreSQL migration runner and migration governance before any schema changes.
3. Admin CRUD and audit history for identity aliases and public links.
4. Education record reconciliation against owner-approved source evidence.
5. CV section/version records, templates, and controlled HTML/PDF generation.
6. Profile privacy controls and field-level public/private rules.
7. End-to-end validation of all localized metadata and public surfaces in CI.

## Verification

- New static assertions cover alias consistency, canonical public links, metadata consumers, JSON-LD integration, and the absence of a new `/profile` route.
- The full GitHub Actions suite must pass on the final branch before merge.
- No local build or test is claimed by this document; CI is the authoritative execution record.

## Rollback

Revert the identity-source and consumer commits on this feature branch. No data migration rollback is needed because no database changes were made.

## Portrait provenance

- Public portrait asset: `public/profile-gallery/mghal-official-portrait-2026.png`.
- Git blob SHA verified on this feature branch: `3ba1303a8a4d5fe9a1c7d7b98f4a678819609a6d`.
- The asset is referenced consistently by the canonical identity source, Arabic/English homepages, About social metadata, Arabic/English CVs, and shared structured data.
- The older cultural portrait file remains in the repository as a historical asset, but it is no longer used as the primary portrait by the CV pages. No existing photo asset was deleted or overwritten.
