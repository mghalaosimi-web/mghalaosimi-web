# M.GH.AL — Content Lifecycle and Data Governance Architecture

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Document ID:** MGHAL-DATA-GOV-ARCH-001  
**Snapshot:** 2026-12-18  
**Status:** Target governance model aligned to current evidence; detailed field-level approval remains open.

## 1. Core rule: one canonical record per real-world entity

The platform must not maintain separate competing copies of the same project, credential, organization, institution or person across page components, static JSON, APIs and database tables.

Each domain must have:
- one canonical internal identifier;
- one canonical public slug where appropriate;
- localized fields;
- explicit ownership/affiliation relationships;
- source/evidence references;
- publication state;
- visibility classification;
- audit history for privileged changes.

A public page, static export, API response and CV must be projections of the same approved record, not independent authoring locations.

## 2. Domain ownership and relationships

### Identity
Canonical identity belongs to the owner profile. Arabic/English names, approved professional role, biography, education and public links must be traceable to owner-approved sources. The approved portrait is a protected asset and cannot be replaced by a generated face or generic placeholder.

### Projects
Projects need separate fields for:
- development status;
- publication status;
- portfolio visibility;
- division/category;
- ownership type;
- owner/contributors;
- organization/institution affiliation;
- repository and live URLs;
- license/IP and third-party source attribution;
- media and evidence.

The following are not interchangeable:
- personal ownership;
- shared ownership;
- organization-owned work;
- educational/institutional work;
- upstream-based work;
- contribution without ownership.

A project being published does not mean it must appear in the public portfolio. A project in development can be public only if its status is represented truthfully.

### Organizations and institutions
An organization is not an institution. A repository linked to an organization does not automatically prove ownership of every project in that repository. An institutional relationship does not automatically mean employment or official endorsement.

Record relationship type, role, dates, source evidence and visibility separately.

### Credentials and education
A credential record must distinguish:
- issuer;
- credential identifier;
- stable source key;
- public slug;
- issue/expiration dates;
- verification URL;
- attached document/badge;
- skills evidenced;
- manual owner entry versus external synchronization.

Education records are separate from individual courses and workshop certificates.

### Skills and learning
Curated skills, Credly badge skills and learning progress are separate concepts:
- curated skill: an owner-approved competency entry;
- Credly wallet item: external badge/profile skill evidence;
- learning progress: a course currently being studied;
- credential: an issuer-backed completed credential.

Do not convert a Credly skill string into a proficiency claim without review. Do not publish a course as completed while progress remains in progress.

### Research and publications
Research lifecycle must distinguish:
- idea/planned;
- question and protocol defined;
- in progress;
- analysis complete;
- manuscript drafted;
- submitted;
- under review;
- accepted;
- published;
- withdrawn/retracted.

A DOI, acceptance letter or publication URL is required before claiming a paper is published. Sources, extraction notes, methods, limitations and references must be retained.

## 3. Content lifecycle

Target lifecycle:

```text
Draft
  |
  v
Evidence / Source Review
  |
  v
Editorial Review
  |
  v
Approved
  |
  v
Published
  |
  +----> Updated (new revision)
  |
  +----> Archived
```

Every content type may require a tailored workflow, but the shared rules are:
- drafts are private;
- evidence review is explicit;
- publication requires permission;
- published content has a revision/audit reference;
- unpublishing preserves history;
- archive does not silently delete records;
- public endpoints expose only approved, published, visible fields.

The current CMS does not yet implement this lifecycle for every new catalog domain. This is a target contract, not a claim of current completeness.

## 4. Source-of-truth map — current baseline

| Domain | Current source observed | Target canonical source |
|---|---|---|
| Identity | Database identity profile plus page copy and metadata | Identity records with evidence and approved localized profile |
| Projects | `data/projects.ts` plus existing DB project rows | Canonical projects table with repositories, ownership and visibility |
| Organizations | `data/organizations.ts` | Organizations and repository relationship records |
| Institutions | Inline `app/institutions/page.tsx` copy | Institutions and people/repository relationships |
| Credentials | `lib/credentials-data.ts` plus 33 DB rows | Credential table with stable `source_key` and verification evidence |
| Skills | Page data plus 21 Production/39 Staging rows | Curated skills linked to projects, credentials and learning |
| Credly | Public profile/credential data and 84 Staging wallet entries | Separate external wallet records with provenance |
| CV | Static `public/resume.html` and scripts | Resume sections generated from approved profile/education/experience records |
| Research | Research page and repository documents | Research projects, sources, references, findings and publication states |
| Labs | Labs page and artifacts | Lab records with visibility, reproducibility and test evidence |
| Media | PostgreSQL `media.blob_data` | Media metadata + approved storage adapter + access policy |
| Diaries | `daily_posts` and dedicated API | Editorial workflow, consent and publication/audit states |

## 5. Evidence and provenance model

Every public claim that can materially affect professional/academic identity should carry provenance:
- source type;
- source URL or internal evidence reference;
- issuer/author;
- date captured;
- verification state;
- reviewer/approval;
- last checked timestamp;
- source snapshot or file reference when legally permitted.

Suggested verification states:
- `unverified`
- `source_attached`
- `verified`
- `expired`
- `disputed`
- `withdrawn`

External URL presence alone is not proof of verification. Preserve issuer links and owner-supplied documents without claiming automated validation unless the provider integration actually performed it.

## 6. Localization model

Localized content must use explicit language fields or a normalized translation relation, chosen consistently per domain.

Required behavior:
- Arabic content uses RTL.
- English content uses LTR.
- Language switch preserves the same canonical entity.
- Missing translation is explicit and never silently presented as a translation.
- Canonical and hreflang metadata point to the corresponding language version.
- Shared identifiers remain stable across languages.
- Dates, names and titles preserve source meaning.

## 7. Visibility and privacy classification

Every field and asset must be classified before exposure:

| Class | Example | Default |
|---|---|---|
| Public | Approved biography, published project summary | Public after approval |
| Public with evidence | Credential title, issuer and verification URL | Public after source review |
| Private owner data | Personal contact details, private notes | Private |
| Administrative | Audit events, moderation notes, user roles | Admin-only |
| Secret | Password hashes, session tokens, OAuth tokens, DB URLs | Never public; never logged |
| Restricted artifact | Private research files, internal lab output | Explicit access policy |

Public DTOs must be allow-lists, not raw database row serialization.

## 8. Data synchronization contract

For each external provider, define:
- source of truth;
- synchronization direction;
- allowed fields;
- stable provider identifiers;
- rate limits and retries;
- idempotency;
- conflict resolution;
- deletion/disconnect behavior;
- last-sync timestamp;
- manual correction path;
- audit trail.

GitHub repository metadata, ORCID identity, Credly credentials and Search Console data are not automatically synchronized merely because a public profile link exists.

## 9. Data quality invariants

- Every project has a stable slug and ownership classification before publication.
- Every organization repository points to a valid organization.
- Every institution relationship has a relationship type and evidence.
- Every credential has an issuer and stable source key; verification URL is required where issued by a verifiable provider.
- Every skill claim has an evidence or owner-review status.
- Every public media asset has alt text, ownership/rights metadata and a public relationship.
- Every published bilingual entity has language completeness status.
- Every privileged content mutation has an audit record.
- No public response includes secret or private administrative fields.

## 10. Current reconciliation facts

- Staging `source_key` maps all 33 code credential IDs exactly; Production has no `source_key` column.
- Projects have a one-item mismatch between the 19 code catalogue slugs and the 19 Staging-visible slugs: `fixtrack` is code-only and `abdulmalik-erp` is Staging-only visible.
- Organization code slugs match the two Staging organization slugs.
- Production has 21 skills and Staging has 39; Staging also has 84 separate Credly wallet entries.
- Staging has 12 resume sections and seven profile links; Production has no corresponding tables.
- Follower counts differ by two between Production and Staging; investigate from a known snapshot and audit history.

See [Data Catalog Reconciliation](../database/DATA_CATALOG_RECONCILIATION_2026-12-18.md).

**No data was changed as part of this governance document.**