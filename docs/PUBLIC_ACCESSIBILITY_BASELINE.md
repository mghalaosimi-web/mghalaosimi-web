# Automated public accessibility baseline

The CI browser audit runs axe-core WCAG 2.0, 2.1 and 2.2 A/AA rules against 14 public route variants in Arabic and English, at 375px and 1440px, in dark and light themes (56 route/theme/viewport combinations).

It records violations by rule, impact, route, theme, viewport and affected node target in `artifacts/accessibility-audit.json`. A route/navigation failure fails the job. Serious/critical violations are reported; CI can enforce them with `ACCESSIBILITY_FAIL_ON_SERIOUS=true` after the baseline has been reviewed and remediated.

This automated initial-state scan does not replace manual keyboard, screen-reader, zoom, motion, form-error, menu, search or dialog interaction testing. It measures the deployed public origin and may not include the current unmerged branch.
