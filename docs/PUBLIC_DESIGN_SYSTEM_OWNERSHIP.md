# Public Design System Ownership Map

**Branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Scope:** Public-facing M.GH.AL website presentation. This document records current ownership and safe migration rules; it does not claim that every legacy selector has already been consolidated.

## 1. Token ownership

| Layer | File | Responsibility | Change rule |
|---|---|---|---|
| Brand primitives | `public/assets/design-tokens.css` | Brand colors, dark/light primitive surfaces, semantic feedback, focus, geometry and elevation | The canonical source for shared brand primitives. Do not redefine the same brand token in page styles. |
| Next.js semantic mapping | `app/mghal-portfolio.css` | Maps primitives to `--mghal-color-*` semantic tokens and provides shared public-shell styles | Own semantic aliases used by Next.js public routes. |
| Ecosystem compatibility aliases | `app/ecosystem-redesign.css` | Keeps existing `--ux-*` selectors working while delegating their values to the canonical semantic tokens | Compatibility layer only; must not introduce a competing palette. |
| Experience refinements | `app/site-experience-v1.css` | Motion, content sizing and shared-shell refinements | Use shared tokens; avoid new brand primitives or global color ownership. |
| Route-specific styles | `app/home.css`, project/contact/language styles and feature styles | Layout and presentation unique to a route or feature | Prefer shared semantic tokens; keep truly unique visual treatments scoped to their feature. |
| Certificate feature | `app/certificates/certificate-ui.css` | Certificate/credential archive-specific presentation | Keep feature-scoped while its existing archive and viewer behavior is audited. |
| Legacy/global styles | `app/globals.css` | Existing global utilities and specialized visual systems | Large legacy surface; migrate incrementally after selector and route dependency checks. Do not mass-rewrite. |

## 2. Theme contract

- Dark theme remains the server-rendered default: `html[data-mghal-theme="dark"]`.
- Light theme is activated by `html[data-mghal-theme="light"]`.
- The public light palette is white canvas, navy/royal blue and amber/orange.
- The public dark palette is deep navy/graphite with restrained gold accents.
- Avoid green as a decorative brand accent. Semantic success states remain semantic feedback and must not be repurposed as brand decoration.
- Components should consume semantic variables such as `--mghal-color-bg`, `--mghal-color-surface`, `--mghal-color-text`, `--mghal-color-muted`, `--mghal-color-border`, `--mghal-color-focus`, `--mghal-color-gold`, and `--mghal-color-blue`.

## 3. Changes made in this implementation slice

The ecosystem layer previously defined its own dark and light values for `--ux-*`, duplicating the brand palette and allowing visual drift. Its aliases now resolve through the Next.js semantic tokens:

- `--ux-bg` → `--mghal-color-bg`
- `--ux-surface` → `--mghal-color-surface`
- `--ux-surface-2` → `--mghal-color-surface-raised`
- `--ux-text` → `--mghal-color-text`
- `--ux-muted` → `--mghal-color-muted`
- `--ux-line` → `--mghal-color-border`
- `--ux-accent` → `--mghal-color-gold`
- `--ux-blue` → `--mghal-color-blue`

The light-theme override now switches `color-scheme` only; the shared semantic tokens supply the actual palette. Existing `--ux-*` consumers remain intact.

The design audit now asserts these mappings and rejects new hard-coded values for the main `--ux-*` palette aliases.

## 4. Global stylesheet loading order

The Next.js root layout imports:

1. `app/globals.css`
2. `app/mghal-portfolio.css`
3. `app/certificates/certificate-ui.css`
4. `app/site-experience-v1.css`
5. `app/ecosystem-redesign.css`

It also loads `/assets/design-tokens.css` from the document head. CSS custom properties resolve at computed-value time, so semantic aliases can reference primitives declared by the shared token stylesheet. Import order still matters for selector cascade and must be considered when editing component rules.

## 5. Safe consolidation sequence

1. Inventory duplicate global selectors and identify the routes/components that depend on each declaration.
2. Normalize brand and theme values to the canonical token chain before changing component geometry.
3. Consolidate shared shell primitives (header, footer, content width, cards, buttons, form controls) one component family at a time.
4. Migrate route-specific styles only after confirming that no legacy/static route shares the selector unexpectedly.
5. Keep specialized diagrams, certificate viewers and project-specific visualizations scoped; do not flatten their visual identity into generic cards.
6. Remove obsolete declarations only after repository-wide reference checks and the consolidated responsive acceptance matrix.

## 6. Explicit boundaries

- This work does not change the separate Cloudflare Worker administration application or its deployment.
- No database, API, permissions, credentials, migrations, or content records are changed.
- No CSS files have been deleted or mass-reformatted.
- This is a source-level ownership map, not a browser-verified proof of pixel parity. Dark/light, RTL/LTR, 375px and 1440px acceptance remains part of the final validation campaign.
