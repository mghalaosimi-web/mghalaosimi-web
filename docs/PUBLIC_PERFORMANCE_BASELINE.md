# Deployed public performance baseline

Run with:

```bash
PERFORMANCE_BASELINE_ORIGIN=https://mghalaosimi-web.vercel.app npm run capture:performance-baseline
```

The Playwright capture visits 18 representative public routes in Arabic/English at 375px and 1440px with browser cache disabled. It records response status, DOMContentLoaded/load/response-start timing, resource counts and same-origin byte totals, JavaScript/CSS/image byte totals where exposed, first-viewport image count/bytes, LCP/CLS observations, horizontal overflow, and theme attribute state at DOMContentLoaded/first animation frame.

The CI report is archived as `artifacts/performance-baseline.json`.

**Interpretation:** this is a single-pass lab baseline of the deployed public site, not field Core Web Vitals. It does not measure INP, CrUX, authenticated admin routes, CPU/network throttling, or cross-origin bytes that the browser does not expose. The source commit recorded by CI is not necessarily the deployed production commit; the report explicitly records the target origin and candidate commit separately. Repeat measurements before making optimization decisions.
