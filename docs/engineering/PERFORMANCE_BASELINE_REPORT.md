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


## Candidate CI lab baseline — 2026-12-26
- Workflow: [#2996](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51989822464), PR merge ref `cd1f385f4c3b18c3a1743e69ea6592123b275dc2`, PR head `d37c6cc5e19a9f023cc7f9733ebc2b9cb84be1d5`.
- Source artifact identifies local candidate production build at `http://127.0.0.1:3000`; 52 measurements across 26 route variants at 375px and 1440px.
- LCP: overall median **156ms**, p75 **180ms**, maximum **540ms**. Mobile 375px median 140ms / p75 164ms / max 540ms; desktop 1440px median 180ms / p75 200ms / max 480ms.
- CLS: **0.000 in all 52 measurements**. Horizontal overflow: **0/52**.
- JS transfer bytes median: 231,390 bytes (overall approximate; browser-reported same-origin resources). Image transfer is highly route-dependent; one route's image transfer reached 2.76MB.
- Environment: one unthrottled GitHub Actions runner, localhost production build, Chromium/Playwright, single pass. This is lab-only and not comparable to real user network/CPU or live Vercel edge performance.
- **INP: NOT MEASURED. CrUX/field CWV: NOT MEASURED.** The script does not provide a field dataset or CPU/network throttling.
- The artifact's source commit is GitHub's PR merge ref, not the production main SHA. It validates the candidate build in CI only.

## Current disposition
**CANDIDATE LAB BASELINE CAPTURED; FIELD CORE WEB VITALS NOT VERIFIED.** LCP/CLS are within the numerical targets in this local lab sample, but the project cannot claim field CWV compliance or INP compliance from this evidence.
