# CSS Cascade and Ownership Inventory — M.GH.AL Public Experience

**Purpose:** PE-005 dependency inventory before any global stylesheet consolidation. This document intentionally does not reorder or remove CSS.

## 1. Root App Router load order

Observed in `app/layout.tsx` (import order is significant):

1. `app/globals.css`
2. `app/mghal-portfolio.css`
3. `app/certificates/certificate-ui.css`
4. `app/site-experience-v1.css`
5. `app/ecosystem-redesign.css`
6. `app/accessibility-contrast-fixes.css` — final, narrowly scoped WCAG contrast overrides; loaded after the existing cascade so measured foreground corrections win without reordering legacy styles.
7. In document head: `/assets/design-tokens.css`
8. In document head: `/assets/social-engagement.css`

The linked public CSS is not a module import in the same source list; it participates in the rendered document cascade and must be considered separately when evaluating precedence.

## 2. Ownership map (initial source-based classification)

| Stylesheet | Initial responsibility / evidence | Scope | Risk before changing |
|---|---|---|---|
| `app/globals.css` | Global legacy and specialized rules; includes AEGIS-TITAN diagram styling in inspected source | Global | High: broad selectors and historical embedded rules |
| `app/mghal-portfolio.css` | Shared M.GH.AL editorial/archive/card/skill and shell styling using semantic aliases | Global shared layer | High: broad selectors reused by several routes |
| `app/certificates/certificate-ui.css` | Credential/certificate presentation | Imported globally from root layout | Medium-high: may affect both archive/detail and legacy compatibility |
| `app/site-experience-v1.css` | Later shared experience layer; shell/footer/navigation and editorial surface refinements | Global shared layer | High: intentional cascade override layer |
| `app/ecosystem-redesign.css` | Ecosystem redesign compatibility and overrides | Global shared layer | High: ecosystem compatibility overrides |\n| `app/accessibility-contrast-fixes.css` | Evidence-based WCAG contrast corrections for measured public text states | Global, scoped to affected selectors and themes | Medium: final contrast-only overrides; no layout or content changes |
| `public/assets/design-tokens.css` | Canonical brand primitives and semantic token aliases | Linked globally in head | High: token contract consumed by app and legacy static pages |
| `public/assets/social-engagement.css` | Engagement controls and interaction surfaces | Linked globally in head | Medium: shared engagement surfaces |

## 3. Route-specific and legacy styles

Observed route-local styles include (not exhaustive):
- `app/home.css`
- `app/contact/contact.module.css`
- `app/projects/projects.css` and `app/projects/projects-v2.css`
- `app/organizations/organizations.css`
- `app/organizations/edunivora/edunivora.css`
- `app/institutions/institutions.css`
- `app/certificates/certificate-ui.css`
- `app/language/language.css`

Public legacy styles include `public/assets/admin.css`, `foundation.css`, `theme.css`, `mghal-experience.css`, `corporate-ui.css`, `home.css`, `projects.css`, `credentials.css`, `certificates-page.css`, `brand-home.css`, `brand-resume.css`, `education-page.css`, `research-hub.css`, `section-rail.css`, `social-engagement.css`, and other feature files. The static admin styles are a separate surface and must not be altered as part of public shell consolidation without explicit scope.

## 4. Existing evidence and constraints

- `scripts/audit-design.mjs` reads the root layout, global CSS, tokens, selected route CSS, and legacy experience/theme styles. It checks the shared token contract; it is not a complete CSS selector dependency graph.
- `scripts/test-navigation.mjs` reads the shell CSS, layout, tokens and legacy section rail CSS/JS.
- `scripts/audit-pwa.mjs` reads the shell CSS and legacy site runtime.
- The performance review dated 2026-12-17 explicitly warns that splitting/removing render-blocking styles without a dependency audit risks cross-route regressions.
- No CSS file has been deleted or reordered as part of this inventory.

## 5. Required next-stage dependency audit

1. Build selector ownership and duplicate-selector reports for all root-imported stylesheets.
2. Trace route-specific imports and all public HTML `link`/inline style references.
3. Identify cascade collisions (same selector/property with conflicting declarations), custom-property dependencies and specificity escalation.
4. Capture computed-style baselines in light/dark and Arabic/English at 375/768/1440 before changing load order.
5. Migrate one bounded selector family at a time; retain compatibility aliases until consumers are proven absent.
6. Re-run route matrix, keyboard/accessibility and visual evidence after every migration.

**PE-005 state:** load-order and first-pass ownership inventory implemented. Full selector/import dependency graph and safe consolidation remain open. No consolidation is authorized by this document.
