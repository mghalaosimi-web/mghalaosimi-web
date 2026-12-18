# M.GH.AL — Render Legacy Infrastructure Inventory

**Snapshot:** 2026-12-18  
**Workspace:** My Workspace (Render)  
**Scope:** Read-only service, project, deployment and environment-variable-name inspection.  
**Status:** No Render service was changed, suspended, deleted or redeployed.

## 1. Account inventory

Render returned 23 services across the connected workspace:

| Group | Count | Notes |
|---|---:|---|
| M.GH.AL portfolio / legacy site services | 16 | Multiple historical, preview and release services |
| DEBWAN LIVE | 3 | API, football web, football preview |
| ALNASR previews | 2 | Static visual previews; auto-deploy disabled |
| Academic systems | 2 | Al-Manar College Portal and Yemen Universities Student System |
| **Total** | **23** | |

Twenty-two services are not suspended; one service, `debwan-live-football-web`, is suspended. Several services are public `onrender.com` endpoints.

## 2. M.GH.AL services

All 16 M.GH.AL services returned as not suspended and configured with auto-deploy enabled.

| Service | Type | Source repository | Branch | Current status |
|---|---|---|---|---|
| `mghal-official` | Static site | mghalaosimi-web/mghalaosimi-web | main | Live deployment on current main SHA |
| `mghal-static` | Static site | mghalaosimi-web/mghalaosimi-web | fix/site-quality-audit-2026-10-31 | Active legacy static service |
| `m.gh.al` | Web service | mghalaosimi-web/mghalaosimi-web | feat/profile-media-and-credentials | Active older branch |
| `mghal-final-web` | Web service | mghalaosimi-web/mghalaosimi-web | feat/node-postgres-backend-2026-11-08 | Active preview service |
| `mghal-final-site` | Web service | mghalaosimi-web/mghalaosimi-web | feat/node-postgres-backend-2026-11-08 | Active preview service |
| `mghal-final-preview` | Web service | mghalaosimi-web/mghalaosimi-web | feat/node-postgres-backend-2026-11-08 | Active preview service |
| `mghal-node-api-preview` | Web service | mghalaosimi-web/mghalaosimi-web | feat/node-postgres-backend-2026-11-08 | Active API preview; environment key names require scope review |
| `mghal-next-preview` | Web service | mghalaosimi-web/mghalaosimi-web | feature/mghal-arfat-full-integration | Active preview service |
| `mghal-developer-live-static` | Static site | mghalaosimi-web/mghalaosimi-web | design/arfat-inspired-ui-2026-11-07 | Active preview service |
| `mghal-developer-live-preview` | Web service | mghalaosimi-web/mghalaosimi-web | design/arfat-inspired-ui-2026-11-07 | Active preview service |
| `mghal-brand-preview` | Static site | mghalaosimi-web/mghalaosimi-web | fix/mghal-official-light-brand-system-2026-11-07 | Active preview service |
| `mghal-portfolio-integration-preview` | Web service | mghalaosimi-web/mghalaosimi-web | feature/mghal-arfat-full-integration | Active preview service |
| `mghal-social-preview` | Static site | mghalaosimi-web/mghalaosimi-web | feat/mghal-google-identity-linking-2026-11-07 | Active preview service |
| `mghal-release-current` | Static site | mghalaosimi-web/mghalaosimi-web | feat/mghal-credentials-projects-expansion-2026-11-05 | Active legacy release service |
| `mghal-release` | Static site | mghalaosimi-web/mghalaosimi-web | fix/mghal-dual-deploy-hardening-2026-11-05 | Active legacy release service |
| `mghal-digital-os` | Web service | mghalaosimi-web/mghal-digital-os | main | Separate product service |

### 2.1 Main-branch Render service

Service `mghal-official`:
- Type: Static Site.
- Source: current M.GH.AL repository, branch `main`.
- Auto-deploy: enabled.
- Latest deployment status: `live`.
- Deployed commit: `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`.
- Deploy trigger: new commit.
- No service-level environment variable names were returned.
- URL: `https://mghal-official.onrender.com`.

A read-only fetch of this Render URL returned an older static portfolio presentation from the repository's `public/index.html` tree, with canonical URL pointing to `https://mghalaosimi-web.vercel.app/`. Its `/institutions` path returned 404.

This is not the same rendering path as the Next.js App Router site on Vercel. It is a legacy static deployment on the current main commit.

### 2.2 Render PostgreSQL API preview

Service `mghal-node-api-preview`:
- Type: Web Service.
- Branch: `feat/node-postgres-backend-2026-11-08`.
- Auto-deploy: enabled.
- Not suspended.
- Environment variable names returned (values were not requested or read):
  - `ALLOWED_ORIGINS`
  - `DATABASE_URL`
  - `OWNER_BOOTSTRAP_TOKEN`
  - `PG_POOL_MAX`
  - `PUBLIC_SITE_URL`

The presence of these names does not establish whether the database URL points to Production or an isolated preview database. That scope must be verified by the owner or through non-secret metadata. No secret value was accessed.

The `mghal-final-web` and `mghal-final-site` services also point to the older Node/Postgres feature branch and have `MGHAL_PREVIEW_API_BASE` and `NODE_ENV` variable names.

## 3. Other project services

### DEBWAN LIVE
| Service | Type | Branch | Suspended |
|---|---|---|---|
| `debwan-live-api` | Web service | feature/football-hub-official-free-sources | No |
| `debwan-live-football-web` | Web service | feature/football-hub-official-free-sources | Yes |
| `debwan-live-football-preview` | Web service | feature/football-hub-official-free-sources | No |

The API and football preview remain active on Render. Their presence should be reconciled with the canonical hosting decision before any retirement. No service was changed.

### ALNASR
- `alnasr-full-visual-preview` — static site, branch `preview/alnasr-static`, auto-deploy disabled.
- `alnasr-visual-preview` — static site, branch `foundation/alnasr-commerce-acceptance`, auto-deploy disabled.

### Academic systems
- `almanar-schedule-system` — web service, repository `yemen-universities-student-system`, branch `main`.
- `manar-schedule-system` — web service, repository `almanar-college-portal`, branch `main`.

## 4. Architectural and operational implications

1. Render is not currently a single temporary preview: it contains 23 services, including active main-branch and feature-branch deployments.
2. The M.GH.AL main-branch Render static service auto-deploys every new main commit, creating a second public deployment path.
3. The Vercel canonical alias and Render static deployment currently serve different application entry points and different content.
4. The Node/Postgres preview service contains database and owner-bootstrap environment variable names. Its target environment is unknown without reading secrets; do not expose or copy their values.
5. Multiple old feature branches remain wired to active Render services. A future branch cleanup could trigger deploys or break previews if service dependencies are not mapped first.
6. DEBWAN LIVE has active Render services; ALNASR preview services and academic-system services should be treated as separate products, not M.GH.AL portfolio hosting.

## 5. Required retirement plan — no action taken

Before retiring any Render service:
1. Identify its current domain, users, external links and integrations.
2. Identify its database, storage and environment dependencies without revealing secret values.
3. Confirm the canonical Vercel/other deployment serves the required routes and APIs.
4. Export required logs/assets and preserve deployment history.
5. Confirm no project relies on the service for API, media, cron or webhook behavior.
6. Obtain explicit owner approval.
7. Suspend before delete where appropriate, observe for regressions, then delete only after approval.

**No Render service was suspended, deleted, reconfigured or redeployed in this inventory.**