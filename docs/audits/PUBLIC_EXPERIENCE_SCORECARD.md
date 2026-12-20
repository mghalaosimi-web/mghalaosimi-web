# M.GH.AL Public Experience — Scorecard

Audit date: 2026-12-21  
Reviewed source baseline: `96d0ed6abfe1fae60838bdbfa0956b6f31491854`; latest CI candidate: `61c07c93e73e9d0b60db89872fd9bafef63e434a`

## Scoring policy

A domain is scored only when its agreed acceptance criteria have sufficient measured evidence. A code inspection, page extraction, or successful build alone does not prove the user-facing quality of that domain. Therefore, the score is intentionally **not calculated** while core test coverage remains incomplete.

| Domain | Weight | Score / 100 | Rating | Confidence | Evidence / gap |
|---|---:|---:|---|---|---|
| Performance and speed | 20% | Not measured | — | — | No Lighthouse, CrUX/RUM, Core Web Vitals, browser resource waterfall, or three-run cold/warm sample. |
| Navigation and UX | 15% | Not measured | — | Medium for one failure | A source-confirmed test-harness defect measures seven hidden More-menu anchors while closed; actual visible nav geometry and keyboard journeys remain untested. |
| Design and UI | 15% | Not measured | — | Low | Source tokens/styles reviewed; no full production screenshot review across all routes/themes. |
| Responsive behavior | 10% | Not measured | — | Medium for limited capture | CI captures were attempted at 375px and 1440px for selected pages; nine-width matrix not completed and About workflow failed. |
| Accessibility | 10% | Not measured | — | Low | Skip link and semantic labels exist in source; no complete WCAG 2.2 AA manual/automated audit. |
| Software architecture | 10% | Not measured | — | Medium for source inventory | Root layout, middleware, dynamic routes and stylesheet inventory inspected; no full component dependency/complexity analysis. |
| Data and caching | 5% | Not measured | — | Low | Dynamic route declarations inspected; no production request tracing, DB timing or cache-header measurement. |
| SEO and indexing | 5% | Not measured | — | Medium | Live robots and two sitemap documents read; titles/descriptions sampled; canonical, structured data and indexability not exhaustively validated for all routes. |
| Stability and security | 5% | Not measured | — | Medium for CI only | CI dependency audit and security-header test passed; no full production header, browser console, form/API or security assessment. |
| Content and consistency | 5% | Not measured | — | Medium | Production extraction plus source inspection confirms a shared, non-localized diary/story data path used by English routes; exact current live-record language coverage remains unenumerated. |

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


## Latest CI evidence — PR head `96d0ed6abfe1fae60838bdbfa0956b6f31491854`

Workflow run `50682687063` (`M.GH.AL Next.js quality checks`) completed with failure in job `validate`. Steps 1–36 passed, including dependency installation/audit, credential/profile/design/PWA/API/security-header/structured-data/SEO/sitemap/clean-URL/diaries/admin/certificate/project/navigation/search checks, backend dependency audit, lint, typecheck, production build, admin acceptance at 375px and 1440px, certificate acceptance at both widths, and diaries/reels/homepage mobile captures. Step 37 (`Capture About V2 acceptance screenshots`) failed on the Arabic navigation assertion for `المنشورات`; subsequent About evidence verification, Organizations captures, bilingual 9-route matrix and screenshot uploads were skipped. Projects Center v2 verification run `50682687039` passed. Vercel Preview Comments check passed but is not a production deployment or performance test.

This is a stronger CI status than the previous snapshot: the main code-quality/build pipeline passed, but the overall workflow remains failed because the About browser-acceptance step fails. The 10-domain scorecard remains unscored; CI pass status is not a substitute for user-experience or field performance measurements.

## Navigation evidence clarification (2026-12-21)

The 1440px Arabic Playwright failure is a confirmed **test-harness failure**, not proof of a visible production navigation defect. The script evaluates all anchors under `.mghal-primary-nav`, including seven secondary links inside a closed `details.mghal-nav-more` disclosure. Source CSS sets `.mghal-nav-more-links` to `display:none` until the disclosure opens. Hidden anchors have no visible layout rectangle, so comparing their rectangles against the nav rectangle can fail even when visible direct links are correctly laid out. The corrected acceptance test must assert the six direct links and More summary while closed, then open More and assert the seven secondary links and keyboard/focus behavior. Navigation remains unscored until that visibility-aware browser test passes.

## Source-level localization clarification (PR head `96d0ed6`)

- `getDailyPosts()` returns one `title/body` pair from `daily_posts`, without locale-specific alternatives.
- `StoryRail.toStory()` assigns those same values to Arabic and English story text fields.
- `DiariesExperience` renders the same database `title/body` directly when `en` is true.
- `HomePageEnglish` passes posts into the compact English diary feed. Its featured project cards use `summaryEn/statusEn`, so the earlier claim that those project-card summaries were Arabic is withdrawn and reclassified as untranslated diary-feed content.

This is source-confirmed localization architecture risk; exact live content should be verified with persisted English locale and the current production records.


## Latest CI evidence — PR head `61c07c9`

- Quality workflow [50685177077](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177077): **FAILED** at step 37, About V2 Playwright acceptance.
- Steps 1–36 passed, including dependency/security audits, design/PWA/API/security/SEO/sitemap/route/navigation/search tests, lint, typecheck, build and selected 375/1440 browser captures.
- The About capture matrix covered AR/EN × dark/light × 375/1440 for professional/personal tracks, then failed on the Arabic `المنشورات` navigation bounds assertion. Downstream About evidence, Organizations and 9-route bilingual matrix captures were skipped.
- Projects Center v2 verification [50685177191](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177191): **PASSED**.
- Overall score remains uncalculated. Passing individual CI steps does not convert the failed workflow into a pass or provide performance/accessibility/user-experience scores.

## Current PR-head evidence update — `33634570ee75131b74a1e639a2de3edb356d9f36`

The latest quality workflow [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233) failed at About V2 navigation acceptance step 37 after steps 1–36 passed; Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111) passed. The failed assertion counts seven hidden More-menu anchors while the disclosure is closed. This is a confirmed harness defect, not a confirmed visible clipping defect. Organization and bilingual route captures were skipped.

This newer CI snapshot does not change the scorecard: all ten domains remain unscored because complete domain-level acceptance evidence is unavailable. Performance and Core Web Vitals remain unmeasured. Do not convert passing build/lint/typecheck steps into a UX, accessibility or performance percentage.

## Follow-up CI outcome — `05cb6ca99dab1fdb4fcf775bc59a73dc0b357078`

Quality run [50686586426](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586426) failed again at About navigation acceptance step 37 with the same hidden More-menu anchor assertion; Projects Center verification [50686586428](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586428) was cancelled. No new domain score is justified. The final docs HEAD advanced afterward without application/test changes, and no workflow result is available for that exact docs SHA. All ten scorecard domains remain unscored.

## Current PR HEAD CI result — `5580214b26e3f83b9a154708775f860ccddb13a6`

Quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804) failed at About acceptance step 37; Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806) passed. The failed assertion measures hidden More-menu anchors while closed. No score is changed: all ten quality domains remain unscored, and the site-wide score remains Not calculated.
