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
- **Not yet remediated:** all six serious instances above.
- **Required:** correct hit-area geometry/spacing for all affected project controls; correct actual foreground/background tokens for English institutions and organizations; check hover/focus/active/disabled states; preserve brand palette; rerun the full 104-measurement matrix.
- **Manual review still required:** keyboard-only journeys, visible focus, screen-reader names/announcements, dialogs/menus, zoom/reflow and reduced motion. Automated axe does not certify these.

## Acceptance criteria
- 0 critical and 0 serious axe violations on the agreed route/theme/viewport matrix.
- Text contrast >=4.5:1 for normal text and >=3:1 for large text.
- Target-size and spacing checks pass without suppressing rules.
- Manual keyboard and assistive-technology findings recorded separately.

## Current disposition
**OPEN — NOT WCAG 2.2 AA VERIFIED.**
