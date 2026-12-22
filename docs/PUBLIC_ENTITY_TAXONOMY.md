# Public entity taxonomy

## Entity classes

| Class | Public route | Data owner | Meaning | Must not imply |
|---|---|---|---|---|
| Organization | `/organizations/:slug` | `data/organizations.ts` | A software/technology organization with its own repositories, mission, projects and public identity | Accreditation, legal registration or institutional status unless separately evidenced |
| Educational institution | `/institutions` and legacy `/education` | Institutional profile content and education source pages | A college or other educational institution with an academic identity | Ownership by M.GH.AL or an employment relationship |
| Independent joint institution / initiative | `/institutions#endlover` | Owner-provided partnership statement and supplied public references | Endlover, a shared institution/initiative between Mohammed Ghaleb Alaosimi and Arfat Alkamali | Legal registration, accreditation, or being an M.GH.AL branch unless separately evidenced |
| Independent collaborative initiative | `/edunivora` | EduNivora page and its own GitHub identity | A collaboration with named co-founders and independent identity | Being an M.GH.AL branch, an accredited college, or one of the organizations in the directory |
| Learning and credential provider | `/institutions#learning-providers` | Public credential record and provider identity | Cisco, Edraak and Shiraa as learning/credential providers | University status or degree-awarding authority |
| Product / project | `/projects/:slug` or organization project section | Project registry / organization project data | A software product or project linked to its source repository | That a repository name is necessarily the product name or that a planned project is operational |

## Current classification rules

- M.GH.AL Business Systems and M.GH.AL Education & Technology are organization records.
- Endlover is an independent joint institution/initiative between Mohammed Ghaleb Alaosimi and Arfat Alkamali; it appears first in the institutions directory and is not inserted into the organizations array. The supplied Facebook references are retained as source links; the first reference required Facebook login during this review.
- EduNivora remains a separate independent collaborative initiative with its own profile, domain and GitHub organization. It is not inserted into the organizations array.
- Cisco, Edraak and Shiraa are learning/credential providers, not educational institutions or universities.
- Al-Manar University College for Science and Technology is the owner's stated academic institution; it is not represented as an M.GH.AL organization.
- Products remain nested under their organization or project portfolio without converting their repositories into separate organizations.
- Classification is descriptive website taxonomy, not a legal or accreditation determination.

## Change controls

1. Require an authoritative source or owner-approved factual statement before adding legal, accreditation, employment or ownership claims.
2. Preserve each entity's canonical identity and independent external links.
3. Keep redirects from retired routes explicit.
4. Validate bilingual metadata, route links and screenshots after changes.
