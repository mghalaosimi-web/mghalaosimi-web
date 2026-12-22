# Public Experience Performance Measurement Plan

**Status:** Measurement specification; no numeric results claimed  
**Goal:** Establish reproducible performance and resource baselines for the production site and candidate build.

## Measurement environments
- Production: record URL, timestamp, deployment/build SHA, region and network profile.
- Candidate: record exact branch and commit, build command, server mode and hosting preview URL.
- Use the same routes, viewports, locale, theme, test data and network conditions for comparisons.
- Run at least three repeat measurements per scenario; report median and spread, not a single best run.

## Browser performance
Collect Lighthouse (mobile and desktop) and Chrome DevTools/Performance traces for representative routes:
- LCP, INP, CLS, FCP, TTFB and Speed Index.
- Total blocking time as a diagnostic metric.
- Initial document size, transferred bytes, decoded image bytes, JS/CSS bytes and font bytes.
- Request count, third-party requests, cache hit behavior and critical request chains.
- Long tasks, main-thread time, hydration cost and unused JavaScript.
- Console errors, failed requests, image decode failures and hydration warnings.

## Core Web Vitals targets
Use current Google guidance at the time of measurement. As working acceptance thresholds, target LCP <= 2.5 s, INP <= 200 ms and CLS <= 0.1 at the 75th percentile. Distinguish lab data from field data; do not present Lighthouse as real-user field metrics.

## Network profiles
Test at minimum:
- Fast desktop broadband.
- Mid-tier mobile network.
- Constrained mobile network with elevated latency and limited bandwidth.
- Cold cache and warm cache.

## Server and data path
Trace each route's server render and data path:
- Count database/API calls per navigation and per page render.
- Record query duration, connection wait, timeout, retries and response size where observable.
- Identify sequential requests that can be parallelized safely.
- Verify cache headers, Next.js fetch/cache behavior, ISR/revalidation and CDN behavior.
- Check whether static pages unnecessarily depend on PostgreSQL.
- For diaries and other dynamic content, verify freshness and publishing invalidation before caching changes.

## Asset and hosting resource budget
Inventory actual image/PDF/font sizes and delivery formats. Record Vercel function invocations/duration/egress and Neon compute/connection/query usage only when authorized telemetry is available. Do not infer provider usage from browser timings.

## Reporting format
For every measurement record: route, timestamp, commit, environment, viewport, locale, theme, cache state, network profile, tool/version, raw result, median, threshold, evidence link and limitations.

## Guardrails
No performance score is to be fabricated or extrapolated from source inspection. Do not remove content, lower image quality materially, or alter cache semantics solely to improve a synthetic score. Preserve originals and validate visual quality after optimization.
