# M.GH.AL Public Experience — Defect Register

Audit date: 2026-12-21  
Reviewed commit: `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`

Severity definitions: P0 critical blocker/security/data-loss risk; P1 high user or release impact; P2 medium; P3 low-priority improvement.

| ID | Domain | Route / environment | Priority | Status |
|---|---|---|---|---|
| AUDIT-001 | Navigation / Responsive | Header, AR, CI Playwright 1440px | P1 | Confirmed automated browser failure |
| AUDIT-002 | Content / Localization | `/en/diaries`, production | P2 | Confirmed from rendered page extraction |
| AUDIT-003 | Content / Localization | `/en`, production | P2 | Confirmed from rendered page extraction |
| AUDIT-004 | SEO / Localization | `/en/institutions`, production | P2 | Observed; confirm metadata with persisted locale |
| AUDIT-005 | Performance / Assets | Repository asset inventory | P2 | Large source assets; actual transfer impact unmeasured |
| AUDIT-006 | Architecture / Performance | Global CSS imports and 38 CSS files | P2 | Source-level maintainability/performance risk |
| AUDIT-007 | UX / Content density | About route, CI Playwright heights | P2 | Investigate; not yet confirmed defect |

## AUDIT-001 — Arabic primary-navigation link outside nav bounds

- Domain: Navigation, responsive layout
- Route: `/about` in the local production-build acceptance harness
- Device: Desktop viewport 1440 × 1000
- Locale: Arabic
- Theme: Dark then light tracks were captured; navigation assertion runs in default theme context
- Priority: P1
- Evidence:
  - GitHub Actions run: https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769534
  - Job: 156388749603
  - Script: `scripts/capture-about-acceptance.mjs`, assertion around line 78
  - Error: `AssertionError: ar navigation link is clipped/outside the nav: المنشورات`
- Cause: The browser-measured right/left bounds of the “المنشورات” anchor are not contained in `.mghal-primary-nav`. Root cause likely header/nav sizing, spacing, font metrics or overflow behavior; exact CSS cause requires inspection in a screenshot/DOM geometry rerun.
- User impact: A primary navigation destination may be partially clipped or positioned outside the visible navigation region on desktop.
- Fix direction: Re-evaluate available header width, nav flex sizing, logo/search/theme/language/CTA widths, gap and overflow policy. Do not hide the link or weaken the assertion to make CI green.
- Likely files: `app/components/SiteHeader.tsx`, global/header CSS and `scripts/capture-about-acceptance.mjs`.
- Verification: rerun the exact workflow; assert all 13 primary links are within nav bounds and labels are not clipped for Arabic and English; capture 1440px screenshots.

## AUDIT-002 — Arabic content inside English diaries

- Domain: Content consistency / localization
- Route: `/en/diaries`
- Device/theme: server-rendered production extraction; viewport/theme not established
- Priority: P2
- Evidence: page title is “Daily Diaries & Stories”; first project card “CryptoLab-X” and multiple project descriptions are Arabic.
- Cause hypothesis: project-story records are not localized or the English diaries component uses Arabic fallback fields.
- User impact: English readers receive mixed-language content in a core public archive.
- Likely files: `app/diaries/StoryRail.tsx`, `app/diaries/DiariesExperience.tsx`, diary/project story data modules.
- Fix direction: add verified English descriptions for each displayed story or deliberately suppress entries without an approved English translation; do not machine-translate claims without content review.
- Verification: crawl `/en/diaries` and all English story detail routes; assert no Arabic-script copy appears except proper names/brand terms.

## AUDIT-003 — Arabic project summaries on English homepage

- Domain: Content consistency / localization
- Route: `/en`
- Priority: P2
- Evidence: production extraction returned English page title and English hero copy, but selected project-story descriptions in Arabic.
- Cause hypothesis: shared project data uses Arabic descriptions in the English homepage card component.
- User impact: inconsistent language and reduced polish on English homepage.
- Likely files: `app/page.tsx`, homepage sections and project data/localization helpers.
- Fix direction: map English summaries explicitly and review semantic equivalence against Arabic; avoid changing project status/claims during translation.
- Verification: English homepage content audit should show English summaries for all cards and preserve project status accuracy.

## AUDIT-004 — English institutions route title mismatch

- Domain: SEO / localization
- Route: `/en/institutions`
- Priority: P2 pending confirmation
- Evidence: production extraction reports language `en` and English body, but Arabic document title.
- Cause hypothesis: locale cookie/middleware rewrite and metadata generation may disagree; root layout default metadata may be retained.
- Likely files: `middleware.ts`, `app/institutions/page.tsx`, `app/layout.tsx`, `lib/seo.ts`.
- Fix direction: verify with a real browser session and inspect response `<title>`, canonical and alternates after locale cookie is set. Correct metadata locale resolution only if reproducible.
- Verification: compare title/description/canonical/hreflang for AR and EN institutions routes.

## AUDIT-005 — Large source assets need delivery measurement

- Domain: Performance
- Route: multiple; asset inventory
- Priority: P2
- Evidence: 12,221,718-byte PDF and several PNGs around 2.2–2.4 MB in PR-head Git tree.
- Cause: source images and project PDF retained at large original sizes.
- User impact: potential slow downloads on constrained networks if loaded eagerly or served without optimization.
- Likely files: referenced files under `public/assets`, `public/profile-gallery`, and image components.
- Fix direction: trace each asset consumer; inspect Next image transformations, responsive srcsets, lazy loading and cache headers; compress/convert only assets proven to affect delivery. Preserve originals where archival fidelity is required.
- Verification: network waterfall and transferred bytes at 375px and 1440px; compare LCP and image decode time before/after a separately authorized optimization.

## AUDIT-006 — Global stylesheet accumulation

- Domain: Architecture / performance
- Priority: P2
- Evidence: 38 CSS files in repository; `app/globals.css` 222,127 bytes; `app/mghal-portfolio.css` 81,872 bytes; `app/certificates/certificate-ui.css` 74,249 bytes. Root layout imports multiple global styles and links two public stylesheets.
- Cause: styles are distributed across legacy and newer global layers.
- User impact: potential cascade conflicts, unclear token ownership, higher maintenance cost and potentially unnecessary CSS delivery.
- Likely files: root layout and global/public stylesheets.
- Fix direction: inventory selectors, ownership and route usage; measure built CSS chunks; consolidate only after proving consumer coverage. No deletion is approved by this audit.
- Verification: build CSS manifest, route-level CSS payload and visual regression suite.

## AUDIT-007 — Very long About document

- Domain: UX/content density
- Priority: P2 investigation
- Evidence: Playwright document heights listed in UX findings.
- Cause: long editorial/profile content and page sections.
- User impact: potentially excessive scrolling and diluted hierarchy on mobile.
- Fix direction: inspect screenshots and actual content density, then consider progressive disclosure, section navigation or content hierarchy. Do not shorten factual profile content without owner review.
- Verification: usability task completion, scroll depth, section findability and mobile screenshots.

## Not classified as defects

- `force-dynamic` on diaries and the catch-all API is an implementation choice; freshness and privacy must be understood before recommending caching.
- Source file size is not network transfer size.
- Absence of a CSP in one inspected config file does not prove the deployed site lacks CSP; inspect actual response headers.
- A Vercel success status is not proof of CWV or UX quality.
