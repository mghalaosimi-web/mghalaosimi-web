# Accessibility Remediation Report — 2026-12-26

## Latest automated evidence
- Source: GitHub Actions run [#2979](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51861656323), current main SHA `f0f1eb0c950ff08d62185fb98e8a9933e9655a73`.
- Automated matrix: 104 measurements across routes, dark/light themes and mobile 375/desktop 1440.
- Critical: **0**; Serious: **6 violation instances**. Acceptance failed.
- Full JSON artifact: [mghal-public-accessibility-baseline](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51861656323/artifacts/17878251199).

## Confirmed findings
| Route | Theme | Viewport | axe rule | Reported nodes |
|---|---|---|---|---:|
| `/projects` | dark | mobile 375 | `target-size` | 9 |
| `/projects` | light | mobile 375 | `target-size` | 9 |
| `/en/institutions` | light | mobile 375 | `color-contrast` | 1 |
| `/en/organizations` | light | mobile 375 | `color-contrast` | 10 |
| `/en/institutions` | light | desktop 1440 | `color-contrast` | 1 |
| `/en/organizations` | light | desktop 1440 | `color-contrast` | 10 |

The log reports violation IDs and node counts, but does not print the individual CSS selectors/failure summaries. Use the uploaded JSON artifact to identify exact nodes before editing styles; do not guess selectors or hide the rules.

## Remediation status
- **At the original main baseline:** all six serious instances above. Candidate CSS remediations have since been added, but the current candidate-build axe run is pending.
- **Required:** correct hit-area geometry/spacing for all affected project controls; correct actual foreground/background tokens for English institutions and organizations; check hover/focus/active/disabled states; preserve brand palette; rerun the full 104-measurement matrix.
- **Manual review still required:** keyboard-only journeys, visible focus, screen-reader names/announcements, dialogs/menus, zoom/reflow and reduced motion. Automated axe does not certify these.

## Acceptance criteria
- 0 critical and 0 serious axe violations on the agreed route/theme/viewport matrix.
- Text contrast >=4.5:1 for normal text and >=3:1 for large text.
- Target-size and spacing checks pass without suppressing rules.
- Manual keyboard and assistive-technology findings recorded separately.

## Current disposition
**AUTOMATED CANDIDATE AXE PASS — MANUAL WCAG REVIEW OPEN.**



## Exact node-level remediation — 2026-12-26

The uploaded axe JSON artifact was downloaded and inspected. Exact nodes and computed colors:

- `/projects`: nine action targets per theme. Targets include the Humanity System plan action, FocusFlow plan action, and live/repository/README links in featured cards 5, 8 and 9. axe reports the effective unoccluded region as 14.5px high and safe clickable diameter 14.6px.
- `/en/institutions`: `.mghal-ip-breadcrumb > a[href="/en"]`; foreground #aa7c4d on white (3.68:1 mobile) and #aa7e4f on white (3.61:1 desktop).
- `/en/organizations`: ten `#project-<slug> > small` category labels; #E5850A on white (2.73:1).

Remediation added to the closure branch: mobile project actions now have explicit 44px dimensions and 10px row/column gaps; the light-mode institution breadcrumb uses #475569 without opacity reduction; organization category labels use #854400. Static regression assertions and contrast calculations were added. These are **implemented, not yet runtime verified**; rerun axe and the full quality workflow before changing status to verified.


## Latest candidate-head CI run #2988 — 2026-12-26

Run [#2988](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51986186314) executed on the PR head `fa39c8348ded3248152230104bf6bfafd998d682`. The consolidated build, backend suite, typecheck/lint, route/content checks, Organizations acceptance (24 screenshots), and bilingual responsive matrix (280 route + 20 Labs screenshots) passed. About V2 failed in the English fixture because the test navigated to `/about` while setting an English locale cookie, but the test-only middleware bypass intentionally prevented the locale redirect; `/about` is the Arabic route-group page. The fix is to use the actual `/en/about` route for English and `/about` for Arabic, including the corresponding locale-specific home route for swipe checks.

The axe step still reported the same six serious instances because the workflow hard-coded `ACCESSIBILITY_AUDIT_ORIGIN=https://mghalaosimi-web.vercel.app`, which audits the unchanged Production deployment rather than the candidate branch. The workflow is being corrected to omit the external-origin override and let the existing audit script launch `next start` against the candidate production build generated earlier in the same job. Performance capture is being redirected to that same candidate build for a valid same-SHA baseline. No claim of accessibility/performance pass is made until this corrected run completes.


## Candidate run correction — 2026-12-26
The first candidate-head run #2988 still audited the Production URL due to a hard-coded workflow origin; its six serious axe instances therefore describe unchanged Production, not the PR candidate. The workflow now removes that override and runs axe against the local production build generated by the same CI job. CSS remediations are present on the candidate branch; candidate-build axe verification is pending run #2990. Do not mark the fixes verified until that run reports 0 critical/serious and the artifact identifies the same candidate SHA.


## Verified candidate closure update — 2026-12-26 21:48 Asia/Aden

### Immutable source and CI evidence
- PR: [#240](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/240), still **DRAFT / OPEN / UNMERGED**.
- PR head: `d37c6cc5e19a9f023cc7f9733ebc2b9cb84be1d5`.
- Base `main`: `f0f1eb0c950ff08d62185fb98e8a9933e9655a73`.
- Consolidated quality workflow [#2996](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51989822464): **SUCCESS**; GitHub ran the PR merge ref `cd1f385f4c3b18c3a1743e69ea6592123b275dc2` (combined candidate + base) and every job step completed successfully.
- Projects Center V2 workflow [#1095](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51989822404): **SUCCESS** on the same PR merge ref.
- Candidate Vercel preview [deployment](https://vercel.com/mghalaosimi-webs-projects/mghalaosimi-web/GVeUSunfanG9AeEpmH6gzM4GcvLm): **READY**, source SHA exactly equals PR head `d37c6cc5e19a9f023cc7f9733ebc2b9cb84be1d5`.
- Production deployment remains **READY** on main SHA `f0f1eb0c950ff08d62185fb98e8a9933e9655a73`; no production deployment, merge or alias change was performed.

### Verified gates
- Install / root and backend production dependency audit: passed.
- TypeScript, lint, integrated build/test chain, Next.js build: passed.
- Backend typecheck, lint, Vitest/Node suite, API runtime, HMAC invalidation and PostgreSQL migration-manifest validation: passed; manifest validation only, no migration applied.
- SEO, sitemap, clean URLs, structured data, security headers, credentials, admin static build and page-specific acceptance: passed.
- About V2: all 19 screenshot/evidence checks and upload passed.
- Organizations: 24 screenshots and checks passed.
- Responsive acceptance: 360 screenshots (336 route screenshots + 24 Labs modal screenshots) across 14 route pairs, Arabic/English, dark/light, and 320/375/430/768/1024/1440 widths.
- axe artifact: 312 measurements, 0 Critical, 0 Serious, 0 Moderate, 0 Minor; no measurement errors. It audited the local candidate production build, not live Production. Initial states only; dynamic states and manual assistive-technology review remain open.
- Performance artifact: 52 lab measurements (26 route variants × 375/1440). Overall LCP median 156ms, p75 180ms, max 540ms; CLS 0 throughout; horizontal overflow 0. Unthrottled localhost CI lab only; INP/CrUX not measured. Do not interpret as production field CWV.

### Current work classification
| Work item | Current status | Evidence / limitation |
|---|---|---|
| Prior six serious axe instances | `COMPLETED_AND_VERIFIED` for candidate initial states | 312-measurement candidate axe artifact has zero violations; live Production has not yet received the candidate. |
| About V2 capture | `COMPLETED_AND_VERIFIED` | 19 screenshots and review evidence passed/uploaded in #2996. |
| Bilingual responsive matrix | `COMPLETED_AND_VERIFIED` | 360 screenshots across six widths in #2996. |
| Typecheck/lint/build/backend/security/SEO gates in PR CI | `COMPLETED_AND_VERIFIED` | All steps in #2996 completed successfully; see limitations below. |
| ReadmeRenderer safe full Markdown/GFM | `PARTIALLY_IMPLEMENTED` | Current bespoke renderer remains incomplete and does not scheme-allow-list destinations. No parser dependency is installed; do not claim hardened. |
| Repository default branch for relative README assets | `PARTIALLY_IMPLEMENTED` | Live GitHub metadata shows 18/19 project repositories default to `main`; `mghalaosimi-web/mghal-digital-automation` defaults to `dependabot/npm_and_yarn/npm_and_yarn-0b6ad11b3f`. Existing README URL for that repository still names `main`; fix/verify separately. |
| Manual keyboard/screen-reader/zoom/motion review | `NOT_STARTED` / owner-assisted review required | Automated axe is not a substitute. |
| Performance field INP/CrUX | `BLOCKED_EXTERNAL` | CI lab run is unthrottled local loopback; no field dataset available in this run. |
| Full unique-work reconciliation of 244 branches / 239 PRs | `PARTIALLY_IMPLEMENTED` | Inventory captured: 244 branches, 30 open PRs, 209 closed PRs. Only this mission PR has been fully reconciled here; remaining branch/PR patch ancestry is not all diff-reviewed. No old work was deleted or closed. |

### Release decision
The automated candidate CI gate is **PASSED**, but the project is **NOT READY FOR FINAL CLOSURE**. Keep PR #240 draft/open until ReadmeRenderer hardening, manual accessibility review, full branch/PR reconciliation and owner review are complete. No merge to `main` or Production deployment is authorized without the owner's explicit approval.
