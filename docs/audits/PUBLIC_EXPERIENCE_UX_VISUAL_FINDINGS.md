# M.GH.AL Public Experience — UX and Visual Findings

Audit date: 2026-12-21  
Production URL: https://mghalaosimi-web.vercel.app  
Reviewed source commit: `96d0ed6abfe1fae60838bdbfa0956b6f31491854`

## Evidence scope

Production page text, page-head metadata and outbound links were extracted for principal Arabic and English routes. GitHub Actions also executed a local production build with Playwright and generated selected mobile/desktop acceptance captures. The About acceptance run failed in its header geometry assertion; inspection of the script and CSS indicates a likely false positive because the test measures links inside a closed disclosure menu as though they were visible nav links. Later screenshot upload steps were skipped, so no artifacts were attached to the run.

No claim is made that every route was visually inspected in a manually controlled production browser at every viewport/theme combination.

## Findings

### UX-001 — About navigation acceptance assertion counts hidden More-menu links
- Priority: P1 CI test blocker; not a confirmed production UI defect.
- Environment: CI Playwright, 1440px desktop viewport, Arabic locale.
- Evidence: run 50681769534, job 156388749603; error `ar navigation link is clipped/outside the nav: المنشورات`.
- `SiteHeader.tsx` intentionally renders six top-level destinations and places seven secondary destinations inside `details.mghal-nav-more`.
- `ecosystem-redesign.css` sets `.mghal-nav-more-links { display:none; position:absolute; ... }` and only displays the links when `.mghal-nav-more[open]`.
- `capture-about-acceptance.mjs` collects all anchors under `.mghal-primary-nav`, expects 13, then asserts every link rectangle is within the nav rectangle without opening the disclosure or filtering visible elements.
- A hidden anchor has no visible layout rectangle; therefore this assertion can fail even when the closed dropdown behaves correctly.
- Correct test: assert the six direct primary links and More summary are visible and within bounds; click/open More; then assert the seven dropdown links are visible, non-clipped and reachable by keyboard.
- User impact: the CI run is blocked; actual user-facing clipping remains unproven.
- Likely files: `scripts/capture-about-acceptance.mjs`, `app/components/SiteHeader.tsx`, `app/ecosystem-redesign.css`.

### UX-002 — Arabic content inside English diaries
- Priority: P2.
- Production route: `/en/diaries`.
- Evidence: title and introductory copy are English, while multiple project-story descriptions are Arabic.
- User impact: language consistency and comprehension are degraded for English readers.
- Likely source area: diary story data, `StoryRail`, `DiariesExperience` and locale mapping.

### UX-003 — Arabic project summaries on English homepage
- Priority: P2.
- Production route: `/en`.
- Evidence: English title and hero copy coexist with Arabic descriptions in selected project-card content.
- User impact: mixed-language content weakens localization quality.
- Likely source area: homepage project data and localized content mapping.

### UX-004 — English institutions route reports Arabic page title
- Priority: P2 pending confirmation.
- Production route: `/en/institutions`.
- Evidence: extraction reports language `en` and English body content, but Arabic document title.
- Source area: `app/institutions/page.tsx`, middleware locale rewrite/cookie handling and root metadata fallback.
- Confirm title with a persistent locale cookie and direct browser response before classifying as release-blocking.

### UX-005 — Long About page documents
- Priority: P2 investigation.
- Playwright document heights:
  - Arabic 375px: 10,522px professional / 10,560px personal.
  - Arabic 1440px: 5,415px professional / 5,410px personal.
  - English 375px: 12,720px professional / 13,342px personal.
  - English 1440px: 6,064px professional / 6,231px personal.
- Interpretation: review visual density and hierarchy, especially on mobile. Height alone is not proof of poor UX.

## Positive evidence

- Root layout provides a skip-to-content link.
- Navigation links have `aria-current` for active route state.
- Theme toggle exposes an accessible label and `aria-pressed`.
- Language controls expose AR/EN labels and `lang` attributes.
- Root layout includes a mobile bottom navigation component.
- About acceptance verified separate professional and personal tracks and five personal milestones for tested locales/themes/viewports before the later header assertion.
- English skills, labs, research, organizations, projects, credentials, photos and contact routes returned English content in the extraction sample.

These are implementation and limited test observations, not a full WCAG certification.

## Visual inspection still required

- 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440px.
- All principal routes in Arabic/English and dark/light modes.
- Header, More disclosure, mobile bottom navigation, search, theme and language switching.
- Cards, long tables, photo gallery, project detail, credential detail, forms, empty/loading/error states.
- Horizontal overflow, clipping, touch target size and keyboard focus visibility.
- Full-page screenshots with actual browser rendering and saved artifacts.


## Latest CI capture status — PR head `96d0ed6`

The About script completed captures for AR/EN × dark/light × 375/1440px and confirmed distinct professional/personal tracks at each viewport before failing at the navigation bounds assertion. Administration, certificate and mobile diary/home captures passed earlier in the same workflow. Organization captures and the bilingual 9-route × 2-locale × 2-theme × 2-viewport matrix were skipped. This is local CI build evidence, not a full production screenshot audit.

## Source-level localization clarification (PR head `f3382b87`)

The English project-card implementation is localized through `summaryEn/statusEn`. The reproducible source issue is the diary/story data path: the API selects one `title/body` pair, the story rail maps it to both language variants, and the English diary feed renders it unchanged. Current extraction of `/en` and `/en/diaries` reports `language=en` and still contains Arabic diary/story text. The extractor is evidence of rendered content, not a substitute for manual interactive browser inspection.
