# Candidate public performance baseline

The default CI capture starts the locally built production candidate at `http://127.0.0.1:3000`. Set `PERFORMANCE_BASELINE_ORIGIN` only when intentionally measuring a separately deployed origin.

The Playwright capture visits all 26 canonical public route variants (13 Arabic and 13 English) at 375px and 1440px with browser cache disabled. The canonical credentials route is `/credentials`; `/certificates` remains a compatibility route covered by route/redirect acceptance. It records response status, DOMContentLoaded/load/response-start timing, resource counts and same-origin byte totals, JavaScript/CSS/image byte totals where exposed, first-viewport image count/bytes, LCP/CLS observations, individual layout-shift source nodes and rectangles, horizontal overflow, and theme attribute state at DOMContentLoaded/first animation frame. It waits for document fonts and images to decode before taking the post-load measurements.

The CI report is archived as `artifacts/performance-baseline.json`.

**Interpretation:** this is a lab measurement from a CI runner, not field Core Web Vitals. It does not measure INP, CrUX, authenticated admin routes, CPU/network throttling, or cross-origin bytes that the browser does not expose. INP remains unverified until valid field or interaction data is available. Repeat measurements before making optimization decisions.
