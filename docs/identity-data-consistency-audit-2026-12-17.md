# M.GH.AL identity and content consistency audit

Date: 2026-12-17
Branch: `feature/mghal-audit-implementation-2026-12-17`
Scope: project status localization, credential inventory reconciliation, identity image references, research-source metadata, Labs/Diaries review.

## Repository baseline
- `main` points to `ba0f95d310a336a9896acd953e1e934c7a9aded4`.
- The shared feature branch was 11 commits ahead and 0 behind main at the follow-up inspection; see `docs/identity-photos-followup-2026-12-17.md` for the refreshed comparison and current branch findings. No reset, force-push, merge, or production action was performed.
- Changes in this pass are limited to project presentation and this audit document.

## Implemented
- Skills project cards now read both Arabic and English status/summary from `data/projects.ts`; the duplicated English override map was removed.
- English homepage featured project cards now read status and summary from the same project registry instead of a separate hard-coded copy map.
- This makes the Digital OS presentation derive from the canonical registry: Arabic `مرحلة تأسيس وقيد التطوير · غير معتمد كجاهز للإنتاج`; English `Foundation and in development · not declared production-ready`.
- No deployment-readiness claim was upgraded.

## Credential inventory — reconciliation required
- Canonical catalogue contains 26 records.
- Fresh record-by-record parsing of the canonical catalogue shows Cisco 14, Edraak 6, OpenJS 1, and EMC 5 (26 total). The earlier 15-Cisco count was a parsing error.
- Prior audit notes cited 14 Cisco records and 16 public Cisco badges on Credly. The current source count is 14, so the discrepancy is two items against the stated 16-badge profile count; the profile inventory could not be retrieved in this run.
- The canonical source has 14 Cisco entries, 11 of which carry individual Credly URLs; cisco-12 through cisco-14 have no verification URL. A 16-item profile count does not establish which two items are absent from the site catalogue. No badge was added or removed.
- Required reconciliation before editing: compare each Credly badge title, issuer, award date, badge UUID, and public verification URL against all 14 Cisco records; record unmatched entries separately. Do not use aggregate counts as proof.

## Identity portrait
- `lib/structured-data.ts` currently references `/profile-gallery/mghal-cultural-portrait-2026.png` for Person.image.
- `lib/seo.ts` defaults Open Graph/Twitter to `/profile-gallery/mghal-official-portrait-2026.png`.
- `app/about/page.tsx` explicitly uses the cultural portrait for localized social metadata.
- These references are inconsistent. No portrait was changed in this pass because choosing the canonical file requires owner-approved image identity and review of the actual image bytes. The earlier repository PR #141 proposes aligning Person schema with the official portrait; verify its head and CI before reusing or superseding it.

## Research, Labs, Diaries
- Research page links to NIST AI RMF, OWASP LLM Top 10, OWASP Agentic Applications Top 10 (2026), OWASP AISVS, and NIST SSDF. The page clearly labels these as references, not proof of completed research or formal alignment. Version/year and access-date metadata are not consistently stored next to each link; add a structured reference registry in a separate change after confirming the exact official publication/revision pages.
- Labs content currently uses labels such as learning path and planned isolated environment. These describe activity/readiness in one field; availability and activity type should be separated in a data model before changing bilingual UI.
- Diaries are database/API-driven through `getDailyPosts(50)`. This pass did not edit records or dates because authoritative source records and database read access were not available. Project diary entries should link to a known project slug only when the underlying post data explicitly identifies it.

## Verification and limitations
- Static source comparison confirms both Skills and English homepage now consume `Project.status` / `Project.statusEn` and summaries from the same registry.
- No npm scripts, typecheck, build, runtime, Credly authenticated inventory, or database-backed Diaries data were executed/read in this run.
- No new credentials, research claims, diary dates, image substitutions, migrations, or production changes were made.
