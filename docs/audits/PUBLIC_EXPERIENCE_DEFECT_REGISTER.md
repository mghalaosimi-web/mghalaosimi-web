# M.GH.AL Public Experience — Defect Register

Audit date: 2026-12-21  
Reviewed commit: `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`

Severity definitions: P0 critical blocker/security/data-loss risk; P1 high user or release impact; P2 medium; P3 low-priority improvement.

| ID | Domain | Route / environment | Priority | Status |
|---|---|---|---|---|
| AUDIT-001 | CI acceptance / Navigation | About header, AR, Playwright 1440px | P1 | Confirmed test-harness defect; UI clipping not established |
| AUDIT-002 | Content / Localization | `/en/diaries`, production | P2 | Confirmed from rendered page extraction |
| AUDIT-003 | Content / Localization | `/en`, production | P2 | Confirmed from rendered page extraction |
| AUDIT-004 | SEO / Localization | `/en/institutions`, production | P2 | Observed; confirm metadata with persistent locale |
| AUDIT-005 | Performance / Assets | Repository asset inventory | P2 | Large source assets; actual transfer impact unmeasured |
| AUDIT-006 | Architecture / Performance | Global CSS imports and 38 CSS files | P2 | Source-level maintainability/performance risk |
| AUDIT-007 | UX / Content density | About route, CI Playwright heights | P2 | Investigate; not yet confirmed defect |

## AUDIT-001 — About acceptance test treats hidden More-menu anchors as visible

- Domain: CI acceptance / navigation geometry
- Route: `/about` in local production-build acceptance harness
- Device: Desktop viewport 1440 × 1000
- Locale: Arabic
- Priority: P1 CI blocker; not a confirmed production visual defect
- Evidence:
  - Workflow: https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769534
  - Job: 156388749603
  - Script: `scripts/capture-about-acceptance.mjs`
  - Error: `AssertionError: ar navigation link is clipped/outside the nav: المنشورات`
- Confirmed source behavior: `SiteHeader.tsx` renders six direct links and seven links inside a `details.mghal-nav-more` disclosure. `ecosystem-redesign.css` hides `.mghal-nav-more-links` with `display:none` until the disclosure is open.
- Test flaw: the script queries every `a` under the nav (including hidden dropdown anchors) and checks each rectangle against the nav bounds without opening More or filtering visible links. A hidden link's zero-size rectangle can fail the assertion.
- User impact: quality CI fails and blocks later acceptance evidence. Actual visible navigation clipping is not proven by this failure.
- Likely files: `scripts/capture-about-acceptance.mjs`, `app/components/SiteHeader.tsx`, `app/ecosystem-redesign.css`.
- Fix direction: test six direct links and More summary while closed; open More and separately test all seven menu links, keyboard focus and bounds. Do not remove the More grouping or weaken checks.
- Verification: rerun AR/EN at 1440px; verify visible direct links and expanded dropdown links; capture screenshots and upload artifacts.

## AUDIT-002 — Arabic content inside English diaries

- Domain: Content consistency / localization
- Route: `/en/diaries`
- Priority: P2
- Evidence: English page title “Daily Diaries & Stories”; first project story and multiple project descriptions are Arabic.
- Cause hypothesis: project-story records are not localized or English component uses Arabic fallback fields.
- User impact: mixed-language content reduces comprehension and polish.
- Likely files: `app/diaries/StoryRail.tsx`, `app/diaries/DiariesExperience.tsx`, diary/project story data modules.
- Fix direction: provide reviewed English descriptions or omit unlocalized descriptions in EN; preserve verified project status and claims.
- Verification: inspect `/en/diaries` and all English story details; assert no unintended Arabic paragraphs.

## AUDIT-003 — Arabic project summaries on English homepage

- Domain: Content consistency / localization
- Route: `/en`
- Priority: P2
- Evidence: English title and hero copy coexist with Arabic descriptions in selected project cards.
- Cause hypothesis: shared project data uses Arabic descriptions in English homepage cards.
- User impact: inconsistent language and reduced localization quality.
- Likely files: `app/page.tsx`, homepage sections and project data/localization helpers.
- Fix direction: map reviewed English summaries; preserve project status and claim accuracy.
- Verification: audit all visible cards on `/en`.

## AUDIT-004 — English institutions route title mismatch

- Domain: SEO / localization
- Route: `/en/institutions`
- Priority: P2 pending confirmation
- Evidence: extraction reports language `en` and English body, but Arabic document title.
- Cause hypothesis: locale cookie/middleware rewrite and metadata generation disagree.
- Likely files: `middleware.ts`, `app/institutions/page.tsx`, `app/layout.tsx`, `lib/seo.ts`.
- Fix direction: verify persistent locale, title, canonical and alternates in a real browser before modifying metadata.
- Verification: compare AR and EN title/description/canonical/hreflang.

## AUDIT-005 — Large source assets need delivery measurement

- Domain: Performance
- Priority: P2
- Evidence: 12,221,718-byte PDF and several PNGs around 2.2–2.4 MB in PR-head Git tree.
- User impact: possible slow downloads on constrained networks if loaded eagerly or served without responsive optimization.
- Fix direction: trace consumers, inspect responsive variants/lazy loading/cache headers, then optimize only proven delivery bottlenecks.
- Verification: browser waterfall and transferred bytes at mobile/desktop; compare LCP and image decode.

## AUDIT-006 — Global stylesheet accumulation

- Domain: Architecture / performance
- Priority: P2
- Evidence: 38 CSS files; `app/globals.css` 222,127 bytes; `app/mghal-portfolio.css` 81,872 bytes; `app/certificates/certificate-ui.css` 74,249 bytes. Root layout imports multiple global styles and links two public stylesheets.
- User impact: potential cascade conflicts and maintenance cost; actual delivery overhead not measured.
- Fix direction: map ownership/selectors/route consumers and built CSS chunks. Do not delete files based on names alone.
- Verification: route-level CSS payload and visual regression.

## AUDIT-007 — Very long About document

- Domain: UX/content density
- Priority: P2 investigation
- Evidence: document heights in UX findings.
- User impact: potential excessive scrolling and diluted hierarchy.
- Fix direction: inspect captures and task findability; consider section navigation or progressive disclosure only if supported by usability evidence.
- Verification: section findability, scroll depth and mobile screenshots.

## Not classified as defects

- `force-dynamic` is not itself a defect; freshness, invalidation, authorization and privacy must be mapped before cache recommendations.
- Source file size is not network transfer size.
- Absence of CSP in one config file does not prove deployed CSP absence.
- Vercel success does not prove CWV or UX quality.
