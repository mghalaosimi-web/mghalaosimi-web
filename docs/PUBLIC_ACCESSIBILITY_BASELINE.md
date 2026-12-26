# Automated public accessibility acceptance

The CI browser audit runs axe-core WCAG 2.0, 2.1 and 2.2 A/AA rules against all 26 canonical public route variants (13 Arabic and 13 English), at 320px, 375px, 430px, 768px, 1024px and 1440px, in dark and light themes (312 route/theme/viewport combinations). The canonical credentials route is `/credentials`; `/certificates` is a compatibility route and is covered by route/redirect acceptance.

The default CI target is the locally built candidate (`http://127.0.0.1:3000`), started by the audit script after the production build. Set `ACCESSIBILITY_AUDIT_ORIGIN` only when intentionally auditing a separately deployed origin. This prevents a passing or failing production snapshot from being misattributed to an unmerged PR.

It records violations by rule, impact, route, theme, viewport and affected node target in `artifacts/accessibility-audit.json`. Route/navigation failures and any remaining Critical or Serious axe violations fail acceptance. Moderate/minor findings remain reported and require review; automated zero-violation results do not replace manual keyboard, screen-reader, zoom, motion, form-error, menu, search or dialog interaction testing.
