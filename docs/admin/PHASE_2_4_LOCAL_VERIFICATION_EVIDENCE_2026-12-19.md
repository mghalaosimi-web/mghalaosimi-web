# M.GH.AL administration — local verification evidence

**Verification date:** 2026-12-19  
**Verified source revision:** `dfa7fe3b62a7c83f559dbad69ca0675d8db7a04d`  
**Branch:** `feat/admin-master-roadmap-v2-2026-12-19`  
**Environment:** isolated Vercel Node 22 sandbox; public Git clone at the exact source revision; no Production environment variables or database credentials were injected.

## Commands and results

| Command | Result |
|---|---|
| `npm ci --no-audit --no-fund` | PASS |
| `npm --prefix mghal-backend ci --no-audit --no-fund` | PASS |
| `npm run build` | PASS (exit code 0), including project-page generation, admin static-build acceptance, the repository's full scripted test sequence, and `next build` |
| `npm run typecheck` | PASS (exit code 0) |
| `npm run lint` | PASS (exit code 0), including backend and selected frontend lint targets |
| `npm --prefix mghal-backend run check` | PASS (exit code 0), including backend TypeScript, lint, Vitest suite, Node API tests, syntax checks, and production-check scripts |

The backend Vitest output showed passing suites for API handler, admin records, admin media, API, admin reports, and Workers AI provider. The command chain completed successfully. The Next.js build emitted a non-fatal warning that a page using the Edge runtime cannot be statically generated; the build still exited successfully.

## PostgreSQL candidate-schema compatibility checks

Read-only `EXPLAIN` checks ran against Neon validation branch `br-raspy-band-b9ng2i52` and accepted all of these candidate export projections:

- projects
- certificates (`issued_at`, `expires_at`)
- articles
- organizations
- institutions
- learning progress
- Credly skill wallet
- admin localization entries
- admin records

These checks validate that the referenced columns and predicates are accepted by PostgreSQL's planner. They do not read or modify application row contents and do not prove authorization, transaction behavior, or live Production connectivity.

## GitHub Actions evidence

On application code commit `013a51cf0fcd2c42a5e1bab17e25c681cdade35d`:
- Node API CI: PASS.
- Backend CI: PASS.
- Next.js quality checks: PASS (all 50 job steps completed).
- Projects Center v2 verification: PASS after rerunning the cancelled job (run 50532415611; job 155924033346; all 29 job steps completed successfully).

The exact verified sandbox source revision `dfa7fe3...` includes subsequent documentation, current-main CV synchronization, and strengthened certificate CSV header assertions. The sandbox command suite passed on this exact revision. GitHub Actions did not expose a newly triggered workflow set for that later head through the connected integration.

## Scope and limitations

- This is isolated build/test evidence, not a Production deployment.
- No Production database DDL or data writes were executed.
- No Neon migration was applied or replayed.
- No Cloudflare Worker was redeployed.
- No PR merge was performed.
- No Vercel preview deployment was created; the existing candidate preview remains protected by SSO.
- Real owner login and authenticated Worker-to-Vercel API end-to-end behavior remain unverified.
- Backup/restore and rollback rehearsals, accessibility acceptance, canonical migration runner/provenance, and safe Production migration sequencing remain release gates.

**Decision:** code/build verification is substantially stronger, but Production release remains NOT READY until the live-system and database recovery gates above are closed.


## Live API smoke test against the Neon validation branch

The Node API server was started in the isolated sandbox using the `mghal_app_runtime` role and the validation branch connection only. The connection string was passed as an ephemeral process environment variable and was not written into the repository or logs.

| Request | Result | Interpretation |
|---|---|---|
| `GET /ready` | `200`, database `connected` | Node runtime reached the PostgreSQL validation branch. |
| `GET /api/admin/records` without bearer token | `401 UNAUTHENTICATED` | Admin handler requires an authenticated session. |
| `GET /api/admin/reports/export?resource=certificates&format=csv` without bearer token | `401 UNAUTHENTICATED` | Export route is behind the same authentication boundary. |
| `GET /api/admin/media` without bearer token | `401 UNAUTHENTICATED` | Media route is behind the same authentication boundary. |
| Same admin request with configured allowed Origin | `401` with matching `Access-Control-Allow-Origin` | Allowed-origin response proceeds to authentication. |
| Same admin request with `Origin: https://evil.example` | `403 ORIGIN_DENIED` | Untrusted browser origin is rejected. |

All requests were read-only GETs. No admin record, media, report, audit event, session, or permission was written. This validates the real Node-to-PostgreSQL connection and the unauthenticated/origin guards on the validation branch only. It does not constitute an authenticated owner-session or Worker-to-Vercel end-to-end test.


## Vercel preview environment boundary

Vercel project environment metadata was inspected without decrypting any secrets. No environment variables are scoped to the current administration branch `feat/admin-master-roadmap-v2-2026-12-19`. The production `DATABASE_URL` is Production-only; preview database variables are scoped to other historical branches. Therefore the candidate preview must fail closed rather than silently use Production. No Production database credential was copied to Preview.

A future candidate preview needs a branch-specific `DATABASE_URL` pointing only to the isolated Neon validation database, plus its own exact-origin and callback settings. This environment setup alone will not bypass Vercel deployment protection or the current daily deployment quota, and it will not make the deployed Cloudflare Worker proxy to the preview API automatically. Keep the Worker pointed at Production until a separate, authenticated preview integration path is deliberately established.
