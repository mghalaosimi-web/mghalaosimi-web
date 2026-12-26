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



## Exact node-level remediation — 2026-12-26

The uploaded axe JSON artifact was downloaded and inspected. Exact nodes and computed colors:

- `/projects`: nine action targets per theme. Targets include the Humanity System plan action, FocusFlow plan action, and live/repository/README links in featured cards 5, 8 and 9. axe reports the effective unoccluded region as 14.5px high and safe clickable diameter 14.6px.
- `/en/institutions`: `.mghal-ip-breadcrumb > a[href="/en"]`; foreground #aa7c4d on white (3.68:1 mobile) and #aa7e4f on white (3.61:1 desktop).
- `/en/organizations`: ten `#project-<slug> > small` category labels; #E5850A on white (2.73:1).

Remediation added to the closure branch: mobile project actions now have explicit 44px dimensions and 10px row/column gaps; the light-mode institution breadcrumb uses #475569 without opacity reduction; organization category labels use #854400. Static regression assertions and contrast calculations were added. These are **implemented, not yet runtime verified**; rerun axe and the full quality workflow before changing status to verified.
