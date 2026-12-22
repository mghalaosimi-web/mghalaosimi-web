# M.GH.AL Public Experience — Design Specification (Planning)

**Status:** Proposed design contract; not implemented or approved as final visual design.  
**Date:** 2026-12-21

## 1. Design intent

Formal, academic, scientific, professional and contemporary. Calm hierarchy, deliberate typography, restrained accents, strong content legibility. Avoid gamer/RGB styling, neon glows, excessive gradients, ornamental motion and decorative noise.

## 2. Brand and semantic color system

| Role | Dark theme | Light theme | Rule |
|---|---|---|---|
| Canvas | `#0B1220` | `#FFFFFF` | Main page background |
| Brand accent | `#D4AF37` | `#0F2958` | Gold on dark; navy on light |
| Secondary brand | restrained blue from approved tokens | `#1E3A8A` | Links and supporting emphasis |
| Action accent | restrained gold | `#E5850A` | Limited emphasis/action |
| Surface | semantic dark surface | white / neutral surface | derive from canonical tokens |
| Text | semantic light text | semantic navy text | accessible contrast |
| Muted text | semantic muted light | semantic muted dark | not used for essential content |
| Border | semantic dark border | semantic light border | consistent low contrast but visible |
| Focus | explicit accessible focus token | explicit accessible focus token | never rely on color alone |
| Status | semantic success/warning/error/info | semantic success/warning/error/info | status colors are not brand colors |

No green brand decoration. Semantic success may use a conventional accessible success color if the existing semantic system requires it; it must not become a brand accent. Contrast must be measured against WCAG 2.2 AA, not assumed from hex values.

## 3. Token ownership

Use the existing ownership model; do not create parallel token definitions:
- Brand primitives: `public/assets/design-tokens.css`.
- Next semantic aliases and shared public shell: `app/mghal-portfolio.css`.
- `--ux-*` legacy aliases: `app/ecosystem-redesign.css` compatibility only.
- Motion/content refinements: `app/site-experience-v1.css`.
- Legacy/global utilities: `app/globals.css`, migrate only with proven dependency.
- Home: `app/home.css`.
- Credentials: `app/certificates/certificate-ui.css`.
The ownership map is the source for change governance; this document defines the target, not permission to delete or rewrite a layer.

## 4. Typography and spacing

- Use installed font assets and current font loading first; inspect `app/layout.tsx`, font files and CSS @font-face before adding dependencies.
- Arabic and Latin font stacks must support weights actually used; avoid synthetic weight mismatch.
- Establish a scale for display, page title, section title, card title, body, metadata and label.
- Body line-height should prioritize Arabic readability; long-form text gets a bounded measure.
- Define spacing, gutters, content max-width, grid gaps, radii, border widths and elevation as semantic tokens.
- Prefer logical properties (`margin-inline`, `padding-block`, `inset-inline`) and avoid hardcoded left/right except directional icons.
- No arbitrary page-specific values without a documented exception.

## 5. Component contract

| Component | Shared behavior | Variants / page-specific allowance |
|---|---|---|
| Header/navigation | one height/alignment, active state, keyboard and touch access | desktop primary + grouped disclosure; mobile compact nav |
| Page container | consistent max-width and gutters | narrow editorial, wide grid, full-bleed gallery variants |
| Page heading | title, intro, optional breadcrumb/eyebrow | optional metadata and action |
| Button | size, hierarchy, focus, disabled/loading | primary, secondary, quiet, danger only when needed |
| Icon button | accessible name, 44px target where practical | icon-only only with label |
| Card | consistent border, surface, radius, spacing | project, credential, organization, research variants |
| Form field | label, hint, error, required indication | input, textarea, select |
| Tabs/filters | keyboard pattern, selected state, URL state if useful | page-specific options |
| Badge/status | semantic meaning and text | project/credential/research state |
| Dialog/viewer | focus trap, Escape, restore focus, scroll lock | photo viewer / PDF viewer |
| Empty/error/loading | informative message and next action | skeleton only when layout is known |
| Footer | consistent identity, navigation and social links | locale-aware content |

## 6. Page templates

- **Editorial:** About and Research; readable measure, structured headings, references/metadata, related links.
- **Index/list:** Skills, Projects, Labs, Credentials, Organizations, Posts; concise intro, optional filters/search, list/grid, pagination/progressive loading and states.
- **Detail:** Project, credential, organization, post, diary; breadcrumb, title, summary, metadata, primary content, related navigation.
- **Document archive:** Credentials; preview thumbnail, issuer/date/credential identity, accessible viewer, original download.
- **Gallery:** Photos; responsive image grid, fixed aspect ratio policy, optimized thumbnails and keyboard-accessible lightbox.
- **Journal:** Diaries; chronological narrative, publication state, story rail as enhancement not sole access path.
- **Contact:** short explanation, labeled fields, validation, status feedback and alternative channels.
Do not force a page into a template when that reduces comprehension.

## 7. Responsive, locale and theme behavior

- Primary reference widths: 375px mobile and 1440px desktop; include intermediate widths in design verification.
- No horizontal page overflow; controls wrap or stack intentionally.
- Respect safe areas and persistent bottom navigation.
- RTL/LTR must use logical CSS, localized labels, correct icon direction and bidi isolation for URLs, IDs, code and mixed numerals.
- Theme choice persists, but server/client first paint must avoid a visible theme flash; determine whether cookie, inline bootstrap or existing mechanism is safest before implementation.
- Respect `prefers-reduced-motion`; animations are optional and never block content.
- Focus visible, keyboard order, touch target and zoom/reflow must remain usable.

## 8. Image, icon and document rules

- Keep original image/PDF files unchanged; create derivatives as separate files only after source mapping and quality checks.
- Use real, owner-approved portrait only; no generated face, avatar fallback or monogram replacement for the official portrait.
- Use project-specific verified marks where available; do not substitute generic icons as logos.
- Define alt text based on image purpose; decorative imagery uses empty alt.
- Use responsive Next/Image where compatible; explicit dimensions/sizes and lazy loading below the fold.
- PDF preview must not force a heavy viewer into initial route JS. Preserve original download and accessible fallback link.

## 9. Interaction and motion

Define hover, focus-visible, active, disabled, loading, success and error states. Prefer short, restrained transitions. No motion for essential meaning. Avoid auto-playing content. Dialogs must manage focus and restore it. Native disclosure is acceptable when keyboard and expanded state are correctly exposed.

## 10. Accessibility target

WCAG 2.2 AA target: contrast, semantic landmarks, heading order, keyboard access, visible focus, accessible names, form error association, text alternatives, zoom/reflow, reduced motion and dialog semantics. Manual assistive-technology review remains required in addition to automated checks.

## 11. Open design decisions

1. Final font pairing after inspecting current local assets and rendering.
2. Exact numeric type/spacing/radius scales after inventory and representative page mockups.
3. Final navigation information architecture after route and analytics review.
4. Theme first-paint strategy after browser hydration test.
5. Card variants and density after representative page comparisons.
6. PDF preview approach after dependency and mobile performance review.
These must be resolved in the design phase and logged before implementation.

## 11.1 Final planning decisions — supersedes the open-decision list above

The following are now fixed as the implementation target; they are not claims that the current UI already conforms:

1. **Typography:** retain the currently declared local/system stack (Inter, IBM Plex Sans Arabic, then system fallbacks where already declared). No new font dependency or remote font request until the existing font files, language coverage, license and transfer are audited.
2. **Type scale:** body 16px with 1.7–1.9 line-height; supporting 14px; metadata 12px; card title 20–22px; section title 28–32px; page title 36–44px; display 48–56px. Use fluid sizing only where responsive testing supports it.
3. **Spacing:** 4px base scale: 4, 8, 12, 16, 24, 32, 48, 64, 80px.
4. **Geometry:** controls radius 8px, cards 12px, panels 14–16px; standard content width 1180px, documented wide layouts up to 1280–1320px.
5. **Responsive target breakpoints:** 600px, 850px and 1100px. Existing 600/650/700/850/1100 rules must be migrated only after component-by-component behavior is verified; do not bulk-delete them.
6. **Navigation target:** six direct links (Home, About, Skills, Projects, Research, Contact) and seven secondary destinations in More (Posts, Organizations, Institutions, Labs, Credentials, Photos, Diaries). Preserve mobile bottom navigation as a shortcut; the full menu remains available.
7. **Card variants:** project, credential, organization/institution, research/article and generic content cards share primitives but retain their own metadata/actions and media contracts.
8. **Theme bootstrap:** preserve the current persisted theme behavior until browser tests compare first-paint options; no speculative cookie/bootstrap change. Theme flash is an implementation measurement task.
9. **PDF preview:** lazy/on-demand viewer with original download and accessible fallback; exact viewer library/approach is selected only after bundle, keyboard and mobile measurements.
10. **Locale/theme parity:** all shared components use logical CSS and semantic tokens; route-specific exceptions require a written reason and tests.

The design gate still requires visual review and owner approval, but the planning target is no longer unspecified.
