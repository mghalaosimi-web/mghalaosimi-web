# M.GH.AL Public Experience — UX and Visual Findings

Audit date: 2026-12-21  
Production URL: https://mghalaosimi-web.vercel.app  
Reviewed commit: `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`

## Evidence scope

Production page text, page-head metadata and outbound links were extracted for the principal Arabic and English routes. In addition, GitHub Actions executed a local production build with Playwright and generated selected mobile/desktop acceptance captures. The About acceptance run reached the navigation geometry assertion and failed there. The workflow's later screenshot upload steps were skipped; no artifacts were attached to that run.

No claim is made that every route was visually inspected in a manually controlled production browser at every viewport/theme combination.

## Confirmed UX/content findings

### UX-001 — Primary navigation link exceeds nav bounds
- Severity: P1
- Environment: CI Playwright, 1440px desktop viewport, Arabic locale
- Evidence: run 50681769534, job 156388749603, step “Capture About V2 acceptance screenshots”.
- Assertion: `ar navigation link is clipped/outside the nav: المنشورات`.
- The script obtains every primary-nav anchor bounding box and asserts each remains within the nav rectangle.
- The About track captures preceding the assertion succeeded for AR/EN, light/dark, 375px and 1440px.
- This is a real automated browser-test failure. The screenshot file was not uploaded because the workflow stopped before artifact upload.

### UX-002 — English diaries contain Arabic project descriptions
- Severity: P2
- Production route: `/en/diaries`
- Evidence: extracted page has English title “Daily Diaries & Stories” and English introduction, but the first project story and multiple subsequent project descriptions are Arabic.
- User impact: language consistency and comprehension are degraded for English readers.
- Likely source area: diaries story data / locale mapping and `StoryRail` or `DiariesExperience` rendering.

### UX-003 — English homepage contains Arabic project-card descriptions
- Severity: P2
- Production route: `/en`
- Evidence: English title and primary hero copy coexist with Arabic descriptions in the selected project-card section.
- User impact: mixed-language content weakens localization quality and makes the English page feel unfinished.
- Likely source area: homepage project data and localized content mapping.

### UX-004 — English institutions route reports Arabic page title
- Severity: P2 (metadata verification required)
- Production route: `/en/institutions`
- Evidence: extracted page language and body content are English, while the reported document title is `محمد غالب ناصر العصيمي | M.GH.AL`.
- Source area: `app/institutions/page.tsx` metadata generation, middleware locale rewrite/cookie handling, and root metadata fallback.
- Confirm title in a direct browser response with persisted locale before treating as release-blocking SEO defect.

### UX-005 — Long About page documents
- Severity: P2 investigation
- Evidence: CI Playwright reported full document heights:
  - Arabic 375px: 10,522px professional / 10,560px personal.
  - Arabic 1440px: 5,415px professional / 5,410px personal.
  - English 375px: 12,720px professional / 13,342px personal.
  - English 1440px: 6,064px professional / 6,231px personal.
- Interpretation: these values warrant a visual density and content hierarchy review, especially on mobile. They are not by themselves proof of poor UX; no arbitrary maximum page height is imposed.

## Positive evidence

- Root layout provides a skip-to-content link.
- Navigation links have `aria-current` for active route state.
- Theme toggle exposes an accessible label and `aria-pressed`.
- Language controls expose AR/EN labels and `lang` attributes.
- A dedicated mobile bottom navigation component is included by the root layout.
- About acceptance verified separate professional and personal tracks and five personal milestones for the tested locales/themes/viewports before the later header assertion failed.
- The English routes for skills, labs, research, organizations, projects, credentials, photos and contact returned English page content in the extraction sample.

These are implementation and limited test observations, not a full WCAG certification.

## Visual inspection still required

- 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440px.
- All major routes in Arabic/English and dark/light modes.
- Header, More menu, mobile bottom navigation, search, theme and language switching.
- Cards, long tables, photo gallery, project detail, credential detail, forms, empty/loading/error states.
- Horizontal overflow, clipping, touch target size and keyboard focus visibility.
- Full-page screenshots with actual browser rendering and saved artifacts.
