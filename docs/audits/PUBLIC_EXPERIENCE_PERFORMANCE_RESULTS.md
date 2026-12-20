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

## Latest CI context — PR head `96d0ed6`

The production build passed in the latest quality workflow. Static browser captures passed for the administration center at 375px and 1440px, certificate archive/detail at both widths, and diaries/reels/homepage at 375px. About captures completed for AR/EN, dark/light and 375/1440px (16 track/theme/viewport combinations) before the script failed on the navigation bounds assertion. These are screenshot acceptance runs against the local CI production build, not live-production performance tests. No timings from these steps are treated as LCP, TTFB or transfer-size metrics.

## Measurement plan for closure

1. Run Lighthouse mobile and desktop three times each against the production URL.
2. Preserve JSON reports and screenshots; report median, min/max and variance.
3. Repeat with cold cache and warm cache, recording throttling profile and browser version.
4. Record request count, transferred bytes by resource type, image/font sizes and cache headers.
5. Run one weak-network profile and record LCP/INP/TBT diagnostics.
6. Separate lab data from field CrUX/RUM data and explicitly report when field data is unavailable.
