# M.GH.AL Public Experience — Improvement Backlog

Audit date: 2026-12-21  
Source baseline: PR #206 head `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`

This backlog records follow-up work only. No implementation changes were made as part of the audit.

## P1 — Before PR #206 can be considered ready

### IMP-001 — Resolve desktop primary-navigation geometry failure
- Linked defect: AUDIT-001
- Reproduce the failing 1440px Arabic header assertion.
- Inspect the rendered bounding boxes for all 13 links and nav container.
- Correct layout constraints without hiding navigation destinations or weakening the assertion.
- Add/retain equivalent EN assertion and capture both screenshots.
- Acceptance: all anchors fully inside nav; no text clipping; no horizontal page overflow; CI acceptance succeeds.

## P2 — Before public release quality sign-off

### IMP-002 — Complete English diary localization
- Linked defect: AUDIT-002
- Inventory all stories rendered in `/en/diaries` and their detail routes.
- Add editorially reviewed English copy or exclude unlocalized card summaries from English presentation.
- Acceptance: no unintended Arabic paragraphs in English diary routes; project names and claims remain accurate.

### IMP-003 — Localize homepage project summaries
- Linked defect: AUDIT-003
- Trace homepage project card data and locale selection.
- Ensure each English card has an approved English title, summary and status.
- Acceptance: all visible project cards on `/en` are consistently English and status-accurate.

### IMP-004 — Verify localized metadata for institutions
- Linked defect: AUDIT-004
- Re-test `/institutions` and `/en/institutions` with persistent locale state.
- Compare document title, description, canonical, hreflang and OG metadata.
- Acceptance: each locale emits its own correct metadata and reciprocal language alternates.

### IMP-005 — Review About content density
- Linked defect: AUDIT-007
- Review full-page captures at mobile and desktop for content density, repeated content and hierarchy.
- Consider in-page section navigation or progressive disclosure only if usability evidence supports it.
- Acceptance: professional and personal tracks remain distinct, complete and navigable; no unnecessary repeated blocks.

### IMP-006 — Establish actual asset delivery baseline
- Linked defect: AUDIT-005
- Trace asset usage and determine which large images/PDFs load in the first viewport.
- Measure actual transferred bytes, srcset selection, lazy-loading and cache policy.
- Acceptance: no unneeded large asset is downloaded during initial view; archival documents remain accessible.

### IMP-007 — Establish CSS ownership and payload map
- Linked defect: AUDIT-006
- Map global stylesheets, design tokens, component styles and route consumers.
- Inspect production CSS chunks by route and identify duplicate selectors/cascade conflicts.
- Acceptance: each shared token has an owner; no stylesheet is removed without consumer and visual-regression evidence.

## P3 — Later improvements after evidence collection

- Complete all nine viewport widths for all principal routes.
- Add browser-level journeys for More menu, mobile bottom navigation, language switch, theme persistence, browser back/forward and search.
- Add automated AR/EN copy consistency checks for dynamic content sources.
- Add per-route accessibility checks and manual keyboard/screen-reader verification.
- Add a repeatable production Lighthouse/CWV measurement workflow with saved JSON artifacts and medians.

## Do not change without separate evidence/authorization

- Do not convert `force-dynamic` routes to static/ISR until publication invalidation, freshness, access control and privacy are mapped.
- Do not delete legacy CSS/assets based on filename or apparent duplication.
- Do not alter production data, migrations, authentication, database, D1 or deployment settings as part of this audit.
- Do not invent project completion states, credential details or performance claims.
