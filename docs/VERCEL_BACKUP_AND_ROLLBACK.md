# M.GH.AL — Vercel Backup & Rollback Guide

- **Backup Host:** Vercel (`mghalaosimi-web.vercel.app`)
- **Primary Host:** Cloudflare Pages (`mghalaosimi.pages.dev`)
- **Last Pre-Migration `main` Commit:** `76f0719f` (*Harden full project README rendering and repository assets (#243)*)
- **Migration Branch:** `seo/cloudflare-origin-migration-2026-12-30`

---

## 1. Backup Preservation Rules

1. **Do NOT delete** the Vercel project (`mghalaosimi-web`) or any existing production/preview deployments.
2. **Do NOT delete** or overwrite the shared Neon PostgreSQL database schema.
3. The host-scoped 301 redirects in `vercel.json` only trigger when `Host: mghalaosimi-web.vercel.app`. Any direct Vercel deployment URL (`https://mghalaosimi-web-<hash>.vercel.app`) continues to serve the full application for inspection and rollback.
4. Keep `mghal-api-runtime.mjs`, `next.config.ts`, and `vercel.json` compatible with Vercel (`VERCEL=1` enables `<SpeedInsights />` automatically when running on Vercel).

---

## 2. Build & Environment Reference (Without Secret Values)

- **Framework:** Next.js 15 (`npm run build` / `NEXT_PRIVATE_STANDALONE=true npx next build`)
- **Required Environment Variables (Vercel & Cloudflare Pages):**
  - `DATABASE_URL` (Neon PostgreSQL connection string)
  - `PUBLIC_SITE_URL` (`https://mghalaosimi.pages.dev` on Cloudflare; `https://mghalaosimi-web.vercel.app` on Vercel rollback)
  - `ALLOWED_ORIGINS`
  - `GOOGLE_AUTH_ENABLED`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`
  - `GEMINI_API_KEY`
  - `REVALIDATE_HMAC_SECRET` (optional)

---

## 3. Rollback Procedure (Restoring `mghalaosimi-web.vercel.app`)

If you ever need to restore `mghalaosimi-web.vercel.app` as an active site instead of redirecting 301 to Cloudflare Pages:

1. **Identify the last known-good pre-redirect Vercel Deployment URL:**
   ```bash
   vercel ls mghalaosimi-web
   ```
   Locate the deployment built from commit `76f0719f` (or the latest `READY` deployment prior to the 301 redirect deployment).

2. **Re-point the `mghalaosimi-web.vercel.app` alias to that deployment (Instant Rollback):**
   ```bash
   vercel alias set <PRE_REDIRECT_DEPLOYMENT_URL> mghalaosimi-web.vercel.app
   ```

3. **Verify Rollback:**
   ```bash
   curl -I https://mghalaosimi-web.vercel.app/
   # Expect HTTP/2 200 (no 301 redirect to pages.dev)
   ```

4. **Optional Code Rollback:**
   If deploying fresh from Git, check out commit `76f0719f` (or revert the `has: [{ type: "host", value: "mghalaosimi-web.vercel.app" }]` blocks in `vercel.json`) and set `PUBLIC_SITE_URL=https://mghalaosimi-web.vercel.app` in Vercel Environment Variables.
