# Performance Baseline Report — 2026-12-26

## Current candidate
- Main SHA: `f0f1eb0c950ff08d62185fb98e8a9933e9655a73`.
- Latest quality workflow: [#2979](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51861656323).
- The configured performance capture step and upload were **SKIPPED** after the accessibility capture failed.

## Current measured values
No LCP, INP or CLS values were produced by run #2979. Therefore this report does not claim that the candidate meets any Core Web Vitals target.

| Metric | Target | Current-SHA result |
|---|---:|---|
| LCP | <= 2.5 s | NOT MEASURED |
| INP | <= 200 ms | NOT MEASURED |
| CLS | <= 0.1 | NOT MEASURED |

## Historical evidence (not current baseline)
The prior completion report recorded local lab measurements for an earlier `mission/integration` candidate and a specific Labs CLS improvement. Those values are historical and cannot be transferred to current `main`. Earlier Public Experience evidence also noted mobile LCP samples exceeding 2.5s and no INP/CrUX value.

## Required measurement protocol
After accessibility passes, run repeatable Lighthouse/Playwright measurements on the same immutable candidate and production deployment; record URL, locale, theme, viewport, device/network throttling, browser/version, sample count, median and p75 where available. Keep laboratory measurements separate from field/CrUX data. Capture before/after values and include failures/outliers rather than dropping them.

## Current disposition
**OPEN — PERFORMANCE GATE NOT MEASURED ON CURRENT SHA.**
