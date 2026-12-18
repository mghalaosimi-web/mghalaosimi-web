# M.GH.AL Central Administration Control Center — 2026-12-19

## Authority
This is an implementation note subordinate to `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md`. It does not replace the master roadmap or authorize database migrations, production data edits, secret changes, or unrelated branch merges.

## Scope mapped from the master roadmap
The master roadmap section 3.2 defines the owner management center across 20 capabilities: dashboard; identity/CV; journals and publishing; media; academic records; college contributions; projects/tasks/milestones; events/meetings; teams; surveys/polls; credentials; research; unified feed/search; planning/calendar; moderation; SEO/publication; organizations/institutions/repositories; localization; reports/exports; analytics/permissions/audit/integrations/operations.

## Existing live-backed admin capabilities in this implementation
The current API-backed UI exposes:
- Dashboard metrics from `GET /api/admin/dashboard`.
- CRUD for identity, projects, certificates, articles, skills, education, technologies, and achievements.
- Daily journal publishing and editing through the authenticated diary API.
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
