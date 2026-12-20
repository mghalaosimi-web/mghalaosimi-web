# M.GH.AL Public Experience — Scorecard

Audit date: 2026-12-21  
Reviewed PR head: `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`

## Scoring policy

A domain is scored only when its agreed acceptance criteria have sufficient measured evidence. A code inspection, page extraction, or successful build alone does not prove the user-facing quality of that domain. Therefore, the score is intentionally **not calculated** while core test coverage remains incomplete.

| Domain | Weight | Score / 100 | Rating | Confidence | Evidence / gap |
|---|---:|---:|---|---|---|
| Performance and speed | 20% | Not measured | — | — | No Lighthouse, CrUX/RUM, Core Web Vitals, browser resource waterfall, or three-run cold/warm sample. |
| Navigation and UX | 15% | Not measured | — | Medium for one failure | Playwright header assertion fails for Arabic `المنشورات` at the 1440px test; production links extracted, but user journeys and keyboard navigation not comprehensively run. |
| Design and UI | 15% | Not measured | — | Low | Source tokens/styles reviewed; no full production screenshot review across all routes/themes. |
| Responsive behavior | 10% | Not measured | — | Medium for limited capture | CI captures were attempted at 375px and 1440px for selected pages; nine-width matrix not completed and About workflow failed. |
| Accessibility | 10% | Not measured | — | Low | Skip link and semantic labels exist in source; no complete WCAG 2.2 AA manual/automated audit. |
| Software architecture | 10% | Not measured | — | Medium for source inventory | Root layout, middleware, dynamic routes and stylesheet inventory inspected; no full component dependency/complexity analysis. |
| Data and caching | 5% | Not measured | — | Low | Dynamic route declarations inspected; no production request tracing, DB timing or cache-header measurement. |
| SEO and indexing | 5% | Not measured | — | Medium | Live robots and two sitemap documents read; titles/descriptions sampled; canonical, structured data and indexability not exhaustively validated for all routes. |
| Stability and security | 5% | Not measured | — | Medium for CI only | CI dependency audit and security-header test passed; no full production header, browser console, form/API or security assessment. |
| Content and consistency | 5% | Not measured | — | Medium | Multiple Arabic/English production pages inspected; localization inconsistencies found; full content fact-check not complete. |

## Coverage calculation

- Domains with a defensible final numeric score: **0 / 10**.
- Weight represented by fully scored domains: **0%**.
- Weight not yet scoreable as a complete domain: **100%**.
- Partial evidence exists for navigation, responsive capture, architecture, SEO, stability/security, and content, but partial evidence is not promoted into a domain score.
- Overall weighted score: **Not calculated**.

This does not mean the site scored zero. It means the requested scoring threshold has not been met and a percentage would be misleading.

## Required evidence to score each domain

1. Performance: 3 cold and 3 warm browser runs per target device/network profile, Lighthouse reports, CWV values, resource transfer totals and a median/range.
2. Navigation: defined journeys with time, clicks, destination correctness, back/forward behavior, language switching and keyboard-only completion.
3. Design: screenshots of every public route in AR/EN and light/dark at desktop/mobile, plus a component consistency rubric.
4. Responsive: 320, 360, 375, 390, 430, 768, 1024, 1280 and 1440px, overflow and element-intersection checks.
5. Accessibility: axe or equivalent plus manual keyboard, focus order, contrast, zoom/reflow, labels, alt text and screen-reader review.
6. Architecture: component and stylesheet ownership map, duplication/complexity scan, client/server boundary and error-state review.
7. Data/cache: browser network traces, API timings, database query timing, cache headers and invalidation/freshness verification.
8. SEO: per-route metadata/canonical/hreflang/robots/schema checks, internal link crawl and redirect chain verification.
9. Stability/security: production console/network evidence, security headers, safe form/API behavior and dependency findings.
10. Content: page-by-page AR/EN claim/link/project-status review with source-of-truth references.


## Navigation evidence clarification (2026-12-21)

The 1440px Arabic Playwright failure is a confirmed **test-harness failure**, but not yet proof of a visible production navigation defect. The script evaluates all anchors under `.mghal-primary-nav`, including seven secondary links inside a closed `details.mghal-nav-more` disclosure. Source CSS sets `.mghal-nav-more-links` to `display:none` until the disclosure opens. Hidden anchors have no visible layout rectangle, so comparing their rectangles against the nav rectangle can produce the reported failure even when visible direct links are correctly laid out. The corrected acceptance test must: (1) assert the six direct links and More summary while closed, (2) open More and assert the seven secondary links and their bounds, and (3) test keyboard/focus behavior. Navigation remains unscored until that visibility-aware browser test passes.
