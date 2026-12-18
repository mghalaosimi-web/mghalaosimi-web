# M.GH.AL — MASTER ENGINEERING ROADMAP
## Unified Digital Identity, Professional Platform & Technology Ecosystem
### المرجع الهندسي والاستراتيجي الوحيد للمشروع

> **DOCUMENT ID:** MGHAL-MASTER-ROADMAP-001  
> **VERSION:** 1.0.0  
> **STATUS:** CANONICAL PROJECT GOVERNANCE DOCUMENT — OWNER REVIEW REQUIRED  
> **ISSUED:** 2026-12-18  
> **PROJECT OWNER:** Mohammed Ghaleb Alaosimi — محمد غالب العصيمي  
> **PROGRAM:** M.GH.AL Engineering Excellence & Digital Identity Program  
> **REPOSITORY:** https://github.com/mghalaosimi-web/mghalaosimi-web  
> **DEFAULT BRANCH AT BASELINE:** `main`  
> **OFFICIAL WEBSITE:** https://mghalaosimi-web.vercel.app  
> **DOCUMENT PATH:** `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md`

---

# DOCUMENT AUTHORITY — READ FIRST

This document is intended to become the **single governing source of truth** for the M.GH.AL platform's product scope, architecture direction, engineering standards, execution phases, priorities, acceptance rules, and change governance.

Once formally accepted by the owner and integrated into the agreed project baseline:

1. Every implementation task must map to a requirement, phase, track, or approved change in this document.
2. No older roadmap, copied third-party plan, branch description, pull-request body, chat message, or historical report may independently authorize implementation.
3. Existing audit reports, database ledgers, test results, architecture records, PRs, and commit history remain evidence and historical records. They do not become competing roadmaps.
4. If evidence conflicts with this roadmap, stop the affected work, record the conflict, inspect the live source, and update this document through formal change control.
5. This document does not claim that planned capabilities already exist. The baseline matrix explicitly distinguishes implemented, partially implemented, unverified, and missing work.
6. No approval of this document automatically authorizes a merge, production deployment, database migration, secret change, infrastructure deletion, or destructive action.

**Canonicality rule:** after approval, update this file rather than creating another parallel master plan. Other documents may contain detailed specifications, audit evidence, API contracts, runbooks, or test reports, but must link back to this document and must not redefine the overall roadmap.

---

# 1. PROJECT IDENTITY & OFFICIAL REFERENCES

## 1.1 Project name

**M.GH.AL — Unified Digital Identity & Technology Ecosystem Platform**

Arabic description:

**منصة محمد غالب العصيمي للهوية الرقمية المهنية والأكاديمية والبحثية والتقنية، والبوابة المركزية لمنظومة M.GH.AL.**

The platform is not a conventional static portfolio. It is the public identity layer and controlled information system for an ecosystem of professional identity, academic records, projects, organizations, institutions, research, credentials, technical artifacts, and verified external references.

## 1.2 Program name

**M.GH.AL Engineering Excellence & Digital Identity Program (MGHAL-EEDIP)**

Program purpose: govern the engineering, data, security, quality, content integrity, integration, operations, and long-term evolution of the M.GH.AL platform.

## 1.3 Owner identity

- Arabic name: محمد غالب العصيمي
- Full Arabic name used in formal records: محمد غالب ناصر العصيمي, where the source record supports the expanded form.
- English name: Mohammed Ghaleb Alaosimi
- Public brand: M.GH.AL
- Public role: Full-Stack Developer | Software Engineer | IT Student
- Academic field: Information Technology.

Do not invent degrees, job titles, professional licenses, academic appointments, employment, awards, or specialist status. Cybersecurity may be listed as an interest or documented learning area where supported; it must not be represented as the user's professional title without evidence.

## 1.4 Official links

| Resource | Canonical URL |
|---|---|
| Official website | https://mghalaosimi-web.vercel.app |
| GitHub account / ecosystem | https://github.com/mghalaosimi-web |
| Main platform repository | https://github.com/mghalaosimi-web/mghalaosimi-web |
| M.GH.AL Business Systems | https://github.com/M-GH-AL-Business-Systems |
| M.GH.AL Education & Technology | https://github.com/Alosimi-Education-Technology |
| LinkedIn | https://www.linkedin.com/in/mohammed-alaosimi-038155443/ |
| ORCID | https://orcid.org/0009-0000-6007-3170 |
| Credly | https://www.credly.com/users/mohammed-ghaleb-al-aosimi |
| Instagram | https://www.instagram.com/q_v94/ |
| TikTok | https://www.tiktok.com/@m.gh.al.2006 |
| Al-Manar College | https://mus.edu.ye/ |
| Al-Manar College ROR | https://ror.org/00fnphk74 |

Only links that belong to the owner or are explicitly authorized for public display may be added. Do not publish private email addresses, phone numbers, access tokens, account IDs, or internal service credentials in this document or public pages.

## 1.5 Brand and product principles

- One coherent M.GH.AL identity across the website, repositories, organization branches, and approved public profiles.
- Academic, professional, technical, and evidence-led presentation.
- Arabic and English support, including correct RTL/LTR behavior.
- Preserve the approved visual identity and authentic user-provided portrait.
- Do not substitute an AI-generated face, avatar, or placeholder for the real portrait.
- Dark palette: `#0B1220` with `#D4AF37`.
- Light palette: white with navy/blue `#0F2958` / `#1E3A8A`, plus the approved orange accent `#E5850A`.
- Avoid green as a brand accent and avoid gamer/RGB styling.
- Use evidence, not marketing exaggeration.

---

# 2. EXECUTIVE VISION

## 2.1 Product definition

M.GH.AL is a **single-owner, bilingual, data-driven Personal Digital Identity and Technology Ecosystem Platform**.

It has four connected responsibilities:

1. **Identity platform:** the trusted public reference for the owner's biography, education, professional profile, credentials, skills, research, and contact information.
2. **Portfolio and project registry:** a structured catalogue of software projects, live products, repositories, documentation, technologies, ownership, collaborators, versions, and evidence.
3. **Ecosystem directory:** a clear representation of organizations, institutions, initiatives, products, repositories, and their relationships without conflating ownership or affiliation.
4. **Private management system:** a protected administrative environment for maintaining supported content, media, records, publication, and platform operations.

## 2.2 Strategic outcome

Build a reliable platform that can grow for years without repeated page-by-page programming or uncontrolled content duplication.

The platform must be:

- Accurate and evidence-led.
- Secure by design.
- Bilingual and accessible.
- Maintainable and testable.
- Data-driven where structured persistence is appropriate.
- Search-engine discoverable.
- Recoverable after failure.
- Operationally observable.
- Incrementally extensible.
- Honest about implementation and verification status.

## 2.3 Product principle

**Structured content is the source; reusable presentation is the renderer.**

Examples of the intended end state:

- Add a project in the authorized management interface and publish its detail page using a reusable template.
- Update a credential without manually editing multiple page files.
- Link a project to its actual repository, organization, institution, contributors, license, and evidence.
- Maintain Arabic and English versions without silent content mismatch.
- Generate multiple CV formats from approved profile records.
- Upload and reuse media with metadata and access rules.
- Preview drafts and publish only after validation.
- Preserve revision history and administrative audit evidence.
- Synchronize selected public metadata from external services under explicit field-level rules.

This principle does not mean every existing static asset or page must be converted immediately. Migration must be justified, incremental, and regression-safe.

---

# 3. PRODUCT BOUNDARIES & SCOPE

## 3.1 Public platform scope

The public experience includes, as applicable to the verified route structure:

- Home and official identity.
- About and biography.
- Skills and competencies.
- Projects catalogue and project details.
- Organizations directory and organization profiles.
- Institutions directory and institutional profiles.
- Credentials / certificates archive and individual credential pages.
- Labs and technical work.
- Research and publications.
- Photos and approved media gallery.
- Contact.
- Diaries / daily posts where approved.
- Public professional links.
- Downloadable CV and approved documents.
- Public search, metadata, sitemap, and structured data.
- Language switching and localized content.

## 3.2 Private management scope

The private management system is expected to cover the following domains, subject to actual code and database verification:

1. Overview and operational status.
2. Owner identity and aliases.
3. Profile and CV records.
4. Projects and project versions.
5. Organizations and institutional entities.
6. Repositories and external references.
7. Credentials and evidence.
8. Education and academic records.
9. Skills and skill evidence.
10. Experience and activities.
11. Research projects and publications.
12. Labs and technical artifacts.
13. Photos, media, and documents.
14. Articles, diaries, and editorial content.
15. Localization and translation completeness.
16. SEO and public metadata.
17. Contact inbox and moderation.
18. Followers, consent, and engagement records.
19. Analytics and reporting.
20. Administrative users, roles, and permissions.
21. Revision history and audit logs.
22. Integrations and synchronization jobs.
23. Platform settings and operational controls.

A domain is not considered fully managed merely because a navigation tab or a static form exists. It must have validated persistence, authorization, correct public/private behavior, error handling, and tests.

## 3.3 Explicitly out of scope unless separately approved

- Public self-service account registration.
- Multi-tenant SaaS administration.
- Public subscriptions, payments, or memberships.
- General social network functionality.
- Unnecessary microservices.
- Replacing the current hosting/database stack without evidence.
- Recreating Cloudflare D1.
- Reintroducing legacy Worker/D1 production architecture.
- Rebuilding the website from scratch.
- Exposing private institutional, beneficiary, or internal project data.
- Claiming formal standards certification without independent assessment.

---

# 4. BASELINE — WHAT EXISTS TODAY AND WHAT DOES NOT

## 4.1 Baseline method and confidence

This baseline is based on the repository's default branch metadata, current `package.json`, the public repository README, recent merged PR records, open PR search, the current PostgreSQL migration ledger documentation dated 2026-12-17, and existing engineering/audit documents.

**Baseline date:** 2026-12-18.

The GitHub repository is public and accessible. The default branch returned by GitHub is `main`. The repository metadata reports write/admin access for the connected GitHub identity.

The branch search returned 172 branch records across its first two pages at the time of inspection. The open-PR search returned 24 open PRs. This is a repository inventory, not proof that every branch has unique valuable work or that every PR is safe to merge.

Older documents contain historical architecture snapshots. In particular, old D1/Cloudflare Worker/Render instructions must not be treated as current implementation guidance.

## 4.2 Verified existing foundations

| Area | Evidence-backed current state | Classification |
|---|---|---|
| Repository | `mghalaosimi-web/mghalaosimi-web`, default branch `main` | EXISTS |
| Public framework | Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3 | EXISTS |
| Runtime | Vercel / Node.js application path is represented in current source and docs | EXISTS; release checks remain |
| Database driver | `pg` 8.23.1 | EXISTS |
| Database provider | Neon PostgreSQL 17; database `mghal_portfolio` | EXISTS |
| Production schema | 31 public base tables reported on 2026-12-17 | EXISTS; schema inventory must be maintained |
| Migration ledger | `public._mghal_migrations`, 13 rows through `0013_credentials_catalog_sync` | EXISTS |
| Credentials | 33 records reported after migration 0013 | EXISTS |
| General skills | 21 portfolio skill rows; distinct from the separate 84-item Credly Skills Wallet source | EXISTS |
| Public language support | Arabic and English routes/content | EXISTS; completeness needs ongoing validation |
| Public identity | Homepage is the canonical public identity surface; old profile routes are legacy redirects | EXISTS |
| Projects | Project catalogue and detail-page generation/test infrastructure exist | EXISTS; catalog governance and dynamic persistence need full audit |
| Organizations | Organizations directory/profile work exists | EXISTS |
| Institutions | Separate institutions directory/profile work exists; Al-Manar and EduNivora have distinct identity boundaries | EXISTS |
| Credentials | Archive/detail-page and issuer/source metadata work exists | EXISTS |
| Skills | Skills explorer and test script exist | EXISTS |
| Labs | Labs page/explorer and test script exist | EXISTS |
| Research | Research portfolio route/test infrastructure exists | EXISTS |
| Photos | Photos gallery and image optimization tests exist | EXISTS |
| Diaries | Daily posts / diaries feature and API tests exist; migration records 0010–0011 | EXISTS; editorial workflow completeness to verify |
| Project stories | Project stories/follows migration 0012 is recorded | EXISTS; end-to-end workflow to verify |
| Contact | Contact inbox and permissions migrations 0008–0009 are recorded | EXISTS |
| Admin UI | A private/noindex administration interface and admin-panel test exist in repository history/source | PARTIAL; full current operational acceptance required |
| Admin API | Admin routes for dashboard, analytics, followers, comments, media, users, and content operations are represented in source/tests | PARTIAL; live authenticated proof required |
| Authentication/RBAC | Authentication, sessions, roles/permissions and protected admin route tests are represented in backend source | PARTIAL; owner access and complete role matrix require verification |
| SEO | SEO, sitemap, structured-data, clean-URL and metadata tests are part of build script | EXISTS; Search Console recrawl/indexing is external |
| PWA | PWA audit and service-worker tests exist | EXISTS; real-device acceptance remains |
| Accessibility | Accessibility and navigation accessibility scripts exist | PARTIAL; full WCAG audit not established |
| Performance | Image optimization and build quality checks exist | PARTIAL; current Core Web Vitals baseline not established |
| CI/build | Build script invokes numerous content, API, SEO, security-header, accessibility and regression checks before `next build` | EXISTS; latest full green run on current HEAD must be re-established |
| External identity links | GitHub, LinkedIn, ORCID, Credly, Instagram, TikTok are listed in public identity records/README | EXISTS; each target must be revalidated periodically |

## 4.3 Recent merged work already represented in main

The recent PR search confirms these merged changes:

- PR #162 — verified live deployment links for WAYNAH and DEBWAN LIVE in the project catalogue.
- PR #160 — unified Institutions directory presentation for Al-Manar College and EduNivora as distinct entries.
- PR #159 — direct institution profile and EduNivora route correction.
- PR #158 — route-specific regression tests for EduNivora.
- PR #157 — separated EduNivora from the Organizations route while retaining a legacy redirect.
- PR #156 — Institutions navigation destination.
- PR #155 — dedicated Institutions section.
- PR #154 — Al-Manar College institutional section.

These PR records show the work was merged. They do not replace a fresh production smoke test of every affected route.

## 4.4 Existing automation and quality coverage

The current package scripts include, among others:

- profile content audit;
- credential audit and credentials center tests;
- organization and education tests;
- ecosystem link tests;
- accessibility and project navigation accessibility tests;
- SEO, sitemap, clean URL, structured data, and security-header tests;
- project detail-page tests;
- contact inbox tests;
- PWA audit;
- image optimization and photo gallery tests;
- skills and labs explorer tests;
- research portfolio tests;
- diaries and diaries API tests;
- engagement hydration tests;
- API runtime tests;
- responsive About/CV tests.

This is a substantial test foundation. It does **not** prove that every test currently passes on the latest `main` HEAD, that tests exercise a real browser, or that production behavior is correct. The baseline phase must run the current pipeline and classify failures.

## 4.5 Known gaps, unresolved work, and risks

| Area | Known gap / unresolved point | Required action | Priority |
|---|---|---|---|
| Branch governance | 172 branch records returned; no complete branch-by-branch reachability and unique-diff classification recorded in this baseline | Inventory, compare against `main`, preserve unique work, classify stale/superseded branches | P0 |
| Pull requests | 24 open PRs returned; multiple are old, chained, or overlapping | Review each PR's base/head, dependencies, diff, checks, and unique contribution; never batch-merge | P0 |
| Canonical plan | Multiple historical roadmaps and snapshots exist | Make this document the single approved roadmap; mark older plans as historical/superseded after approval | P0 |
| Main release evidence | Current exact production commit and latest full release evidence were not conclusively established in this inspection | Capture main HEAD, Vercel production deployment, workflow runs, and live smoke results | P0 |
| Migration governance | SQL sources are split across `mghal-backend/migrations/` and `mghal-backend/postgres/`; migration 0006 has duplicate naming; one canonical runner/source sequence is not established | Design a non-destructive canonical registry and runner; preserve old files and checksums | P0 |
| Database recovery | Backup branches exist, but no completed restore drill is evidenced | Perform isolated restore rehearsal and document RPO/RTO | P0 |
| Database schema | 31 public base tables and 13 ledger rows reported on 2026-12-17; full entity/relationship dictionary is not consolidated | Generate and review a data dictionary from live schema and SQL | P1 |
| Admin owner | Source/test evidence exists for admin auth and role permissions; current authenticated owner login and recovery state need live verification | Verify owner existence safely, recovery process, login/logout/session expiry and role checks | P0 |
| CMS completeness | CRUD-related APIs and admin UI exist, but not every public domain is proven to have full CRUD, revision, preview, archive, restore and publication lifecycle | Domain-by-domain CMS acceptance matrix | P1 |
| Content storage | Public content still has generated/static-source elements and a hybrid rendering model | Identify authoritative source per domain; migrate only where value is demonstrated | P1 |
| Media | Gallery and credential media exist; full secure upload, replacement, reference checking, object storage lifecycle and backup proof need validation | Verify storage backend, upload controls, metadata, permissions, backup and deletion safety | P1 |
| Credential integrity | 33 records are reported; source mapping and issuer-side verification for some records remain open in historical reports | Verify record-by-record source, issuer, ID, URL, image and status; never invent proof | P1 |
| Project registry | Project catalogue and live deployment links exist; ownership/contributor/license/evidence fields need completeness audit | Reconcile repositories and project records; distinguish owner, maintainer, partner and contributor | P1 |
| Organizations/institutions | Directory/profile routes exist; relationship model and attribution require ongoing integrity checks | Define entity relationships and acceptance tests for independent ownership/affiliation | P1 |
| CV generation | About/CV responsive functionality exists; multiple generated CV profiles and versioned exports are not proven complete | Design structured CV data and PDF/HTML export workflow | P2 |
| Research hub | Research page/test exists; full research lifecycle, source manager, deduplication, citation export and evidence trail are not proven | Build research operations specification and staged implementation | P1 |
| External integrations | External links exist; verified two-way/one-way synchronization framework is not established | Integration registry, scopes, sync jobs, conflict policy, provenance | P2 |
| Identity intelligence | No proven complete knowledge graph or evidence graph across identity/project/credential/research records | Add structured relationships and provenance first; AI only after data quality | P2 |
| Search | Site search tests exist; unified search across all public entities and admin search quality require evaluation | Search coverage, indexing policy, privacy filtering, Arabic/English relevance | P2 |
| Analytics | Analytics APIs/UI/tests exist; event definitions, retention, consent and reporting accuracy need review | Data dictionary, privacy policy, retention, event integrity | P1 |
| Accessibility | Scripted checks exist; no evidence of complete WCAG 2.2 AA audit | Manual keyboard, screen reader, contrast, reflow and mobile checks | P1 |
| Performance | No current measured Core Web Vitals baseline was confirmed | Lighthouse lab measurements and field data where available | P1 |
| Search indexing | Current SEO tests exist; Search Console resubmission/recrawl is an external outstanding activity in prior reports | Verify sitemap in GSC and inspect representative URLs | P2 |
| Render legacy services | Historical audits show legacy Render services remain provisioned; actual dependency, traffic, DNS and rollback use need fresh verification | Dependency map and retirement proposal; no deletion before approval | P1 |
| Security | Security headers and route tests exist; full threat model and independent ASVS-based verification not completed | Threat model, ASVS profile, abuse cases, evidence-based review | P1 |
| Operations | Backup branch existence does not equal successful restoration; monitoring/incident runbooks need consolidation | Operational readiness and recovery exercises | P1 |
| Documentation | Several older docs contain stale D1/Worker/Render states and conflicting historical claims | Mark historical docs clearly and link them to this single roadmap | P1 |

## 4.6 Open PRs that require explicit disposition

The current open-PR search returned the following records. Their open status is not approval to merge.

| PR | Subject | Initial disposition |
|---|---|---|
| #166 | Independent Cloudflare static admin host | Draft implementation; review build/CORS/security evidence; no merge or cutover until acceptance |
| #134 | Canonical certificate sitemap alias | Review current diff and SEO test; likely focused SEO follow-up |
| #87 | Credential archive, detail pages and stories | Review against current credentials route and merged catalog; avoid duplicate route behavior |
| #12 | Expanded credentials, projects and research; historical broad platform branch | High divergence risk; inspect unique code only; do not merge wholesale |
| #4 | Profile imagery and bilingual credential gallery | Compare with the newer exact portrait work and current credential pages |
| #115 | Exact official portrait uploaded Dec 10 | Check whether its source image and metadata changes are still missing from main; validate visual and SEO surfaces |
| #109 | Google-backed Follow CTA / OAuth account chooser | Complete real-browser OAuth, callback, consent, production configuration and security acceptance before integration |
| #111 | Vercel Web Analytics | Verify current dependency/source and actual provider configuration; avoid duplicate analytics |
| #85 | Community bar, follow cards and reactions | Validate consent, privacy, API persistence, hydration and current UI compatibility |
| #83 | Mobile navigation, theme and back behavior | Review navigation history, accessibility, keyboard behavior and approval state |
| #78 | Accessibility and credential asset fixes | Determine whether superseded or still contains unique changes |
| #72 | Older mobile navigation proposal | Compare with #83; do not merge both overlapping implementations |
| #70 | Figma/public-page design audit | Keep as design evidence/workstream; no production merge without scoped findings |
| #47 | Knowledge Hub plan | Treat as future-scope input, not a second master roadmap |
| #41 | Legacy static HTML to bilingual React routes | Historical migration work; inspect unique remaining value before closure |
| #31 | Historical Phase 1 reconstruction | Documentation evidence only; compare dates and supersession |
| #26 | Phase-one comparison and low-risk fixes | Inspect individual files; no batch merge |
| #22, #21 | Interior page brand/reference styling | Compare with current design system and later merged work |
| #16, #15, #14 | Google identity, social engagement, AI provider foundations | Review dependencies and current implementation; avoid duplicating merged backend features |
| #11, #10, #9, #8 | Older deployment/platform/UI chains | Historical/chained proposals; inspect only unique, still-valid changes |
| #5 | Earlier engineering portfolio and credential hub | Historical baseline; do not merge wholesale |

**PR reconciliation rule:** each PR must be labeled `MERGE_CANDIDATE`, `EXTRACT_UNIQUE_CHANGES`, `SUPERSEDED`, `HISTORICAL_REFERENCE`, `BLOCKED`, or `CLOSE_AFTER_OWNER_REVIEW`. No bulk merge, bulk close, branch deletion, or force push.

## 4.7 Important technical constraints discovered

- Current project stack is Next.js/React/TypeScript with PostgreSQL via `pg`; no Prisma schema is present in the current repository baseline and `prisma db push` is not an approved migration path.
- Production database is Neon PostgreSQL 17, project `mghal-portfolio-db`, database `mghal_portfolio`.
- The reported 2026-12-17 production checkpoint is 31 public base tables, 13 migration ledger rows, 33 certificates, and 21 general portfolio skills.
- The separate 84-item Credly Skills Wallet is not the same dataset as the site's general skills table.
- The PostgreSQL SQL sources overlap and need governance. Never replay `0001_initial.sql` against the populated production database.
- Migration 0013 was applied to production on 2026-12-17 after isolated validation and explicit approval; future production migrations still require separate approval.
- Cloudflare D1 was deleted and must not be recreated.
- Historical Cloudflare Worker/D1 instructions are obsolete for the current production architecture. The owner-approved static-only admin host is a separate presentation exception and must not recreate D1 or introduce KV/R2.
- Vercel remains the host for the public website and Node.js API; Neon remains the sole application database.
- Render services may remain as legacy/secondary resources; do not remove them until actual DNS, traffic, API, data, and rollback dependencies are proven absent.
- Secrets, connection strings, OAuth tokens, bootstrap tokens, and private provider values must never be copied into Git or chat.

---

# 5. TARGET PRODUCT ARCHITECTURE

## 5.1 Architectural style

Adopt an **incremental modular monolith**.

The public website and Node.js API remain a coherent Next.js deployment on Vercel, backed by the existing Neon PostgreSQL database. The administration presentation is a separate static-only Cloudflare Workers Static Assets deployment, approved by the owner on 2026-12-18, to provide an independent free administration address. The admin static host calls the existing Vercel API over HTTPS using an exact-origin CORS allow-list; it does not host API logic, connect to PostgreSQL, or create any Cloudflare data resource. This is a presentation/deployment boundary, not a microservice or a replacement of the Vercel + Neon application architecture. Internal application modules remain cohesive. Do not split backend/domain services into microservices unless measurable scaling, isolation, team ownership, or operational requirements justify it.

## 5.2 Logical layers

### A. Experience / Presentation Layer
- Public Arabic and English website.
- Private administration interface, served from a separate static-only Workers host and backed by the existing Vercel API.
- Shared component system.
- Responsive layouts.
- RTL/LTR direction handling.
- Accessible interaction primitives.
- Public search and detail templates.

### B. Application Layer
- Use-case services.
- Input validation.
- Authorization checks.
- Publication workflows.
- Integration orchestration.
- Search/query orchestration.
- Media processing requests.
- Cache invalidation.

### C. Domain Layer
- Identity.
- CV and profile.
- Projects.
- Organizations.
- Institutions.
- Repositories.
- Credentials.
- Education.
- Skills.
- Experience.
- Research.
- Publications.
- Labs.
- Media.
- Editorial content.
- Engagement and contact.
- Integrations.
- Audit and governance.

### D. Data Access Layer
- PostgreSQL queries through the established `pg` runtime.
- Centralized database connection/pool management.
- Prepared statements and parameterized queries.
- Transaction boundaries.
- Repository/query modules.
- Migration registry and runner.
- Read models for public routes.
- Cache invalidation strategy.

### E. Infrastructure Layer
- Vercel hosting/runtime for the public website and Node.js API.
- Cloudflare Workers Static Assets for the independent admin presentation only; no Worker API or data binding.
- Neon PostgreSQL remains the sole application database.
- Approved object storage (provider to be verified before selection).
- External identity and credential providers.
- Monitoring and logs.
- CI workflows.
- Backups and recovery.

## 5.3 Boundary rules

1. Page components must not own database migration logic.
2. Public endpoints must return only published and public-safe records.
3. Drafts, private notes, secrets, admin data, and personal contact data must never leak through public queries.
4. Authorization is enforced server-side for every administrative action.
5. Domain rules must not be duplicated across pages and API handlers.
6. Integrations must be isolated behind adapters/services.
7. External provider failures must not corrupt canonical identity data.
8. Cache invalidation must follow successful publication transactions.
9. Existing valid URLs must be preserved or redirected deliberately.
10. Static generation and dynamic rendering must be selected per route based on freshness, security, and performance.

## 5.4 Proposed domain modules

| Module | Responsibility |
|---|---|
| Identity | Canonical owner identity, aliases, biography, public links |
| Profiles & CV | Profile variants, CV sections, export versions |
| Projects | Product/project records, lifecycle, evidence and detail pages |
| Organizations | Organization entities, branches, roles and memberships |
| Institutions | Academic/professional institutions and institutional profiles |
| Repositories | GitHub repository references, default branch, metadata snapshots |
| Ownership & Contributions | Ownership, licensing, cofounders, maintainers and contributors |
| Credentials | Certificates, badges, issuers, identifiers and verification evidence |
| Education | Institution, degree/program, academic periods and courses |
| Skills | Skills taxonomy, levels only when evidenced, linked proof |
| Experience | Work, volunteering, activities and responsibilities |
| Research | Research projects, protocols, sources, extraction and synthesis |
| Publications | Manuscripts, authors, venues, identifiers and publication states |
| Labs | Experiments, demos, technical artifacts and reproducibility |
| Media | Assets, metadata, variants, rights and usage references |
| Localization | Translation records, completeness, locale routing |
| Publishing | Draft, review, approval, publish and archive workflow |
| Engagement | Follows, reactions, comments, consent and moderation |
| Contact | Messages, inbox, assignment and retention |
| Analytics | Privacy-aware event records and aggregate reports |
| Integrations | External account connections, scopes and synchronization |
| Audit | Revisions, actor, action, before/after references and security events |
| Settings | Site configuration and operational feature flags |

This is a logical domain list, not a requirement to create one database table per item. The final relational model must be normalized based on real use cases and existing schema.

---

# 6. DATA ARCHITECTURE & GOVERNANCE

## 6.1 Database platform

- Primary database: Neon PostgreSQL 17.
- Current database: `mghal_portfolio`.
- Application driver: `pg`.
- Existing production migration ledger: `public._mghal_migrations`.
- ORM replacement is not planned. No `prisma db push`.
- No Cloudflare D1 recreation.
- No second production database.

## 6.2 Required data dictionary

Create and maintain a schema-derived dictionary containing:

- Table and column names.
- Data types.
- Nullability.
- Defaults.
- Primary keys.
- Foreign keys.
- Unique constraints.
- Indexes.
- Check constraints.
- Enum/domain values.
- Sensitive-data classification.
- Data owner/domain.
- Retention requirements.
- Public/private exposure classification.
- Migration that introduced or changed the object.

## 6.3 Data integrity principles

- Stable identifiers and unique slugs.
- Explicit foreign-key relationships.
- Transactions for multi-record operations.
- Uniqueness constraints for externally issued identifiers where applicable.
- Provenance and source URLs for evidence-sensitive records.
- Soft deletion where restoration is required.
- No hard deletion of referenced media or records without dependency checks.
- No silent overwrite of user-approved data.
- No fake seed records in production.
- No invented verification states.
- Preserve source evidence and historical records.

## 6.4 Content lifecycle

Standard workflow:

`DRAFT → REVIEW → APPROVED → PUBLISHED → ARCHIVED`

Additional states may include `REJECTED`, `SCHEDULED`, `UNPUBLISHED`, and `DELETED` (soft delete).

The content publication state and evidence-verification state are separate dimensions. A published credential may accurately state that issuer verification is pending; it must not imply verified status without evidence.

## 6.5 Migration governance — critical

The current migration-source overlap is a known P0 issue.

The target governance model:

1. Inventory every SQL file in both existing directories.
2. Read the production migration ledger without exposing secrets.
3. Match every ledger ID to its actual source file and checksum.
4. Identify duplicate IDs, duplicate filenames, historical D1-named records, and files already represented in production.
5. Do not rename or delete historical migration artifacts during the first inventory.
6. Define one canonical manifest/runner for future migrations.
7. Preserve the exact checksum and execution history of every applied migration.
8. Use new forward-only migration IDs for new changes.
9. Test every migration on a fresh isolated Neon branch cloned from the correct baseline.
10. Verify schema, row counts, constraints, indexes, and application compatibility.
11. Obtain explicit approval before production execution.
12. Record exact execution time, actor, checksum, validation output, and backup reference.

**Absolute prohibitions:**
- Never replay `0001_initial.sql` on populated production.
- Never use `prisma db push`.
- Never drop/truncate production tables as a cleanup shortcut.
- Never rewrite an already-applied migration.
- Never assume a filename proves a migration has or has not run.
- Never recreate Cloudflare D1.

## 6.6 Backup and recovery

Required:

- Identify Neon backup/PITR capabilities and retention.
- Document backup ownership and access.
- Define RPO and RTO targets based on actual account capability.
- Create isolated restore rehearsal.
- Verify restored schema and representative data.
- Test application connection to restored branch.
- Document rollback to prior application release.
- Never call a branch `RESTORE_TESTED` until restoration and validation actually succeed.

## 6.7 Media and document management

The target media system must support:

- Safe upload endpoint.
- MIME/type allow-list.
- File size limits.
- File signature validation where appropriate.
- Randomized storage keys.
- Metadata and alt text in Arabic/English.
- Image variants and optimization.
- Document preview/download rules.
- Reusable references.
- Replacement history.
- Rights/source/consent metadata.
- Reference checks before deletion.
- Private/public access separation.
- Backup and restore verification.

The actual object-storage provider and production binding must be confirmed before implementation. Do not assume that a historical R2 or D1 integration is still active.

---

# 7. CONTENT MODEL & MANAGEMENT REQUIREMENTS

## 7.1 Identity and aliases

Manage:
- Arabic and English names.
- Supported name variants.
- Short brand name M.GH.AL.
- Professional role line.
- Biography.
- Profile image and image provenance.
- Education summary.
- Public links.
- Locale-specific metadata.
- Structured identity data.

Aliases must be sourced and reviewed. Do not create a misleading identity duplicate or publish a private alias.

## 7.2 Projects

Each project should support:

- Canonical slug and localized titles.
- Arabic/English summaries and detailed descriptions.
- Problem, objectives, scope and intended users.
- Category and lifecycle state.
- Technologies and architecture.
- Repository links and default branch reference.
- Live deployment URL only when verified.
- Documentation and screenshots.
- Release/version history.
- Milestones and roadmap.
- Test evidence and quality status.
- Owner, maintainer, contributors and partners.
- License and source attribution.
- Organization/institution relationships.
- Visibility and publication controls.
- SEO and social preview metadata.

Project statuses must distinguish planned, research, prototype, in development, operationally ready, deployed, maintained, paused, archived, and discontinued where relevant.

Do not mark a project production-ready solely because a deployment URL exists.

## 7.3 Organizations and institutions

Maintain distinct entity types:

- Organization: an organizational or technology entity.
- Institution: an educational, academic, or professional institution.
- Initiative: a named program or collaborative initiative.
- Project: a product or defined body of work.
- Repository: a source-code location.
- Person: owner, cofounder, maintainer, contributor, or partner.

Relationships must be explicit and typed. A project may belong to an organization, be associated with an institution, or be jointly developed. Do not convert association into ownership.

## 7.4 Credentials and badges

Fields:
- Credential title.
- Issuer.
- Credential type.
- Issue/expiry dates.
- Public identifier where safe.
- Verification URL.
- Source record.
- Original file/image.
- Skills relation.
- Evidence status.
- Public visibility.
- Last verification date.
- Review notes.

Evidence states:
- `UNVERIFIED`
- `SOURCE_LOCATED`
- `ISSUER_CONFIRMED`
- `VERIFICATION_LINK_CONFIRMED`
- `EXPIRED`
- `REVOKED`
- `NEEDS_REVIEW`

Do not treat a public profile link as an individual badge verification link.

## 7.5 Education

Support institution, program/degree, field, start/end dates, status, academic activities, courses, and official institutional references. Protect student identifiers and non-public academic records.

## 7.6 Skills

Use a controlled taxonomy. A skill record may link to projects, courses, credentials, research, or practical evidence. Do not invent numeric proficiency levels. Keep external credential-wallet skills separate from the general portfolio skill catalogue unless a deliberate mapping is created.

## 7.7 CV and professional documents

Create a normalized source profile from which approved versions can be generated:

- Academic CV.
- Full technical CV.
- Concise resume.
- Research profile.
- Public professional profile.
- PDF and web versions.

Each generated artifact must record:
- Source profile revision.
- Locale.
- Template version.
- Generation time.
- File hash or version identifier.
- Visibility and download policy.

## 7.8 Research and publications

A research record should support:
- Research question and objectives.
- Scope and rationale.
- Protocol and methodology.
- Eligibility criteria.
- Search strategy.
- Source databases.
- Search dates.
- Screening stages.
- Deduplication.
- Extraction fields.
- Quality appraisal where appropriate.
- Analysis and synthesis.
- Results and limitations.
- References and citation exports.
- Authors/contributors.
- Manuscript versions.
- Review and publication status.
- DOI or other persistent identifiers when issued.

Research work must preserve a reproducible audit trail. A plan is not a result; a manuscript is not a published paper; a submitted paper is not an accepted paper.

## 7.9 Labs and technical artifacts

Support experiment description, objective, environment, code/repository, inputs, outputs, screenshots, reproducibility steps, test status, safety notes, and publication state.

## 7.10 Editorial content, diaries and stories

Support:
- Draft and scheduled posts.
- Publication timestamps.
- Locale content.
- Media/reel references where applicable.
- Project stories.
- Author/source.
- Moderation and revision.
- Public visibility.

Avoid duplicating the same story as an article, diary, and project update without canonical relationships.

---

# 8. ADMINISTRATION, AUTHENTICATION & AUTHORIZATION

## 8.1 Administrative access

The system is single-owner by default. No public registration is required.

Required:
- Secure owner login.
- Strong password policy or passkey/MFA where supported.
- Short-lived sessions.
- Secure, HTTP-only cookies where compatible with the chosen auth design.
- Session revocation.
- CSRF defenses for cookie-authenticated state changes.
- Rate limiting.
- Recovery workflow with owner-controlled secret rotation.
- No default password or hard-coded owner.
- No bootstrap token in source control or chat.

## 8.2 Role model

Target roles:

| Role | Scope |
|---|---|
| Owner | Full platform authority, recovery and governance |
| Administrator | Operational management within explicitly granted permissions |
| Editor | Edit assigned content domains |
| Reviewer | Review/approve content without unrestricted system administration |
| Analyst | Read permitted analytics and reports |
| Read-only | Read explicitly permitted records |

Roles are not enough by themselves; use permission-level authorization per domain and operation.

## 8.3 Authorization requirements

- Every admin API route verifies authentication and permission server-side.
- Deny by default.
- Separate read, create, update, publish, archive, delete, user-management, and settings permissions.
- Protect the last active owner.
- Audit privilege changes.
- Prevent privilege escalation through client-supplied role values.
- Verify access to individual record IDs to prevent IDOR.
- Test anonymous, unauthorized, authorized, and revoked-session paths.

## 8.4 Dashboard requirements

The dashboard must show actual data only:
- Published/draft/archived counts.
- Recent changes.
- Review queue.
- Failed integration runs.
- Database readiness (without revealing secrets).
- Media/storage status.
- Security alerts.
- Backup/recovery status.
- Test and release status.

No fabricated statistics or static placeholders presented as live operational metrics.

---

# 9. EXTERNAL INTEGRATIONS & ECOSYSTEM INTEROPERABILITY

## 9.1 Initial integration candidates

| Service | Intended use | Direction / boundary |
|---|---|---|
| GitHub | Repository metadata, releases, source links | Read-only synchronization by default |
| LinkedIn | Canonical public profile link | Link/reference only unless supported API access is authorized |
| ORCID | Research identity and publication references | Read/sync with explicit field provenance |
| Credly | Public badges and credential references | Read/verify; never invent badge data |
| Google OAuth | Optional follower identity flow | Explicit user-initiated consent and secure OAuth |
| Vercel | Deployment metadata and status | Operational read integration |
| Neon | Database health/branch metadata | Restricted operational access |
| Google Search Console | Indexing and search performance | Read/report; owner-controlled submission actions |
| Analytics provider | Privacy-aware traffic and performance | Consent and retention controls |
| Object storage | Media files and variants | Application-controlled storage |

## 9.2 Integration registry

Every integration record must include:
- Provider and account reference.
- Connection state.
- Granted scopes.
- Credential reference (never secret value).
- Last successful sync.
- Last failure.
- Sync direction.
- Source-of-truth field map.
- Conflict policy.
- Rate-limit handling.
- Retry/backoff.
- Audit trail.
- Disconnect/revocation procedure.

## 9.3 Synchronization safety

- External data is untrusted input.
- External synchronization must be idempotent.
- Use stable provider identifiers.
- Record provenance and retrieval time.
- Do not overwrite owner-authored canonical data silently.
- Use review queues for conflicts.
- Respect provider terms, quotas and OAuth scopes.
- Never store tokens in public records or logs.

---

# 10. SEARCH, SEO & DIGITAL IDENTITY DISCOVERABILITY

Required:
- Canonical metadata per route and locale.
- Correct title/description.
- Open Graph and social metadata.
- Canonical URLs.
- hreflang/locale alternates where supported.
- XML sitemap generated from canonical public routes.
- Robots directives.
- Clean URLs and legacy redirects.
- Structured data matching visible facts.
- Image sitemap where useful.
- Crawlable internal links.
- Search index privacy filtering.
- Noindex for admin and private routes.
- Search Console verification and recrawl monitoring.

Structured-data types may include Person, ProfilePage, WebSite, CreativeWork, SoftwareApplication where applicable, EducationalOccupationalCredential, Article, Organization, and EducationalOrganization.

Do not emit a schema type merely because it is available. The markup must describe visible, accurate data.

Search indexing status is controlled by search engines. A valid sitemap or HTTP 200 does not guarantee indexing.

---

# 11. SECURITY ENGINEERING

## 11.1 Security references

Use:
- OWASP ASVS 5.0 as the application verification reference.
- OWASP Top 10 as a risk-awareness baseline.
- Secure software development practices.
- W3C and browser security recommendations where applicable.

This is an engineering target, not a claim of certification.

## 11.2 Required control areas

1. Threat modeling.
2. Authentication and recovery.
3. Authorization and IDOR prevention.
4. Session and cookie security.
5. CSRF protection.
6. XSS prevention and output encoding.
7. SQL injection prevention.
8. Input validation and schema enforcement.
9. Rate limiting and abuse controls.
10. Secure file uploads.
11. Secret management.
12. Security headers and CSP.
13. Dependency vulnerability scanning.
14. Secret scanning.
15. Audit and security event logging.
16. Database least privilege.
17. Backup protection.
18. Error handling without sensitive leakage.
19. OAuth state/nonce/PKCE validation where applicable.
20. Incident response and recovery.

## 11.3 Security severity policy

- Critical: stop release and remediate.
- High: stop affected release unless a documented owner-approved exception and mitigation exist.
- Medium: prioritize and document.
- Low: track and schedule.

No known critical/high issue may be silently accepted.

---

# 12. QUALITY, ACCESSIBILITY, UX & PERFORMANCE

## 12.1 Accessibility

Target: WCAG 2.2 Level AA.

Validate:
- Keyboard-only operation.
- Focus order and visible focus.
- Semantic landmarks and headings.
- Accessible names and labels.
- Screen-reader announcements.
- Form error and success messaging.
- Contrast.
- Zoom/reflow at 200% and 400% where applicable.
- Touch target size.
- Reduced motion.
- RTL and LTR navigation.
- Dialog focus management.
- Escape/outside-click behavior where appropriate.

Automated scans are necessary but not sufficient. Manual testing is required.

## 12.2 User experience

Use ISO 9241-210:2019 as a design reference:
- Clear information architecture.
- Predictable navigation.
- Consistent interaction patterns.
- Feedback and error recovery.
- Usability testing.
- Reduced administrative friction.
- Mobile-first review for constrained devices.

## 12.3 Software product quality

Use ISO/IEC 25010:2023 as a quality model reference:
- Functional suitability.
- Performance efficiency.
- Compatibility.
- Interaction capability.
- Reliability.
- Security.
- Maintainability.
- Flexibility.
- Safety where applicable.

## 12.4 Performance targets

Initial target values (not current claims):

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| Lighthouse Performance | ≥ 90 target |
| TypeScript | 0 errors |
| Production build | Pass |
| Critical known vulnerabilities | 0 unresolved |
| Critical accessibility barriers | 0 unresolved |

Record test environment, device profile, network conditions, URL, date, and tool version. Distinguish lab results from real-user field metrics.

---

# 13. ENGINEERING EXCELLENCE — 16 PERMANENT TRACKS

| # | Track | Weight |
|---:|---|---:|
| 1 | Architecture & System Integrity | 8% |
| 2 | Code Quality & Maintainability | 7% |
| 3 | Cybersecurity & Application Security | 10% |
| 4 | Database & Data Integrity | 8% |
| 5 | Performance Engineering | 6% |
| 6 | SEO & Digital Identity Discoverability | 6% |
| 7 | Responsive Engineering | 5% |
| 8 | Accessibility & Inclusive Design | 5% |
| 9 | UI/UX & Design System | 6% |
| 10 | Professional Content & Identity Integrity | 7% |
| 11 | Projects, Ownership & Ecosystem Integrity | 7% |
| 12 | Research & Academic Integrity | 5% |
| 13 | Testing & Quality Assurance | 8% |
| 14 | DevOps & Operational Readiness | 5% |
| 15 | Integrations & Interoperability | 4% |
| 16 | Documentation & Governance | 3% |
| | **TOTAL** | **100%** |

Every track must have:
- Requirements.
- Tasks.
- Risk register.
- Acceptance criteria.
- Test evidence.
- Score and target.
- Review date.
- Explicit exceptions.

Scoring rule: no score without evidence. A planned feature receives no implementation credit. A code change receives no verification credit until tested. A merged change receives no deployment credit until the production release is verified.

---

# 14. MASTER EXECUTION ROADMAP — END TO END

The following sequence governs all work. Dependencies may allow parallel research or documentation, but production-impacting work must respect the phase gates.

## PHASE 0 — BASELINE, REPOSITORY RECONCILIATION & EVIDENCE FREEZE
**Priority:** P0  
**Goal:** Establish the exact current state before changing anything.

Tasks:
1. Record the current `main` HEAD SHA and timestamp.
2. Record the actual Vercel Production deployment and associated commit.
3. Enumerate all branches, including pagination.
4. Compare every non-main branch with main.
5. Classify branch-only files and commits.
6. Enumerate all open PRs and their head/base branches.
7. Identify PR dependency chains and overlapping file changes.
8. Classify merged, closed, stale, superseded, blocked and unique work.
9. Inspect current repository tree and route map.
10. Inspect public and admin pages.
11. Inspect API route handlers and backend modules.
12. Inspect package scripts, workflows, dependencies and runtime versions.
13. Run current typecheck, lint, tests and production build where safe.
14. Record exact pass/fail outputs.
15. Inspect the latest production routes with non-mutating smoke tests.
16. Capture screenshots at 375px and 1440px for key routes, Arabic/English and light/dark where supported.
17. Read Neon schema and migration ledger read-only.
18. Inventory every SQL migration source and checksum.
19. Inspect database connection and deployment environment metadata without reading secret values.
20. Verify admin-owner readiness through safe status endpoints.
21. Inspect credential, project, organization, institution, media and research inventories.
22. Record SEO, sitemap and Search Console status.
23. Establish accessibility and performance baselines.
24. Create the evidence-backed gap register.

Hosting-provider retirement, service migration, domain transfer, and removal of legacy hosting dependencies are tracked as a separate approved workstream; they are not Phase 0 acceptance tasks.

Deliverables:
- `BASELINE_REPORT.md`
- `BRANCH_RECONCILIATION.csv` or equivalent structured report
- `PR_DISPOSITION_REGISTER.md`
- `ROUTE_AND_FEATURE_INVENTORY.md`
- `DATABASE_SCHEMA_INVENTORY.md`
- `MIGRATION_SOURCE_INVENTORY.md`
- `QUALITY_BASELINE.md`
- `RISK_REGISTER.md`

Exit gate:
No critical branch or production work is overwritten, discarded, or assumed integrated. Unknowns are explicitly labeled. The baseline evidence pack is frozen and versioned; repeated unchanged baseline suites are not required during every later phase.

### Phase 0 test policy — one-time baseline, targeted regression thereafter

Phase 0 establishes the initial quality baseline for the existing system. Its comprehensive suite is run once against the frozen baseline candidate and its exact commit is recorded with logs and artifacts.

After Phase 0:
1. Do not rerun the entire Phase 0 suite merely because a new phase begins.
2. For each implementation unit, run only the tests that cover changed code, affected contracts, dependent modules, and identified risks.
3. Run shared smoke tests for critical public journeys and protected administration whenever a change can affect them.
4. Run the relevant security, accessibility, SEO, performance, migration, or recovery checks when the change touches those areas; do not run unrelated expensive checks.
5. If a change exposes a defect in an earlier baseline area, add a focused regression test and fix it in the current phase. Reopen the baseline gate only if the defect invalidates the frozen baseline or creates a systemic safety/reliability concern.
6. At the end of the program, run one integrated acceptance suite across all critical journeys and quality domains, including restore/recovery evidence, before release acceptance.
7. A later test run supersedes an earlier result only for the same tested scope and exact commit/environment; it does not erase historical evidence.
8. Keep a test evidence ledger: test ID, purpose, command/workflow, commit SHA, environment, result, artifacts, failures, and whether the check is baseline, change-focused, or final acceptance.

This policy prevents repeated full-suite work while preserving regression protection. A green baseline is not a permanent guarantee: code changes require proportionate, targeted verification.

## PHASE 1 — PRODUCT REQUIREMENTS & ARCHITECTURE SPECIFICATION
**Goal:** Convert the product vision into implementable contracts.

Tasks:
1. Confirm product scope and exclusions.
2. Define domain boundaries and ownership.
3. Define public/private data classification.
4. Define all supported content types.
5. Define role and permission matrix.
6. Define publication lifecycle.
7. Define localization model.
8. Define media lifecycle.
9. Define integration boundaries.
10. Define public API contracts.
11. Define admin API contracts.
12. Define caching and invalidation.
13. Define search behavior.
14. Define audit/revision model.
15. Specify the independent admin static-host contract: exact API origin, exact-origin CORS allow-list, noindex/security headers, no API/data bindings on the Worker, and a tested rollback path.
15. Define backup and recovery model.
16. Record Architecture Decision Records.

Deliverables:
- Product Requirements Specification.
- Domain Model.
- API Contracts.
- Permission Matrix.
- Content Lifecycle Specification.
- ADR register.

Exit gate:
No unresolved P0 architectural ambiguity for the next implementation unit.

## PHASE 2 — REPOSITORY GOVERNANCE & ENGINEERING FOUNDATION
**Goal:** Make the current codebase safe to evolve.

Tasks:
1. Preserve all unique branch work before archival.
2. Define branch naming and pull-request rules.
3. Define required CI checks.
4. Define code ownership and review requirements.
5. Standardize environment validation.
6. Review dependency health.
7. Remove only proven dead code with tests.
8. Improve TypeScript strictness incrementally.
9. Standardize error handling and logging.
10. Separate domain/application/data access responsibilities.
11. Establish test fixtures without production data.
12. Document local development and preview setup.

Exit gate:
Repeatable local and CI checks with no unexplained baseline regression.

## PHASE 3 — DATA MODEL, DICTIONARY & CONTENT PROVENANCE
**Goal:** Define a trustworthy representation of the real ecosystem.

Tasks:
1. Extract current PostgreSQL schema.
2. Generate the data dictionary.
3. Map existing data to logical domains.
4. Identify duplicated concepts and orphan records.
5. Define identity aliases and external profiles.
6. Define project/organization/institution/repository relationships.
7. Define ownership and contribution attribution.
8. Define credential and verification evidence.
9. Define research provenance and references.
10. Define media metadata and access classification.
11. Define translation completeness.
12. Define public/private field rules.
13. Plan additive changes only where necessary.

Exit gate:
All current valid records can be represented without information loss or false ownership.

## PHASE 4 — DATABASE MIGRATION GOVERNANCE & RECOVERY
**Goal:** Establish safe, repeatable PostgreSQL evolution.

Tasks:
1. Reconcile the two historical SQL directories.
2. Map all 13 production ledger records to source files.
3. Identify duplicate 0006 artifacts.
4. Preserve historical D1-named migration evidence.
5. Define canonical migration manifest.
6. Define checksum verification.
7. Define locking/concurrency policy for migration execution.
8. Define transaction and rollback strategy.
9. Test a clean isolated database baseline.
10. Test migration upgrade from a representative snapshot.
11. Create and verify a backup.
12. Perform an isolated restore drill.
13. Document exact operator steps.

Exit gate:
A canonical migration process exists and restore has been tested. Production migration remains separately approval-gated.

## PHASE 5 — AUTHENTICATION, OWNER RECOVERY & RBAC
**Goal:** Prove that administrative access is safe.

Tasks:
1. Verify current owner account state safely.
2. Document user-controlled recovery.
3. Confirm login and logout.
4. Confirm session expiry and revocation.
5. Verify cookie/token storage.
6. Verify CSRF and rate limiting.
7. Define role-to-permission mapping.
8. Verify every protected API endpoint.
9. Verify object-level authorization.
10. Verify user-management protections.
11. Verify audit records.
12. Test unauthorized and revoked sessions.
13. Test recovery without exposing secrets.

Exit gate:
No unauthorized operation succeeds; owner recovery is secure and demonstrably usable.

## PHASE 6 — CMS CORE & CONTENT LIFECYCLE
**Goal:** Establish a reusable management workflow.

Tasks:
1. Dashboard overview based on actual data.
2. Common validation and form patterns.
3. Draft/review/approval/publish lifecycle.
4. Preview rendering.
5. Revision history.
6. Soft delete and restore.
7. Search, filters and ordering.
8. Server-side permission enforcement.
9. Error and conflict handling.
10. Cache invalidation after publish.
11. Audit events for privileged actions.

Exit gate:
One representative content domain passes full CRUD, review, publish, archive, restore and audit tests.

## PHASE 7 — CORE IDENTITY & CV MODULES
**Goal:** Centralize the owner's professional identity.

Tasks:
1. Identity profile and aliases.
2. Arabic/English biography.
3. Professional role and public links.
4. Profile photo and provenance.
5. Education records.
6. CV sections and versions.
7. CV templates.
8. HTML/PDF export.
9. Metadata and structured data.
10. Profile privacy controls.

Exit gate:
Public identity and generated CVs are consistent with approved source records.

## PHASE 8 — PROJECTS, REPOSITORIES & OWNERSHIP
**Goal:** Make the project catalogue evidence-based and maintainable.

Tasks:
1. Reconcile repository list against GitHub organizations.
2. Map repositories to canonical projects.
3. Capture repository metadata snapshots.
4. Define project ownership/contribution model.
5. Add license and source attribution.
6. Add milestones and release history.
7. Add live deployment evidence.
8. Add project documentation/media.
9. Build reusable project detail pages.
10. Add bilingual content and filters.
11. Add project status and visibility workflows.
12. Test links, permissions and public rendering.

Exit gate:
Every public project has a correct owner/contributor relationship and no fabricated operational claim.

## PHASE 9 — ORGANIZATIONS, INSTITUTIONS & ECOSYSTEM GRAPH
**Goal:** Represent the technology ecosystem without conflating legal or organizational identity.

Tasks:
1. Define organizations separately from institutions.
2. Define initiatives separately from organizations.
3. Define memberships, roles and periods.
4. Define project affiliations.
5. Define cofounder and contributor relationships.
6. Define official external identifiers.
7. Add profile pages and directories.
8. Preserve EduNivora and Al-Manar identity boundaries.
9. Test independent routes and legacy redirects.
10. Add evidence and source references.

Exit gate:
The same entity has one canonical record, and every relationship is accurately typed and attributable.

## PHASE 10 — CREDENTIALS, EDUCATION & SKILLS
**Goal:** Provide a reliable professional and academic record.

Tasks:
1. Reconcile all 33 reported credential records with source artifacts.
2. Validate issuers and identifiers.
3. Map exact verification URLs.
4. Identify missing issuer-side verification.
5. Validate media and downloadable files.
6. Link credentials to skills and projects.
7. Keep Credly Skills Wallet separate unless explicitly mapped.
8. Reconcile education and course records.
9. Implement credential lifecycle and archive.
10. Generate individual detail pages.
11. Test localized metadata and structured data.

Exit gate:
No credential is described as verified without a valid supporting source.

## PHASE 11 — RESEARCH, PUBLICATIONS & KNOWLEDGE WORKSPACE
**Goal:** Support reproducible research and scholarly outputs.

Tasks:
1. Define research project records.
2. Define source database registry.
3. Define search strategies and search logs.
4. Define inclusion/exclusion criteria.
5. Build deduplication workflow.
6. Build screening and extraction workflow.
7. Store references and identifiers.
8. Support BibTeX/RIS import/export.
9. Track source provenance and versions.
10. Support synthesis and manuscript versions.
11. Track submission/review/acceptance/publication separately.
12. Link ORCID and published identifiers.
13. Provide public research summaries only after approval.

Exit gate:
Research outputs can be reproduced from recorded source and method evidence; no unpublished/private work is exposed.

## PHASE 12 — LABS, MEDIA, DIARIES & STORIES
**Goal:** Complete the technical-work and editorial layers.

Tasks:
1. Define lab and experiment records.
2. Add artifact/repository links.
3. Add reproducibility notes.
4. Verify media upload and serving.
5. Add image variants and metadata.
6. Add media rights/source tracking.
7. Complete diaries lifecycle.
8. Complete project stories lifecycle.
9. Prevent duplicate publication.
10. Verify public/private access.
11. Test mobile and accessibility behavior.

Exit gate:
Artifacts and editorial content have reliable source, visibility, version and publication state.

## PHASE 13 — EXTERNAL INTEGRATIONS
**Goal:** Connect external sources without surrendering canonical data control.

Tasks:
1. Create integration registry.
2. Implement GitHub read-only metadata sync.
3. Add ORCID reference/sync workflow.
4. Add Credly verification/reference workflow.
5. Complete Google OAuth flow only after browser/security acceptance.
6. Add Vercel deployment status integration where authorized.
7. Add Search Console reporting.
8. Add sync schedules and retry policies.
9. Add conflict review.
10. Add disconnect and token revocation.
11. Test rate limits and provider outages.

Exit gate:
Each integration is scoped, auditable, idempotent and cannot silently corrupt owner-authored records.

## PHASE 14 — SEARCH, SEO & DISCOVERABILITY
**Goal:** Make accurate public information discoverable.

Tasks:
1. Audit all canonical routes.
2. Validate metadata per locale.
3. Validate canonical and hreflang.
4. Validate robots and sitemap.
5. Validate structured data against visible content.
6. Improve internal linking.
7. Validate public search index privacy.
8. Verify image metadata and social previews.
9. Submit updated sitemap through owner-authorized Search Console UI.
10. Monitor crawl/index status and resolve duplicates.

Exit gate:
No known canonical, privacy, sitemap or structured-data defect remains unresolved without a documented exception.

## PHASE 15 — ACCESSIBILITY, RESPONSIVE UX & DESIGN SYSTEM
**Goal:** Ensure a consistent and inclusive experience.

Tasks:
1. Audit all public routes.
2. Audit all admin screens.
3. Test 375px and 1440px layouts.
4. Test Arabic RTL and English LTR.
5. Test light and dark themes.
6. Test keyboard navigation.
7. Test screen readers.
8. Test 200%/400% zoom and reflow.
9. Test contrast and touch targets.
10. Fix focus/dialog/menu behavior.
11. Review reduced motion.
12. Preserve approved brand identity.

Exit gate:
WCAG 2.2 AA target is assessed with automated and manual evidence.

## PHASE 16 — SECURITY, PERFORMANCE & RELIABILITY
**Goal:** Verify the integrated system against realistic risks.

Tasks:
1. Complete threat model.
2. Perform ASVS-based review.
3. Test authentication and authorization.
4. Test API abuse/rate limits.
5. Test upload and document access.
6. Scan dependencies and secrets.
7. Review database privileges.
8. Measure Core Web Vitals.
9. Profile expensive queries.
10. Verify caching and invalidation.
11. Run load/response tests appropriate to expected traffic.
12. Test backup restoration.
13. Review logs and alerting.
14. Document incident response.

Exit gate:
No unresolved critical/high issue without a documented, owner-approved risk decision.

## PHASE 17 — FULL INTEGRATION & REGRESSION
**Goal:** Prove that all modules work together.

Mandatory scenarios:
1. Create and publish a project.
2. Link it to a repository and organization.
3. Record ownership and contributors.
4. Add and verify project media.
5. Add a credential and issuer evidence.
6. Link credential to a skill.
7. Create a research record and import references.
8. Generate a CV from approved records.
9. Update Arabic and English content.
10. Preview and publish.
11. Verify public route and SEO metadata.
12. Verify no draft/private record is exposed.
13. Verify authorization and audit logs.
14. Verify cache invalidation.
15. Verify search and filters.
16. Verify archive and restore.
17. Verify old routes and redirects.
18. Verify backup/restore and rollback path.
19. Verify mobile/desktop and RTL/LTR.
20. Verify production smoke tests.

Exit gate:
No critical functional, data, security, visual, accessibility, or route regression.

## PHASE 18 — PRODUCTION READINESS & CONTROLLED RELEASE
**Goal:** Release only a verified, recoverable version.

Tasks:
1. Freeze the release candidate.
2. Confirm exact commit SHA.
3. Confirm required CI checks.
4. Review database migrations.
5. Confirm backup and restore evidence.
6. Confirm environment variables by name/status only.
7. Confirm secrets are not exposed.
8. Review Vercel deployment configuration and the independent admin static-host configuration.
9. Verify the admin host origin is explicitly allow-listed by the Vercel API without a wildcard.
10. Run isolated Preview acceptance.
11. Obtain explicit production approval.
12. Deploy using the approved path.
13. Run read-only smoke tests.
14. Verify database readiness.
15. Verify canonical routes and sitemap.
16. Verify monitoring and rollback.
17. Publish release notes and evidence.

Exit gate:
Owner acceptance with commit, deployment, test and operational evidence.

## PHASE 19 — CONTINUOUS ENGINEERING & PRODUCT EVOLUTION
**Goal:** Maintain quality over the life of the platform.

Recurring activities:
- Security and dependency updates.
- Content integrity reviews.
- Credential/source revalidation.
- Backup and restore drills.
- Performance monitoring.
- Accessibility regression checks.
- SEO and index coverage review.
- Integration health checks.
- Database maintenance.
- Documentation updates.
- Quarterly architecture and risk review.
- Roadmap change proposals.

Exit gate:
No fixed completion date; this is the ongoing maintenance program.

---

# 15. INNOVATION PROGRAM — BEYOND A STANDARD PORTFOLIO

These capabilities are proposed differentiators. They are not assumed to exist today and must be delivered only after the data, security and governance foundations are stable.

## 15.1 Evidence Graph

A relationship graph connecting:
- Identity claims.
- Credentials.
- Issuers.
- Projects.
- Repositories.
- Releases.
- Institutions.
- Organizations.
- Research outputs.
- Publications.
- Contributors.
- External source URLs.

Each relationship records its source, verification status, and last review date.

Benefit: the platform can explain why a public claim is present and what evidence supports it.

## 15.2 Professional Identity Knowledge Graph

Build a structured graph of the owner's professional development:
- Education → courses → skills.
- Credentials → issuers → skills.
- Projects → repositories → technologies.
- Research → sources → publications.
- Organizations → roles → initiatives.

Do not expose private relationships. Graph views should be derived from approved records, not inferred as fact by AI.

## 15.3 Digital CV Compiler

Generate consistent professional documents from one approved source:
- Academic CV.
- Technical CV.
- Research CV.
- Short resume.
- Project-focused profile.
- Arabic and English editions.

Add version comparison, source revision, and export audit.

## 15.4 Project Evidence Passport

Each project can have a public evidence page containing:
- Purpose and scope.
- Ownership/contribution statement.
- Repository and release links.
- Architecture summary.
- Verified deployment.
- Test evidence summary.
- Documentation.
- License.
- Update history.

Sensitive code, secrets, internal infrastructure, and private institutional details remain excluded.

## 15.5 Credential Provenance Ledger

For every credential:
- Original source.
- Issuer.
- Identifier.
- Verification URL.
- Media hash.
- Review state.
- Last checked date.
- Corrections history.

This creates a more trustworthy credential catalogue than a collection of images alone.

## 15.6 Research Reproducibility Workspace

Extend the research hub with:
- Search strategy versioning.
- Source database logs.
- Deduplication.
- Screening.
- Extraction.
- Reference manager.
- Method and protocol versions.
- Reproducibility package.
- Manuscript status tracking.

The workspace must distinguish planned methods from executed methods and draft findings from final findings.

## 15.7 AI Research Assistant — controlled and evidence-grounded

Potential functions:
- Search within the user's approved research library.
- Summarize imported papers.
- Extract structured fields with citations.
- Detect duplicate references.
- Suggest missing evidence.
- Draft literature matrices.
- Compare study characteristics.
- Generate citation-ready notes.

Rules:
- Every factual output must link to source records.
- AI extraction must be marked machine-generated until reviewed.
- No fabricated references.
- No autonomous publication.
- No access to private records beyond the current user's permissions.
- No training or external sharing assumptions without explicit provider policy review.

## 15.8 Ecosystem Map

An interactive map of:
- Owner identity.
- Organizations.
- Institutions.
- Projects.
- Repositories.
- Products.
- Publications.
- Contributors.

It must show relationship type and attribution, not imply ownership where only collaboration exists.

## 15.9 Public Change Timeline

A verified timeline of:
- Project releases.
- Credential additions.
- Research publications.
- Major platform updates.
- Approved milestones.

Only publish events with evidence and owner approval.

## 15.10 Integration Health Center

A single place to see:
- GitHub sync.
- ORCID sync.
- Credly source checks.
- OAuth connection state.
- Vercel deployment state.
- Neon readiness.
- Search Console reporting.
- Failed jobs and retries.

No secrets displayed; no destructive integration actions without confirmation.

## 15.11 Data Quality and Completeness Engine

Automatically identify:
- Missing translations.
- Broken links.
- Missing project owners.
- Duplicate credentials.
- Missing issuer references.
- Orphan media.
- Stale verification dates.
- Incomplete metadata.
- Drafts exposed to public queries.
- Records with conflicting source values.

The engine reports issues; it must not silently invent or overwrite data.

## 15.12 Personal Knowledge Vault

A private, permission-controlled repository of:
- Notes.
- Project decisions.
- Learning records.
- Research references.
- Technical experiments.
- Documentation.

It must remain separate from the public identity layer unless an item is deliberately published.

## 15.13 Privacy-preserving public analytics

Provide useful aggregate reporting without exposing visitor identities:
- Route usage.
- Search terms after privacy review.
- Content engagement.
- Device classes.
- Performance trends.
- Consent-aware interaction counts.

Define retention, minimization, access and deletion policies before expansion.

## 15.14 Multilingual content quality assistant

Suggest:
- Translation gaps.
- Terminology consistency.
- RTL/LTR issues.
- Metadata quality.
- Broken internal links.
- Reading clarity.

Machine suggestions must be reviewed before publication.

---

# 16. BRANCH, PULL REQUEST & RELEASE GOVERNANCE

## 16.1 Branch policy

- `main` remains the current default/production integration branch unless a separately approved change is made.
- Use short-lived feature branches for scoped work.
- Use dedicated documentation branches for roadmap and audit changes.
- Do not create a branch merely to create one.
- Never force-push shared branches.
- Never delete a branch until its unique work is classified and preserved.

Suggested branch families:
- `audit/*`
- `docs/*`
- `feat/*`
- `fix/*`
- `security/*`
- `test/*`
- `release/*`

## 16.2 Pull request requirements

Every PR must include:
- Linked task IDs.
- Scope and non-goals.
- Base and head branch.
- Files and modules affected.
- Data/migration impact.
- Security impact.
- UI screenshots where relevant.
- Tests executed and exact results.
- Known limitations.
- Rollback considerations.
- Whether production action is requested.

## 16.3 Merge requirements

Before merge:
1. Review full diff.
2. Confirm branch base is current or intentionally chosen.
3. Inspect unique branch work.
4. Confirm dependencies.
5. Run required tests.
6. Review data changes.
7. Review security.
8. Review visual and responsive impact.
9. Confirm no secrets or private data.
10. Obtain required approval.

Merging is not production deployment.

## 16.4 Deployment approvals

Separate approvals:
- A — Roadmap acceptance.
- B — Baseline audit completion.
- C — Scoped implementation.
- D — Database migration.
- E — PR integration.
- F — Production deployment.
- G — Infrastructure retirement or destructive action.

One approval does not imply another.

---

# 17. CI/CD & AUTOMATED QUALITY GATES

The CI pipeline should include relevant stages:

1. Dependency installation using the lockfile.
2. Formatting validation.
3. ESLint.
4. TypeScript.
5. Unit tests.
6. Backend/API tests.
7. Database contract tests.
8. Accessibility checks.
9. SEO/sitemap/structured-data tests.
10. Security-header tests.
11. Dependency and secret scans.
12. Project/content regression tests.
13. Production build.
14. Preview deployment checks.
15. Browser E2E tests where supported.
16. Change-scoped regression selection based on touched paths, dependency contracts, and risk classification.
17. A final integrated acceptance profile, executed once against the release candidate before production approval.

Execution rule:
- Phase 0 baseline profile: one comprehensive run, captured and frozen.
- Development profile: focused tests for changed behavior plus directly affected contracts.
- Shared critical smoke profile: run when relevant to changed journeys or interfaces.
- Final acceptance profile: one full integrated run on the final release candidate.
- Scheduled security/dependency and operational checks remain periodic because their risk changes over time.

Do not add expensive or redundant checks without a clear failure mode they protect against. Do not rerun a full baseline suite solely to create a new phase label.

Production deployment must use the approved release workflow. A successful build alone is not release acceptance.

---

# 18. TASK REGISTRY & STATUS MODEL

Every work item receives a stable ID, for example `MGH-P0-001`.

Required task fields:
- Task ID.
- Title.
- Description.
- Phase.
- Engineering track.
- Priority.
- Status.
- Dependencies.
- Branch.
- PR.
- Commit.
- Files.
- Tests.
- Evidence links.
- Risk.
- Owner approval.
- Completion notes.

Status values:

- `NOT_STARTED`
- `IN_PROGRESS`
- `BLOCKED`
- `IMPLEMENTED`
- `VERIFIED`
- `INTEGRATED`
- `DEPLOYED`
- `ACCEPTED`
- `REJECTED`
- `DEFERRED`

Rules:
- Implemented ≠ Verified.
- Verified ≠ Integrated.
- Integrated ≠ Deployed.
- Deployed ≠ Accepted.
- A task without evidence cannot be marked verified.
- A phase cannot close while its exit gate is unmet.

---

# 19. QUALITY SCORECARD

Use the 16 weighted engineering tracks in Section 13.

Each score must include:
- Baseline score.
- Target score.
- Evidence.
- Remaining defects.
- Risk.
- Date.
- Reviewer.
- Exceptions.

Do not publish a global quality percentage until Phase 0 has established a repeatable baseline. Do not score future targets as current achievements.

---

# 20. DOCUMENTATION & CONTINUITY SYSTEM

Maintain these supporting records as evidence and operational artifacts, all subordinate to this roadmap:

1. `BASELINE_REPORT.md` — current state and verified gaps.
2. `TASK_REGISTRY.md` — actionable task list.
3. `ENGINEERING_DECISIONS.md` — architecture decisions.
4. `INTEGRATION_REGISTRY.md` — branches, PRs, merges and deployments.
5. `QUALITY_EVIDENCE.md` — test, security, accessibility and performance results.
6. `DATA_DICTIONARY.md` — schema and data definitions.
7. `SECURITY_REGISTER.md` — threats, findings and mitigations.
8. `RELEASE_REGISTRY.md` — release candidates, commits and deployment evidence.
9. `MIGRATION_REGISTRY.md` — migration IDs, checksums, files and execution evidence.
10. `INTEGRATION_CATALOG.md` — external systems, scopes and sync rules.

These records may be split into separate files for usability. None may redefine the overall strategic plan or execution phases without updating this canonical roadmap.

## 20.1 Session handoff

At the end of every substantial session, produce:

**M.GH.AL — ENGINEERING SESSION HANDOFF**

Include:
1. Current phase and milestone.
2. Current main SHA and working branch.
3. Tasks completed.
4. Tasks implemented but not verified.
5. Tasks verified.
6. Tasks integrated.
7. Tasks deployed.
8. Files reviewed and changed.
9. PR status.
10. Tests and exact outcomes.
11. Database/migration status.
12. Security findings.
13. Performance/accessibility findings.
14. Decisions made.
15. Open risks and blockers.
16. Exact next action.
17. Updated task/evidence records.

Never invent a commit, test result, merge, deployment, database operation, or approval. Use `UNKNOWN` or `NEEDS_VERIFICATION` where evidence is absent.

---

# 21. FINAL ACCEPTANCE CRITERIA

The platform is accepted only when all critical requirements have been implemented and verified.

## Functional
- Public bilingual identity platform.
- Project, credential, organization and institution directories.
- Private authenticated management.
- Structured persistent content for approved domains.
- Media/document management.
- Draft/review/publish/archive workflows.
- Search, filtering and reusable detail pages.
- CV generation.
- Research and publication records.
- Audit and revision history.
- External integrations with scoped permissions.

## Engineering
- Documented modular architecture.
- Stable data model.
- Canonical migration process.
- Tested backups and restore.
- Secure authentication and authorization.
- Automated quality pipeline.
- API and integration tests.
- Monitoring and recovery runbooks.
- No unresolved critical security defects.
- Regression coverage for existing routes and features.

## Experience
- Preserved M.GH.AL identity and authentic portrait.
- Arabic and English completeness.
- Correct RTL/LTR.
- Responsive 375px and 1440px layouts.
- WCAG 2.2 AA target verified.
- Measured performance.
- Consistent public/admin design.

## Proof-of-function
An authorized owner must be able to:
1. Log into the private dashboard.
2. Create a project.
3. Link repository, organization and contributors.
4. Add media and evidence.
5. Enter Arabic and English content.
6. Preview and review.
7. Publish.
8. See the public detail page generated from the approved record.
9. Edit and inspect revision history.
10. Archive and restore.
11. Perform the same lifecycle on credentials and other supported content.
12. Verify that unauthorized users cannot access drafts or administrative actions.

---

# 22. IMMEDIATE EXECUTION ORDER

After the owner formally accepts this roadmap, execution begins with **PHASE 0 only**.

The first task batch:

1. Capture exact current `main` SHA and Vercel Production commit.
2. Complete the full 172-branch inventory and compare every branch.
3. Reconcile all 24 open PRs and their dependencies.
4. Inventory all routes, pages, APIs, admin modules and tests.
5. Run current quality checks and record failures.
6. Read Neon schema and 13-row migration ledger.
7. Reconcile all SQL migration sources and checksums.
8. Verify admin owner/authentication state without exposing credentials.
9. Reconcile the current 33 credential records and project/org/institution data.
10. Record current deployment, SEO, accessibility and performance evidence.
11. Create the gap register and prioritized Task Registry.
12. Present Phase 0 acceptance report before implementation begins.

**No feature development, production migration, PR merge, branch deletion, secret change, infrastructure retirement, or deployment is implied by the baseline audit.**

---

# 23. CHANGE CONTROL & DOCUMENT VERSIONING

This document changes only through a reviewed proposal.

A change request must contain:
- Change ID.
- Reason.
- Affected sections.
- Evidence.
- Alternatives.
- Scope and impact.
- Security/data/deployment implications.
- Approval.
- New version and date.

Versioning:
- MAJOR: product scope, architecture principles, phase structure, or governance changes.
- MINOR: new approved domain, phase, or substantial capability.
- PATCH: clarification, correction, link update, or non-semantic refinement.

Historical versions must remain recoverable through Git history. Do not erase prior decisions.

---

# 24. OFFICIAL STRATEGIC CONCLUSION

The final product is:

**M.GH.AL — A Unified Professional Digital Identity & Technology Ecosystem Platform**

A secure, bilingual, accessible, evidence-led platform that unifies the owner's professional identity, academic record, credentials, projects, organizations, institutions, research, technical work, and approved external references under one coherent identity.

The engineering strategy is incremental:

1. Preserve and understand the actual system.
2. Reconcile branches, PRs and historical work.
3. Establish one governed data and migration model.
4. Secure owner administration.
5. Complete the CMS lifecycle.
6. Normalize identity, project and ecosystem records.
7. Connect research, credentials and evidence.
8. Integrate external services safely.
9. Improve search, accessibility and performance.
10. Verify the whole system.
11. Release only with explicit approval.
12. Maintain continuous engineering excellence.

The platform must grow through verified data, reusable architecture, and controlled engineering—not through repeated manual page edits, unreviewed merges, or unsupported public claims.

**Building software with purpose, precision, and continuous learning.**

**Part of the M.GH.AL Technology Ecosystem.**  
**Developed and maintained by Mohammed Ghaleb Alaosimi.**

---

# APPENDIX A — BASELINE SNAPSHOT REGISTER

| Item | Snapshot |
|---|---|
| Baseline date | 2026-12-18 |
| Repository | `mghalaosimi-web/mghalaosimi-web` |
| Default branch | `main` |
| Branch inventory | 172 records returned across first two pages; final pagination/reconciliation remains Phase 0 work |
| Open PR inventory | 24 returned by GitHub search |
| Framework | Next.js 15.5.29 |
| UI runtime | React 19.1.2 |
| Language | TypeScript 5.8.3 |
| Database driver | pg 8.23.1 |
| Database | Neon PostgreSQL 17 |
| Database | `mghal_portfolio` |
| Public base tables | 31 reported on 2026-12-17 |
| Migration ledger | 13 rows through 0013 |
| Credential rows | 33 reported after 0013 |
| General skill rows | 21 |
| External Credly Skills Wallet | 84 source entries, separate dataset |
| Cloudflare D1 | Deleted; do not recreate |
| Canonical migration runner | Not yet established |
| Restore drill | Not evidenced |
| Admin authenticated acceptance | Needs fresh verification |
| Current production commit | Capture during Phase 0; not asserted by this document |
| Current production deployment ID | Capture during Phase 0; not asserted by this document |
| Global engineering score | Not yet established |

# APPENDIX B — PRIMARY REPOSITORY EVIDENCE

The following project records were inspected or used to establish the baseline. Their content remains evidence, not competing roadmaps.

- Repository metadata: https://github.com/mghalaosimi-web/mghalaosimi-web
- Project README: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/README.md
- Package scripts and dependencies: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/package.json
- PostgreSQL operational notes: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/mghal-backend/postgres/README.md
- Migration ledger status: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/docs/database/migration-status.md
- Engineering code audit: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/docs/engineering/code-audit.md
- Continuation audit: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/docs/engineering/continuation-audit.md
- Historical architecture report: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/docs/architecture.md
- Admin panel test: https://github.com/mghalaosimi-web/mghalaosimi-web/blob/main/scripts/test-admin-panel.mjs

**Historical-document warning:** reports with older dates may describe superseded D1, Worker, Render, migration, credential, or deployment states. Always use the newest verified evidence and this roadmap's governance rules. Do not execute old operational instructions merely because they remain in Git history.

---

**END OF CANONICAL ROADMAP — MGHAL-MASTER-ROADMAP-001**
