# Security Review Report — 2026-12-26

## Scope
Read-only review of current repository evidence and the latest CI run. No Production data, database schema, migrations, secrets, provider configuration or admin service were modified.

## Checks evidenced by current CI
Run [#2979](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51861656323) passed:
- Root production dependency audit (`npm audit --omit=dev --audit-level=moderate`).
- Backend production dependency audit.
- Backend typecheck, lint, Vitest and Node test suite.
- API runtime tests and security-header checks.
- Publish invalidation endpoint/HMAC logic tests.
- PostgreSQL candidate migration manifest validation (validation only; no migration applied).

## Source-review finding: project README renderer
`app/projects/[slug]/ReadmeRenderer.tsx` is a bespoke partial Markdown parser. It does not explicitly allow-list URL schemes before placing parsed destinations into `href`/image `src`; relative GitHub assets are hard-coded to `main`. This is a hardening and correctness gap requiring targeted tests for `javascript:`, protocol-relative URLs, data URLs, external HTTPS, relative paths and malformed Markdown. No successful exploit is asserted by this source observation.

## Not independently verified
- Full authenticated RBAC and owner-only inbox flows against current Production.
- CSRF behavior for every state-changing endpoint.
- Rate-limit behavior under load and all abuse paths.
- Production secret rotation and Worker-to-Vercel HMAC integration.
- Full dynamic XSS/open-redirect review across every API and route.
- External dependency review beyond the CI audit scope; penetration testing.

## Safety
No secret values were fetched or printed. No database write/migration, D1 use, Prisma push, provider setting change or destructive operation was performed.

## Current disposition
**PARTIALLY REVIEWED — NOT A SECURITY CERTIFICATION.**


## Markdown renderer dependency note
The root `package.json` has no direct `react-markdown`, `remark`, `rehype`, `marked` or equivalent Markdown parser dependency. `ReadmeRenderer.tsx` therefore remains a hand-written partial parser. The code does not call `dangerouslySetInnerHTML`, but parsed link/image destinations are not explicitly scheme-allow-listed, and relative repository assets are hard-coded to `main`. Do not classify this renderer as hardened until parser/URL tests and a correct repository-default-branch strategy are in place.


## Candidate run #2996 — additional evidence
The PR merge-ref workflow passed root and backend production dependency audits (`npm audit --omit=dev --audit-level=moderate`), backend typecheck/lint/Vitest/Node tests, API runtime tests, security-header tests, HMAC invalidation logic, and PostgreSQL migration-manifest validation. No migration was applied and no secrets were read or modified.

This is not a penetration test or security certification. Full authenticated RBAC/owner-only flows, CSRF coverage across all state-changing endpoints, abuse/rate-limit load testing, production HMAC integration, and comprehensive XSS/open-redirect review remain unverified. The README renderer remains an outstanding security/correctness issue: no explicit scheme allow-list, incomplete Markdown grammar, and repository-relative assets still assume `main`. Do not close the security review until that renderer is hardened and its hostile-input tests pass.

Live repository metadata checked 19 project repositories: 18 currently report `main` as default branch; `mghalaosimi-web/mghal-digital-automation` reports `dependabot/npm_and_yarn/npm_and_yarn-0b6ad11b3f`. Its project catalog README link still uses `main`, so its relative asset resolution is not confirmed correct.

**Disposition: PARTIALLY REVIEWED — NOT A SECURITY CERTIFICATION.**
