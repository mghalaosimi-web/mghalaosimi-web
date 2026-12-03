# Credentials, Skills & Media Inventory
- Audit date: 2026-12-03
- Branch application-code snapshot: e6e062d1c5b4967160b0d4ca2e39cb3223a8edd0
- Source inspection: GitHub repository tree and route source; quality workflow credential, certificate, accessibility, and image tests.

## Digital credentials
The native /credentials route contains 26 structured records:
| Issuer | Records | Notes |
|---|---:|---|
| Cisco Networking Academy | 14 | 11 records have individual Credly badge images and verification URLs; the newer records retain issuer reference IDs and source certificate files. |
| Edraak | 6 | Individual verification references are retained. |
| OpenJS Foundation | 1 | Node.js Application Developer (JSNAD). |
| EMC Shiraa | 5 | Workshop certificates. |
| **Total** | **26** | Published as an ItemList of EducationalOccupationalCredential JSON-LD entries. |

The credential/certificate CI checks passed. The older static certificate pages retain 18 substantiated fallback cards and are covered by the certificate-sync test; the native route is the 26-record archive. Do not treat duplicate source files or preview images as additional credentials.

### Certificate source-link correction
The accessibility repair from PR #78 is integrated into PR #80:
- Replaced all stale raw GitHub file references pinned to the deleted historical revision f71427766ef253271121310e5069e7744e9faa52.
- Updated the 11 current raw source links to revision 99144d9ad3c56fc205df69df79af323dbc93519a.
- Read-only Git tree verification confirms all 11 referenced paths exist at that revision.
- Regression test asserts the current revision is present and the stale revision is absent.
- Cisco issuer artwork now exposes role=img on its wrapper for accessible name support.

These checks prove repository path integrity and structural metadata, not issuer-side authenticity of the credentials.

## Skills directory
The native skills page presents 34 technologies/practices across five domains:
- Programming and application development: 10.
- Databases and data management: 6.
- Systems engineering and user experience: 7.
- Tooling and infrastructure: 6.
- Areas of interest and continuous learning: 5.

The page distinguishes items used in project practice from learning interests and explicitly states that listing a technology does not imply expert-level proficiency. Applied AI, RAG, cybersecurity fundamentals, software testing, and secure development are represented as learning interests, not professional certifications.

## Photo gallery
- /photos defines 12 image entries.
- All 12 referenced files exist in public/profile-gallery/ in the inspected branch tree.
- Each entry includes Arabic and English alt text.
- The gallery uses Next.js Image with responsive sizes, lazy loading by default, and priority for the first image.
- Dark-shell text and return-link colors were corrected for readable contrast.
- The gallery intentionally distinguishes photographic portraits from identity artwork/composite visuals in its explanatory text.
- Search Console currently reports /photos as unknown to Google in Production. This is a discovery/indexing status, not a confirmed page error. Preview now includes Photos in the shared primary navigation.

## Certificate media
- The repository tree contains 59 entries under public/assets/certificates/, including PDFs, PNG previews, source screenshots, and a previews subdirectory. This count is an asset inventory, not a credential count.
- The issuer-owned Cisco logo is stored at public/assets/issuers/cisco-logo.svg.
- Certificate tests require image alt text, lazy loading, async decoding, issuer links, and safe text-only API insertion.
- The image optimization audit passed in the latest quality build.

## Accessibility fixes included
- Search button accessible name now matches its visible localized label; the visual Ctrl K shortcut is hidden from assistive technology.
- Both language-switch links normalize /en route prefixes before preserving the destination, fixing the English-to-Arabic return-path defect.
- Dark-theme gallery heading/link and social/reaction foreground colors were corrected.
- Cisco logo wrapper exposes an accessible image role.

## Open verification items
- Perform a human visual review of the 12 gallery images and certificate previews for crop quality, duplicates, and unintended personal data before further media redesign.
- Verify the issuer-side status of the three Cisco records that do not currently expose individual Credly badge image/verification fields in the native route.
- Confirm all 26 credential details against issuer records and source documents; passing repository tests establishes structural consistency, not issuer-side authenticity.
