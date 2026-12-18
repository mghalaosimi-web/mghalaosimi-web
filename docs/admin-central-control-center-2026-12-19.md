# M.GH.AL Central Administration Control Center — 2026-12-19

## Authority
This is an implementation note subordinate to `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md`. It does not replace the master roadmap or authorize database migrations, production data edits, secret changes, or unrelated branch merges.

## Scope mapped from the master roadmap
The master roadmap section 3.2 defines the owner management center across 20 capabilities: dashboard; identity/CV; journals and publishing; media; academic records; college contributions; projects/tasks/milestones; events/meetings; teams; surveys/polls; credentials; research; unified feed/search; planning/calendar; moderation; SEO/publication; organizations/institutions/repositories; localization; reports/exports; analytics/permissions/audit/integrations/operations.

## Existing live-backed admin capabilities in this implementation
The current API-backed UI exposes:
- Dashboard metrics from `GET /api/admin/dashboard`.
- CRUD for identity, projects, certificates, articles, skills, education, technologies, and achievements.
- Daily journal publishing and editing through the authenticated diary API, with atomic before/after revision history.
- Media upload/list/download/delete through existing media endpoints.
- Follower status management and comment moderation.
- Contact inbox on the independent `/messages/` route.
- Analytics from `GET /api/admin/analytics`.
- User creation/status management, live role/permission matrix, owner-only editor/analyst role assignment, and a privacy-filtered audit feed.

## Security and authorization
- All admin operations remain server-authorized through the existing session and permission checks.
- The owner role cannot be created or assigned through the role-management route.
- Only the owner role may change an existing non-owner account between `editor` and `analyst`.
- The owner cannot change their own role; the last-owner protection remains unchanged.
- Audit output deliberately omits `before_json`, `after_json`, token values, password hashes, and private message bodies.
- No database schema or migration changes are included. Existing article creation now follows the roadmap's publish-by-default rule unless an explicit status is selected.

## Explicitly not represented as implemented
The roadmap's academic workspace (terms, subjects, lectures, notes, assignments, exams), college contributions, tasks/milestones, events/meetings, teams, surveys/polls, unified calendar, exports, localization completeness, organization/institution/repository relationship management, and advanced search are not yet exposed as complete API-backed management modules in the current admin backend. They must not be presented as operational CRUD until their domain contracts, API services, and persistence are implemented.

## Release requirements
1. Run admin/static build and existing admin/API tests.
2. Run repository CI on the exact branch commit.
3. Inspect the diff for accidental public-site, database, and infrastructure changes.
4. Perform authenticated browser acceptance at 375px and 1440px, Arabic RTL and English LTR where supported.
5. Verify owner/editor/analyst permissions, role-change denial cases, audit output privacy, media, inbox, and content CRUD.
6. Publish only through the documented Cloudflare Worker static-assets deployment path after release acceptance.

## Branch and pull-request reconciliation — 2026-12-19

- Current GitHub branch inventory: 185 refs across two API pages (100 on page 1 and 85 on page 2, including `main` and this working branch).
- Current open pull-request inventory: 35. This is a live inventory count, not a claim that every historical branch/PR has been semantically accepted.
- The existing independent admin static-host foundation and previous admin usability styling are present in the current `main` baseline; this branch builds on that mainline rather than reintroducing a Pages/Vercel/Render admin host.
- The legacy contact-inbox branches are substantially behind and diverged from current `main`; their current implementation is already represented by the active inbox/API. They were not bulk-merged.
- The historical `feature/mghal-audit-implementation-2026-12-17` branch changes public identity/story/photo/skills surfaces and related evidence; it does not provide a newer admin API implementation to merge into this control-center slice.
- PR #173 contains a useful authenticated diary-edit lifecycle; its admin/API portion was selectively integrated here, with audit logging added. PRs #171 and #172 contain article publication-default/validation changes relevant to the CMS; the relevant API behavior was selectively integrated here. Their public-page/timeline work was not bundled into this admin PR.
- PRs #169 and #170 are supporting execution-ledger and domain-architecture documents; they inform the required scope but are not silently merged as part of a UI/API change.
- No historical branch was deleted, reset, rewritten, or merged wholesale. A complete machine-readable semantic disposition of every branch and every open PR remains a separate Phase 0 governance deliverable; this PR only resolves the admin-overlapping slice needed for the current implementation.


## Administration experience enhancement — 2026-12-19 (PR #180)

- Adds browser back/forward navigation between admin views and restores the current view from the URL hash.
- Adds a locally persisted light/dark workspace toggle using the existing M.GH.AL navy/gold design direction.
- Improves media selection with local image/PDF preview, Arabic and English alternative-text fields, file-size/type checks, and explicit upload feedback.
- Media API capability remains unchanged: JPEG, PNG, WebP, SVG, and PDF up to 1.5 MB. Video upload is not implemented because the current API rejects video MIME types and the public media delivery contract is image/PDF-only.
- Adds an SEO/indexing workspace linking to Search Console, sitemap.xml, robots.txt, and the public website. Search Console metrics are explicitly marked unavailable until a verified integration exists; sitemap presence is not represented as proof of Google indexing.
- No API handlers, database schema, migrations, public-site routes, secrets, RBAC rules, or hosting resources are changed.
- Responsive static acceptance and admin source tests are extended for the new view and navigation behavior. Final CI and authenticated browser acceptance are release gates.


## Search Console and visitor-metric clarification — 2026-12-19

- Created an OpenSEO project for the portfolio domain: https://app.openseo.so/p/3ffccc12-a117-4703-931b-e27979c418c7
- OpenSEO reports Google Search Console as disconnected and returns no connected Google accounts. The admin SEO view links to the project's Google connection page and to Search Console directly.
- Connecting Google in OpenSEO does not by itself expose that data to this static admin app. A secure backend integration is still required before GSC metrics can be rendered inside the admin; no credentials or tokens are placed in browser code.
- Admin analytics groups distinct session hashes by day and event type. The displayed visitor count is therefore distinct sessions for that event group, not a deduplicated site-wide unique-visitor total. The UI label is clarified accordingly.
- Dashboard totals remain event counts where that is the metric supplied by the existing API. No site-wide unique-visitor figure is invented.
