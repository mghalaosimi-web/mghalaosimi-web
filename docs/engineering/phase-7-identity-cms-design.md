# Phase 7 — Dynamic identity and CV management design

**Status:** DESIGN ONLY — blocked from schema implementation until migration governance is approved.

## Existing baseline to preserve

- Keep the existing localized `identity_profiles` rows as the current profile records.
- Do not replace or rewrite their stale education/profile content automatically.
- The public application currently uses `lib/identity.ts` as the approved fallback source.
- No `/profile` route is required; `/about` remains the public profile route.
- The current generic admin CRUD does not expose normalized aliases, public profile links, CV sections, or CV revisions.
- Reuse an existing audit mechanism only after its schema and authorization behavior are verified; do not assume one exists.

## Proposed additive records

These are logical entities, not executable SQL. Exact names, types, keys, and foreign-key targets must be reconciled against the live schema before migration design.

### 1. Identity aliases

Fields:
- Stable ID.
- Canonical identity/profile reference.
- Alias text and locale.
- Alias category: full name, common name, short name, transliteration, or brand.
- Normalized comparison key for duplicate detection.
- Public visibility and search-index eligibility.
- Display priority and active flag.
- Source/provenance note and timestamps.

Rules:
- One Person entity; aliases are alternate names, not separate people.
- Only owner-approved public variants are allowed.
- Normalize whitespace and Unicode consistently before duplicate checks.
- Do not expose private/legal identifiers unless explicitly approved.
- Public aliases should appear in Person `alternateName`, not in a duplicate Person graph node.

### 2. Public identity links

Fields:
- Stable ID and canonical identity reference.
- Platform key, label, canonical URL.
- Optional locale.
- Public visibility, verification state, sort order, active flag.
- Created/updated timestamps.

Rules:
- Enforce unique active platform/URL combinations.
- Validate protocol and allowed host per platform.
- Disallow credentials, tracking redirects, javascript/data URLs, and arbitrary embed HTML.
- The current six public links remain the fallback until records are approved and published.

### 3. CV versions

Fields:
- Stable ID, locale, semantic version or monotonic revision.
- State: draft, published, superseded, archived.
- Source snapshot hash.
- Published timestamp and author/admin reference.
- Optional change summary.

Rules:
- Published versions are immutable snapshots.
- Publishing a new version supersedes the prior active version for that locale.
- Arabic and English versions must be published as a compatible pair or explicitly marked as intentionally different.
- Rollback means selecting a prior published snapshot, not mutating historical content.

### 4. CV sections

Fields:
- Stable ID and CV version reference.
- Stable section key, localized title, structured content.
- Sort order, visibility, and optional evidence references.
- Created/updated timestamps.

Rules:
- Use structured content schemas, not arbitrary HTML.
- Escape text and allow only a reviewed subset of links/formatting.
- Keep education, projects, credentials, skills, and experience as references to their authoritative domains where possible; do not copy stale records into CV text.
- No invented employment, dates, project readiness, or credential counts.

## Admin and public API contract

- Admin writes require authenticated owner/admin authorization and server-side validation.
- Every create/update/publish/archive action must produce an auditable before/after record.
- Save defaults to public/indexable only for fields explicitly classified as public; sensitive fields default private.
- A public record is visible only after the save transaction and audit record both succeed.
- Public endpoints return only active, public, published records.
- Public responses include locale, revision, updated timestamp, and canonical URLs.
- Admin endpoints must not expose secrets or internal database connection data.
- Cache invalidation must occur after commit; never invalidate or publish before the database transaction succeeds.

## Migration and rollout gates

1. Reconcile all 13 production ledger IDs and checksums with exact SQL artifacts.
2. Select one canonical migration directory and a single runner/manifest/checksum policy.
3. Verify whether a reusable audit table and publication mechanism already exist.
4. Confirm exact current `identity_profiles` and admin CRUD schemas.
5. Draft additive-only SQL and run it on a disposable Neon branch.
6. Verify duplicate prevention, constraints, rollback behavior, API authorization, and public output on that branch.
7. Review the schema diff and obtain explicit authorization before any Production migration.
8. Keep the current `lib/identity.ts` source active as a fallback until dynamic reads are verified.
9. Only then switch public reads to the database and expose the admin editing controls.

## Current blocker

The repository records two overlapping historical SQL directories and does not yet identify one authoritative migration runner/checksum sequence. Production has 13 ledger entries. No migration should be created, replayed, or applied until the reconciliation and runner decision is complete.

## Non-goals

- No production database write or schema change.
- No Prisma schema push.
- No Cloudflare D1.
- No new public `/profile` route.
- No Vercel deployment.
