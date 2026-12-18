# M.GH.AL — Environment and Secrets Metadata Inventory

**Snapshot:** 2026-12-18  
**Scope:** Vercel project environment-variable metadata and selected Render service key names.  
**Safety:** No secret was decrypted, copied, printed into this file, or modified.

## 1. Vercel project

Project: `mghalaosimi-web`  
Project ID: `prj_ZVjgkEPALtFwhTvdFJ5kseEz5e7s`.

The Vercel environment inventory was queried with `decrypt=false`. This file records only key names, targets, types, branch scope and non-secret comments. It deliberately excludes all values and ciphertext.

### Production-scoped keys observed

| Key | Type | Target | Observation |
|---|---|---|---|
| `DATABASE_URL` | Encrypted | Production | Comment describes a production-only application role scoped to Neon main and `mghal_portfolio.public`; connector metadata flags `readable-secret` |
| `GOOGLE_CLIENT_ID` | Plain | Production | Production OAuth client ID exists |
| `GOOGLE_AUTH_ENABLED` | Plain | Production | Configured as enabled in Vercel metadata |
| `GOOGLE_REDIRECT_URI` | Plain | Production | Production callback URI configured |
| `PUBLIC_SITE_URL` | Plain | Production | Canonical Vercel origin |

No production-scoped `GOOGLE_CLIENT_SECRET` entry was returned. The only `GOOGLE_CLIENT_SECRET` entry is preview-scoped to `feat/google-backed-follow-header-cta`.

A read-only call to the public endpoint:
`GET https://mghalaosimi-web.vercel.app/api/public/auth/google/config`
returned:
`{"enabled":false,"provider":"google"}`.

Therefore Google OAuth is not currently exposed as enabled by the live Production API, despite the production `GOOGLE_AUTH_ENABLED` key being present. This is consistent with a missing production client secret, but the exact runtime condition should be confirmed from source and configuration without reading secret values.

### Preview-scoped keys observed

Preview branches include:
- `feat/google-backed-follow-header-cta`: `GOOGLE_CLIENT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_AUTH_ENABLED`, `PUBLIC_SITE_URL`, `GOOGLE_REDIRECT_URI`, `DATABASE_URL`.
- `fix/phase1-uiux-seo-safe-2026-11-23`: `DATABASE_URL`.
- `fix/contact-experience-neon-inbox-2026-11-21`: `DATABASE_URL`.
- `fix/phase1-rate-limit-ssl-2026-11-20`: `DATABASE_URL`.
- `fix/seo-sitemap-lastmod-2026-11-20`: `DATABASE_URL`.
- `fix/vercel-native-neon-api`: `DATABASE_URL`.

The comments describe these as isolated preview Neon branches, not Production. This description must be validated against branch IDs and connection ownership before reusing or retiring them.

### Secret metadata flags

The Vercel connector returned `securityIssues: ["readable-secret"]` for several encrypted `DATABASE_URL` records, including Production and some preview branches. This is a metadata finding requiring review. It does not prove public exposure, and no secret value was decrypted or read. Treat it as a security review item until the account-level meaning and scope are confirmed.

### Legacy development key

- `MGHAL_API_BASE` is development-only.
- Its Vercel comment says active Production and Preview runtime dispatch internally to Neon PostgreSQL and do not read this variable.
- The same comment says not to use Render as a production upstream.

Do not revive this variable as a production API dependency.

## 2. Render key-name metadata

The active `mghal-node-api-preview` service on branch `feat/node-postgres-backend-2026-11-08` returned these key names:
- `ALLOWED_ORIGINS`
- `DATABASE_URL`
- `OWNER_BOOTSTRAP_TOKEN`
- `PG_POOL_MAX`
- `PUBLIC_SITE_URL`

Values were not requested or read. The target database branch and whether the bootstrap token is active must be confirmed without revealing values.

The `mghal-final-web` and `mghal-final-site` services expose key names `MGHAL_PREVIEW_API_BASE` and `NODE_ENV`; no values were inspected.

## 3. Required secret governance

1. Use separate credentials and databases for Production and each writable preview.
2. Use the narrowest PostgreSQL role required by the service.
3. Avoid reusing a single `DATABASE_URL` across branches.
4. Verify branch ownership and expiry for every preview secret.
5. Rotate credentials if an actual exposure is confirmed.
6. Keep bootstrap credentials disabled or short-lived after owner setup.
7. Never log, commit, copy into issues, or include secret values in reports.
8. Review Vercel `readable-secret` metadata with the account owner and platform documentation.
9. Verify production OAuth configuration with the public config endpoint and a controlled preview OAuth test; do not enable Production merely to make a check pass.
10. Remove stale preview variables only after their PRs and services are reconciled and explicit approval is obtained.

**No environment variable was created, updated, deleted or decrypted.**