# Credentials, Skills & Media Inventory
- Audit date: 2026-12-03
- Branch snapshot: `5515e366b401fe98f3c695a7e52eee6f858d3647`
- Source inspection: GitHub repository tree and route source; quality workflow credential/certificate checks.

## Digital credentials
The native `/credentials` route contains 26 structured records:
| Issuer | Records | Notes |
|---|---:|---|
| Cisco Networking Academy | 14 | 11 records have individual Credly badge images and verification URLs in the route; newer records also retain issuer reference IDs and certificate files where present. |
| Edraak | 6 | Individual verification references are retained; exact title-to-reference mapping is stated only where confirmed. |
| OpenJS Foundation | 1 | Node.js Application Developer (JSNAD). |
| EMC Shiraa | 5 | Workshop certificates. |
| **Total** | **26** | Published as an ItemList of EducationalOccupationalCredential JSON-LD entries. |

The CI credential audit and certificate synchronization tests passed. The older static certificate pages retain 18 substantiated fallback cards and are covered by the certificate-sync test; the main native route is the 26-record archive. Do not treat duplicate source files or preview images as additional credentials.

## Skills directory
The native skills page presents 34 technologies/practices across five domains:
- Programming and application development: 10.
- Databases and data management: 6.
- Systems engineering and user experience: 7.
- Tooling and infrastructure: 6.
- Areas of interest and continuous learning: 5.

The page distinguishes items used in project practice from learning interests and explicitly states that listing a technology does not imply expert-level proficiency. Applied AI, RAG, cybersecurity fundamentals, software testing, and secure development are represented as learning interests, not professional certifications.

## Photo gallery
- `/photos` defines 12 image entries.
- All 12 referenced files exist in `public/profile-gallery/` in the inspected branch tree.
- Each entry includes Arabic and English alt text.
- The gallery uses Next.js Image with responsive `sizes`, lazy loading by default, and priority for the first image.
- The gallery intentionally distinguishes photographic portraits from identity artwork/composite visuals in its explanatory text.
- Search Console currently reports `/photos` as unknown to Google. This is a discovery/indexing status, not a confirmed page error.

## Certificate media
- The repository tree contains 59 entries under `public/assets/certificates/`, including PDFs, PNG previews, source screenshots, and a previews subdirectory. This count is an asset inventory, not a credential count.
- The issuer-owned Cisco logo is stored at `public/assets/issuers/cisco-logo.svg`.
- Certificate tests require image alt text, lazy loading, async decoding, issuer links, and safe text-only API insertion.
- The image optimization assertions are present in the build scripts; the observed quality job did not expose `test:image-optimization` as a separate step, so its independent execution is not claimed.

## Open verification items
- Perform a human visual review of the 12 gallery images and certificate previews for crop quality, duplicates, and unintended personal data before further media redesign.
- Verify the issuer-side status of the three Cisco records that do not currently expose individual Credly badge image/verification fields in the native route.
- Confirm all 26 credential details against issuer records and source documents; passing repository tests establishes structural consistency, not issuer-side authenticity.
