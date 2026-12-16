# Photos management architecture proposal

Status: design proposal only. No admin CRUD, database table, API mutation, or migration is introduced by this document.

## Current verified implementation

- The public gallery inventory is currently declared in `app/photos/page.tsx`.
- Gallery rendering, two categories, local reactions, and story launching live in `app/photos/PhotosGalleryClient.tsx`.
- Story presentation is shared through `app/components/StoryViewer.tsx`.
- Existing regression coverage is in `scripts/test-photo-gallery.mjs`.
- Public assets are served from `public/profile-gallery`; the gallery currently separates personal photographs from identity artwork.
- Current gallery records do not yet carry a complete provenance, rights, moderation, or lifecycle record. A static public array is not a safe administrative data model.

## Proposed domain model

### PhotoAsset
- `id`: stable opaque identifier.
- `storageKeyOriginal`: immutable original object key; never overwrite originals.
- `storageKeyDisplay`: generated optimized rendition key.
- `mimeType`, `width`, `height`, `byteSize`, `checksumSha256`.
- `createdAt`, `updatedAt`, `archivedAt` (nullable).
- `createdBy`, `updatedBy` (actor IDs).

### PhotoMetadata
- `assetId`, `titleAr`, `titleEn`, `altAr`, `altEn`, `captionAr`, `captionEn`.
- `category`: official-portrait, personal-professional, academic-scientific, activities-participation, projects-events, identity-design.
- `capturedAt` (nullable), `publishedAt` (nullable).
- `photographer`, `sourceDescription`, `sourceUrl` (nullable).
- `rightsHolder`, `licenseCode`, `permissionReference`, `attributionText`.
- `visibility`: public or private. Do not publish without rights/permission review.

### Publication workflow
Use an explicit state machine: `draft -> in_review -> approved -> published`; allow `rejected` back to draft and `archived` from published. Every transition records actor, timestamp, previous state, next state, and a reason. Publishing requires valid localized alt text, category, source/provenance, and rights disposition. A draft or archived item must never appear in public queries, sitemap, or JSON-LD.

### Roles and authorization
- Viewer: read published public records only.
- Editor: create/update drafts and submit for review.
- Reviewer: approve/reject; cannot self-approve their own submission.
- Publisher: publish approved records and archive/unarchive.
- Administrator: manage roles and configuration, not silently rewrite audit history.

Enforce authorization on the server for every operation; hiding controls in the client is not authorization. Require CSRF protection for cookie-authenticated mutations, rate limiting, input validation, and audit events.

### Archive, restore, and version history
Archive is a reversible state transition, not a destructive delete. Preserve original object and metadata versions. Store append-only revision records for changed metadata and lifecycle events. Restore creates a new active revision and requires a permission check; it must not erase the archive history.

## Safe implementation sequence

1. Confirm the existing database, storage provider, authentication model, retention requirements, and backup/restore strategy.
2. Decide whether records belong in the existing PostgreSQL service or a supported content store. Do not introduce another database or Cloudflare D1.
3. Write a migration plan with forward and rollback behavior, constraints, indexes, and a data backfill from the current nine curated entries.
4. Add server-side read-only public projection first; compare output against the static gallery.
5. Add authenticated draft editing and audit logging in a non-production environment.
6. Add reviewer/publisher workflow and permission tests.
7. Run backup/restore rehearsal, security review, accessibility review, and migration verification before enabling writes.
8. Switch public rendering only after parity checks; preserve stable image URLs or explicit redirects.

## Acceptance gates

- Public API/query returns published records only.
- No public exposure of private source notes, permission references, or draft metadata.
- Every image has meaningful localized alt text; decorative artwork can use empty alt only when truly decorative.
- Original assets are immutable and recoverable.
- Workflow transitions and role boundaries have automated tests.
- Archive/restore is reversible and auditable.
- No migration runs against production without an approved backup, reviewed SQL, and rollback plan.

## Explicitly out of scope in this branch

No schema migration, database write, admin page, upload endpoint, role assignment, or production publishing is included. This prevents shipping an incomplete moderation system or making irreversible changes before the storage/auth model is verified.
