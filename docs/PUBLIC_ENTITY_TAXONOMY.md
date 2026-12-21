# Public entity taxonomy

## Entity classes

| Class | Public route | Data owner | Meaning | Must not imply |
|---|---|---|---|---|
| Organization | `/organizations/:slug` | `data/organizations.ts` | A software/technology organization with its own repositories, mission, projects and public identity | Accreditation, legal registration or institutional status unless separately evidenced |
| Educational institution | `/institutions` and legacy `/education` | Institutional profile content and education source pages | A college or other educational institution with an academic identity | Ownership by M.GH.AL or an employment relationship |
| Independent collaborative initiative | `/edunivora` | EduNivora page and its own GitHub identity | A collaboration with named co-founders and independent identity | Being an M.GH.AL branch, an accredited college, or one of the organizations in the directory |
| Product / project | `/projects/:slug` or organization project section | Project registry / organization project data | A software product or project linked to its source repository | That a repository name is necessarily the product name or that a planned project is operational |

## Current classification rules

- M.GH.AL Business Systems and M.GH.AL Education & Technology are organization records.
- EduNivora is an independent collaborative initiative and has its own profile, domain and GitHub organization. It is not inserted into the organizations array.
- Al-Manar College for Science and Technology is an educational institution and the owner's stated academic institution; it is not represented as an M.GH.AL organization.
- Products remain nested under their organization or project portfolio without converting their repositories into separate organizations.
- Classification is descriptive website taxonomy, not a legal or accreditation determination.

## Change controls

1. Require an authoritative source or owner-approved factual statement before adding legal, accreditation, employment or ownership claims.
2. Preserve each entity's canonical identity and independent external links.
3. Keep redirects from retired routes explicit.
4. Validate bilingual metadata, route links and screenshots after changes.
