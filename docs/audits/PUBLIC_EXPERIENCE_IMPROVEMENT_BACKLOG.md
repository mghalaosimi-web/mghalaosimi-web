# M.GH.AL Public Experience — Improvement Backlog

Audit date: 2026-12-21  
Source baseline: PR #206 head `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`

This backlog records follow-up work only. No application implementation changes were made as part of the audit.

## P1 — Before PR #206 can be considered ready

### IMP-001 — Correct the About navigation acceptance assertion
- Linked finding: AUDIT-001
- Separate visible direct navigation links from hidden More-menu links.
- While More is closed, verify the six direct links and More summary are visible and within bounds.
- Open More, then verify all seven secondary links, bounds, focus order and keyboard operation.
- Keep the test strict; do not hide destinations or remove the disclosure to make CI pass.
- Acceptance: AR/EN at 1440px; all visible links fully within bounds; dropdown links visible only after opening; CI passes and screenshots upload.

## P2 — Before public release quality sign-off

### IMP-002 — Complete English diary localization
- Linked finding: AUDIT-002
- Inventory story cards and detail routes.
- Add reviewed English copy or suppress unlocalized descriptions on EN routes.
- Acceptance: no unintended Arabic paragraphs in English diary routes; claims/status remain accurate.

### IMP-003 — Localize homepage project summaries
- Linked finding: AUDIT-003
- Trace homepage project card data and locale selection.
- Acceptance: all visible project summaries on `/en` are English and status-accurate.

### IMP-004 — Verify localized institutions metadata
- Linked finding: AUDIT-004
- Re-test `/institutions` and `/en/institutions` with persistent locale state.
- Compare title, description, canonical, hreflang and OG metadata.
- Acceptance: each locale emits its own correct metadata and reciprocal alternates.

### IMP-005 — Review About content density
- Linked finding: AUDIT-007
- Review full-page captures at mobile and desktop for density, repetition and hierarchy.
- Acceptance: professional and personal tracks remain distinct, complete and navigable.

### IMP-006 — Establish actual asset delivery baseline
- Linked finding: AUDIT-005
- Trace large asset consumers; measure first-viewport downloads, responsive variants, lazy loading and cache policy.
- Acceptance: no unnecessary large asset is fetched during initial view; archival documents remain accessible.

### IMP-007 — Establish CSS ownership and payload map
- Linked finding: AUDIT-006
- Map global stylesheets, tokens, component styles and route consumers.
- Acceptance: each shared token has an owner; no stylesheet is removed without consumer and visual-regression evidence.

## P3 — Later improvements after evidence collection

- Complete all nine viewport widths for principal routes.
- Add journeys for More, mobile bottom navigation, language/theme persistence, browser back/forward and search.
- Add automated AR/EN content consistency checks.
- Add per-route accessibility checks and manual keyboard/screen-reader verification.
- Add repeatable production Lighthouse/CWV measurement with saved JSON artifacts and medians.

## Do not change without separate evidence/authorization

- Do not convert `force-dynamic` routes until publication invalidation, freshness, access control and privacy are mapped.
- Do not delete legacy CSS/assets based on filename or apparent duplication.
- Do not alter production data, migrations, authentication, database, D1 or deployment settings as part of this audit.
- Do not invent project completion states, credential details or performance claims.


## CI follow-up — 2026-12-21 / PR head `96d0ed6`

- Reproduced the About acceptance failure in workflow `50682687063`, job `156391630457`, at `scripts/capture-about-acceptance.mjs:78` for Arabic `المنشورات`.
- Keep the test-harness correction as a release-blocking P1: test direct links and the More summary while closed, then expand More and test all secondary links and keyboard behavior.
- Confirmed that dependency audits, targeted checks, lint, typecheck, production build, admin acceptance, certificate acceptance and mobile diary/home captures passed before this failure.
- Do not mark the broader route/theme/viewport matrix complete: organization captures and the bilingual content matrix were skipped.
