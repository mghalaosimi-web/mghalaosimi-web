# Automated public accessibility acceptance

The CI browser audit runs axe-core WCAG 2.0, 2.1 and 2.2 A/AA rules against 14 public route variants in Arabic and English, at 375px and 1440px, in dark and light themes (56 route/theme/viewport combinations).

The default CI target is the locally built candidate (`http://127.0.0.1:3000`), started by the audit script after the production build. Set `ACCESSIBILITY_AUDIT_ORIGIN` only when intentionally auditing a separately deployed origin. This prevents a passing or failing production snapshot from being misattributed to an unmerged PR.

It records violations by rule, impact, route, theme, viewport and affected node target in `artifacts/accessibility-audit.json`. Route/navigation failures and any remaining Critical or Serious axe violations fail acceptance. Moderate/minor findings remain reported and require review; automated zero-violation results do not replace manual keyboard, screen-reader, zoom, motion, form-error, menu, search or dialog interaction testing.
