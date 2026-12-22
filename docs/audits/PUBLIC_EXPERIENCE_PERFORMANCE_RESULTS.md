# M.GH.AL Public Experience — Performance Results

Audit date: 2026-12-21  
Production origin: https://mghalaosimi-web.vercel.app  
Reviewed source commit: `96d0ed6abfe1fae60838bdbfa0956b6f31491854`

## Status

**No valid Lighthouse or Core Web Vitals results were obtained. The latest PR-head CI build and static acceptance steps passed before the About capture assertion failed; these CI timings are not Lighthouse or field performance measurements.** The public PageSpeed Insights endpoint request through the available extraction interface returned `invalid_redirect_url`. No browser DevTools performance trace or production RUM/CrUX report was available in this audit run.

Do not interpret extraction-service latency as website loading performance.

## Requested metrics

| Metric | Mobile | Desktop | Target | Status |
|---|---:|---:|---:|---|
| LCP | Not measured | Not measured | ≤ 2.5 s | Pending |
| INP | Not measured | Not measured | ≤ 200 ms | Pending |
| CLS | Not measured | Not measured | ≤ 0.1 | Pending |
| FCP | Not measured | Not measured | Diagnostic | Pending |
| TTFB | Not measured | Not measured | Diagnostic | Pending |
| Speed Index | Not measured | Not measured | Diagnostic | Pending |
| Total Blocking Time | Not measured | Not measured | Diagnostic | Pending |
| JS transfer / execution | Not measured | Not measured | Establish baseline | Pending |
| CSS transfer | Not measured | Not measured | Establish baseline | Pending |
| Image/font transfer | Not measured | Not measured | Establish baseline | Pending |
| Request count | Not measured | Not measured | Establish baseline | Pending |
| Long tasks / hydration | Not measured | Not measured | Establish baseline | Pending |
| Cold vs warm cache | Not measured | Not measured | 3 runs each | Pending |
| Weak network | Not measured | Not measured | Repeatable profile | Pending |

## Source inventory — not transfer measurements

The PR-head Git tree reports the following source file sizes:

| Resource | Source bytes |
|---|---:|
| `app/globals.css` | 222,127 |
| `app/mghal-portfolio.css` | 81,872 |
| `app/certificates/certificate-ui.css` | 74,249 |
| `public/assets/admin.css` | 45,409 |
| `public/assets/theme.css` | 44,346 |
| `public/assets/mghal-experience.css` | 38,524 |
| `assets/brand-home.css` | 33,239 |
| `app/projects/projects.css` | 28,561 |
| `app/organizations/organizations.css` | 28,367 |
| `app/projects/projects-v2.css` | 26,874 |

The root layout imports `globals.css`, `mghal-portfolio.css`, certificate UI CSS, site-experience CSS and ecosystem redesign CSS, and links public design-token and social-engagement stylesheets. There are 38 CSS files in the repository tree. These facts justify bundle and ownership inspection; they do not establish the exact CSS shipped on any page.

Largest source assets found:

| Asset | Source bytes |
|---|---:|
| WAYNAH project book PDF | 12,221,718 |
| `public/assets/images/file_00000000d7c48208bbd362b7e1b1e255.png` | 2,413,964 |
| `public/profile-gallery/mghal-official-portrait-2026.png` | 2,413,964 |
| `public/images/profile/file_0000000072ec82089e9b575d6a2f6101.png` | 2,304,724 |
| `public/profile-gallery/mghal-brand-visual-01.png` | 2,304,724 |
| `public/assets/images/file_000000002870820899d351bdea40d103.png` | 2,251,956 |

These are repository file sizes. Actual optimized image variants, caching, lazy-loading behavior and first-viewport downloads remain to be measured.

## Dynamic rendering observations

- `app/api/[...path]/route.ts` exports `dynamic = 'force-dynamic'` and dispatches GET, HEAD, POST, PATCH, DELETE and OPTIONS to the shared API runtime.
- `app/diaries/page.tsx` exports `dynamic = 'force-dynamic'` and requests `getDailyPosts(50)`.
- No cache conversion is recommended in this audit. Data freshness, publication invalidation, authorization and privacy semantics must be mapped first.

## Latest CI context — PR head `61c07c93e73e9d0b60db89872fd9bafef63e434a`

The current quality workflow [50685177077](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177077) **failed** at About V2 browser acceptance. Before that failure, the production build, lint, typecheck, dependency audits, API/security/SEO/sitemap/navigation/search and other scripted checks passed. Chromium captures passed for the admin control center (375/1440), certificate archive/detail (375/1440), and diaries/reels/homepage (375px). About professional/personal tracks were captured for AR/EN × dark/light × 375/1440 (16 combinations) before the navigation assertion failed. Later Organizations and bilingual route-matrix captures were skipped. The separate Projects Center v2 verification [50685177191](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177191) passed.

The failure message is `ar navigation link is clipped/outside the nav: المنشورات`. Source review indicates the test includes seven hidden More-menu links while the disclosure is closed. Treat this as an unresolved CI acceptance-harness blocker until the visibility-aware browser test passes; it is not evidence of a confirmed visible clipping defect. These are local CI production-build screenshots, not live-production performance tests. No timings from these steps are treated as LCP, TTFB, INP or transfer-size metrics.

## Measurement plan for closure

1. Run Lighthouse mobile and desktop three times each against the production URL.
2. Preserve JSON reports and screenshots; report median, min/max and variance.
3. Repeat with cold cache and warm cache, recording throttling profile and browser version.
4. Record request count, transferred bytes by resource type, image/font sizes and cache headers.
5. Run one weak-network profile and record LCP/INP/TBT diagnostics.
6. Separate lab data from field CrUX/RUM data and explicitly report when field data is unavailable.

## Current PR-head CI clarification — `33634570ee75131b74a1e639a2de3edb356d9f36`

This current-head record supersedes the older CI snapshot above; historical run details remain valid for their respective commits.

- Quality workflow [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233) failed at About V2 acceptance step 37 after steps 1–36 passed, including build, lint, typecheck and selected responsive captures.
- Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111) passed.
- The About assertion measures hidden secondary navigation anchors while the More disclosure is closed. This is a source-confirmed harness flaw; it is not proof of visible clipping.
- Organizations and full bilingual route-matrix captures were skipped. Overall quality CI is not green.
- None of these CI outcomes supplies LCP, INP, CLS, FCP, TTFB, JS/CSS transfer, image/font transfer or request-waterfall measurements. All performance metrics remain **Not measured**.

## Latest completed follow-up CI — `05cb6ca99dab1fdb4fcf775bc59a73dc0b357078`

Quality run [50686586426](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586426) failed again at About acceptance step 37 with the same hidden More-menu anchor assertion. Projects Center verification [50686586428](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586428) was cancelled. The final documentation HEAD later advanced to `821732f04e676b51d9a63c7c5e6116550d8172ed` without application/test source changes; no run was returned for that exact SHA.

This does not change the performance measurement status: LCP, INP, CLS, FCP, TTFB, resource transfer, request count, hydration and memory remain **Not measured**. CI build completion is not a performance result.

## Current PR HEAD CI outcome — `5580214b26e3f83b9a154708775f860ccddb13a6`

Quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804) failed at About acceptance step 37 after steps 1–36 passed. Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806) passed. This does not provide performance measurements: LCP, INP, CLS, FCP, TTFB, JS/CSS/image/font bytes, request count, hydration and memory remain Not measured.
