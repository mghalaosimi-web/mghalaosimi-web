# M.GH.AL — Infrastructure and Deployment Architecture

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Document ID:** MGHAL-INFRA-ARCH-001  
**Snapshot:** 2026-12-18  
**Status:** As-is evidence plus target operating model; Phase 1 review required.

## 1. System context

M.GH.AL's public website and shared Node.js API are operated as one Next.js modular-monolith application on Vercel, backed by the existing Neon PostgreSQL database. The owner-approved administration presentation is separately hosted as static assets on Cloudflare Workers and calls the same Vercel API. The admin Worker has no API or data bindings and does not replace any part of the Vercel + Neon application backend. Source is controlled in GitHub and built through GitHub Actions. External identity and credential providers remain external evidence sources, not database replacements.

```mermaid
flowchart TD
  U["Public visitors / search engines"]
  G["GitHub repository and pull requests"]
  CI["GitHub Actions quality pipeline"]
  V["Vercel Next.js application and API"]
  N[("Neon PostgreSQL")]
  R["Legacy Render services"]
  X["External identity and credential providers"]
  U --> V
  G --> CI
  CI --> V
  V --> N
  V --> X
  G --> R
```

The Render relationship is shown as legacy/temporary. It is not the target official application host.

## 2. GitHub source and release control

Repository: `mghalaosimi-web/mghalaosimi-web`.

- Default branch: `main`.
- Captured main HEAD: `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`.
- Canonical roadmap PR: #163, open and not merged.
- Phase 0 evidence PR: #164, Draft and not merged.
- 172 non-main branches compared with main; extensive divergence remains.
- GitHub Actions include Next.js quality and backend quality workflows.
- Main quality workflow run 50125680935 passes lint, typecheck and build but fails the bilingual screenshot acceptance matrix.
- Vercel check on current main reports build-rate-limit.

Release rules:
1. Every implementation unit uses a feature branch.
2. CI evidence is attached to the exact commit SHA.
3. Pull requests are reviewed before merge.
4. Production deployment is tied to the reviewed main commit.
5. A READY deployment must be smoke-tested on the canonical domain.
6. No production promotion or merge without owner approval.

## 3. Official Vercel hosting

Vercel project: `mghalaosimi-web`.

- Canonical public URL: `https://mghalaosimi-web.vercel.app`.
- Runtime: Next.js on Node.js.
- API and website share the same Vercel project.
- API catch-all route: `app/api/[...path]/route.ts`.
- Production environment includes a Neon `DATABASE_URL` scoped by its project configuration.
- Current captured canonical alias points to READY deployment commit `236fca5956be1687869b2891c0270fda3aa8ded9`.
- Current main is `23854200...`; no successful Vercel deployment for that exact SHA was established.
- A later production-target attempt for `ed98c2f...` is ERROR; current main's Vercel check reports build-rate-limit.
- Live health/readiness are healthy, but `/institutions` returns 404 on the canonical alias.

The target is one canonical Vercel public-site/API deployment plus one independent static-only admin presentation host. Render is not a target host. The Cloudflare Worker must serve only admin assets and security headers; it must not host API routes, connect to Neon, or recreate D1/KV/R2.

## 4. Neon PostgreSQL

Neon project: `billowing-snow-49569906`  
Database: `mghal_portfolio`  
Engine: PostgreSQL 17  
Region: `aws-eu-central-1`.

### Production
- Branch: `main`.
- Branch ID: `br-morning-cherry-b9l25msz`.
- 31 public base tables.
- 13 applied migration ledger rows.

### Staging
- Branch: `mghal-content-catalog-staging-2026-12-18`.
- Branch ID: `br-plain-thunder-b9zubygw`.
- Child of Production main.
- 40 public base tables.
- 22 migration ledger rows.

Production and Staging must remain isolated. A schema or seed change in Staging is not a Production change. SQL migrations are the only approved schema evolution mechanism; no `prisma db push`, no D1 recreation, and no destructive migration without explicit approval.

## 5. Render legacy footprint

Render returned 23 services across M.GH.AL, DEBWAN LIVE, ALNASR previews and academic systems.

The main-branch `mghal-official` static site:
- tracks `main`;
- auto-deploys;
- has a live deployment at current main SHA `23854200...`;
- serves the legacy `public/index.html` static experience;
- sets the Vercel URL as canonical.

The service is not the Next.js App Router deployment and must not be confused with the official Vercel application. Several other M.GH.AL preview services track old feature branches. One Node/Postgres preview has `DATABASE_URL` and `OWNER_BOOTSTRAP_TOKEN` environment key names; values and target database were not read.

No Render service was changed, suspended or deleted.

## 6. Environment and secrets boundary

- Vercel environment variables were inspected with `decrypt=false`.
- Secret values were not decrypted or copied.
- Production and preview targets are distinct.
- Preview variables include branch-specific Neon URLs.
- Connector metadata flags some encrypted database URL variables as `readable-secret`; this requires review, but does not prove public exposure.
- Production Google client ID exists, but no Production-scoped Google client secret was returned. The public OAuth config endpoint reports disabled.
- Render's Node/Postgres preview includes DB/bootstrap key names; its target environment remains unverified.

See [Environment and Secrets Inventory](../operations/ENVIRONMENT_AND_SECRETS_INVENTORY_2026-12-18.md).

## 7. CI/CD operating model

Target flow:

```text
Feature branch
   |
   v
Pull request to main
   |
   v
Static checks + typecheck + unit/integration tests
   |
   v
Production build + browser acceptance
   |
   v
Human review and owner approval
   |
   v
Merge to main
   |
   v
Vercel deployment for exact main SHA
   |
   v
Health/readiness + route smoke + data checks
   |
   v
Verified release
```

Current complication: the Render `mghal-official` static site also auto-deploys from main. Until explicitly retired, every main push may update both Vercel and the Render static service. This duplicate deployment path must be documented in release notes and retired only after dependency review and owner approval.

## 8. Backups and recovery

Neon contains historical backup branches, including:
- `credentials-sync-pre-migration-backup-2026-12-17`
- `phase1-pre-migration-backup-2026-11-21`

A backup branch existing is not proof that a restore procedure works. The target recovery procedure must include:
- isolated branch restore;
- schema and representative data validation;
- application connection test;
- measured recovery time;
- recorded recovery point;
- explicit owner sign-off.

No restore drill was performed in this snapshot.

## 9. Operational monitoring

The current baseline verifies:
- `/api/health`: healthy and database connected;
- `/api/ready`: ready and database connected;
- safe bootstrap status: owner exists, rotation not required.

The following are not yet evidenced:
- centralized structured logs and retention;
- error monitoring and alert routing;
- database connection saturation and query observability;
- scheduled backup verification;
- recovery drill;
- deployment rollback rehearsal;
- uptime and incident runbooks.

## 10. Explicit non-goals for the foundation phase

- Do not add microservices.
- Do not reintroduce Cloudflare D1 or a Worker-hosted API/data plane. The approved static-only admin asset host is the sole Cloudflare runtime exception.
- Do not make Render a permanent official host.
- Do not tune performance before the core architecture, data integrity, access controls and functional acceptance are stable, unless a proven blocker requires immediate intervention.
- Do not change production environment variables, secrets, database schema or deployment state without the required approval.