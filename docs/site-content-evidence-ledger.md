# M.GH.AL bilingual content evidence ledger

## Editorial rule

This portfolio distinguishes four kinds of statements:

1. **Publicly verifiable identity links** — official GitHub, ORCID, LinkedIn, Credly, and the published portfolio.
2. **Repository-documented project facts** — scope, stack, README status, and stated limitations. A README claim is attributed to the repository; it is not represented as an independent acceptance test.
3. **Owner-provided biography and study context** — personal and academic details supplied by the profile owner. These are presented as first-person biography, not third-party-verified records.
4. **Planned or exploratory work** — clearly labelled as learning paths, research directions, prototypes, or work in progress. It must not be phrased as a shipped capability or published result.

Arabic and English versions should carry equivalent meaning and limitations. Avoid unsupported superlatives, invented metrics, invented publication records, and SEO-only paragraphs.

## Section-by-section evidence map

| Section | Content scope | Evidence / source | Publication boundary |
|---|---|---|---|
| Home | Professional identity, study context, selected work, capabilities, contact links | [Official GitHub organization](https://github.com/mghalaosimi-web), [ORCID record](https://orcid.org/0009-0000-6007-3170), `app/page.tsx`, `app/HomePageEnglish.tsx`, `data/projects.ts` | Biography is owner-provided; project summaries must match each repository record. |
| About | Professional profile, academic path, CV/contact downloads, personal journey | `app/about/AboutExperience.tsx`, official CV assets, [ORCID](https://orcid.org/0009-0000-6007-3170) | Personal timeline is owner-provided. Do not add medical, family, employment, or date claims beyond the approved biography. Do not infer credentials from interests. |
| Skills | Technologies, engineering domains, working practices, learning interests | `app/skills/SkillsExplorer.tsx`, project stacks in `data/projects.ts` | Technology presence means used or explored in the documented project context; it does not claim expert proficiency. Learning interests remain explicitly labelled. |
| Projects | Project scope, technology stack, status, contribution, repository | `data/projects.ts` and each linked GitHub repository README/source | Preserve per-project caveats. Distinguish team contribution, forks, mirrors, prototypes, and unverified production status. README test counts must be attributed to the README. |
| Labs | Learning tracks, objectives, proposed environments, tools, safety boundaries | `app/labs/LabsExplorer.tsx`, `app/labs/LabsExplorerEnglish.tsx` | A lab roadmap or learning path is not evidence of a completed experiment. Never claim a result, assessment, or security certification without an artifact. |
| Research | Research questions, proposed methods, expected outputs, research status | `app/research/page.tsx`; primary references listed below | The current entries are research directions/proposals, not peer-reviewed papers, completed theses, or published findings. |
| Credentials | Issuer, credential title, date, badge/reference ID, verification URL | `lib/credentials-data.ts`, individual [Credly profile](https://www.credly.com/users/mohammed-ghaleb-al-aosimi), individual issuer/verification links in records | Display only records in the canonical catalogue. A missing individual verification URL must remain visibly unverified. |
| Diaries | Public journal entries and short-form stories | Runtime data returned by `getDailyPosts` in `lib/mghal-api-runtime.mjs` | Entries are dynamic database content. Do not seed invented posts, dates, milestones, or media captions as biography. |
| Contact | Professional channels, public profile links, contact form | `app/contact/page.tsx`, `app/contact/ContactPageEnglish.tsx`, official profile URLs and configured contact endpoint | Do not promise response times or privacy/security properties beyond what the server implementation and policy actually enforce. |

## Primary research references

These are external methodological references used to frame proposed research; they do not imply endorsement, certification, or completed alignment:

- NIST, [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).
- OWASP, [Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/).
- OWASP, [Top 10 for Agentic Applications (2026)](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/).
- OWASP, [AI Security Verification Standard](https://owasp.org/projects/artificial-intelligence-security-verification-standard-aisvs-docs).
- NIST, [Secure Software Development Framework](https://csrc.nist.gov/Projects/ssdf).


## Expanded editorial layer

A substantial bilingual editorial layer is rendered on all nine public section families through `app/components/SiteEditorialDepth.tsx` and `app/site-editorial-depth.css`. It adds five narrative blocks to Home, About, Projects, Diaries, Contact, Credentials and Research, and seven blocks to Skills and Labs, in both Arabic and English. The copy is explanatory rather than keyword-stuffed and is appended without replacing each route's existing page-specific experience.

Editorial boundaries retained in the expanded copy:

- Biography and academic context remain owner-provided; course names are presented as study context, not as independently verified academic awards.
- Skills are described as areas of practice and technologies used or explored, not as proficiency percentages or expert certifications.
- Project discussion explains domain problems and engineering considerations while preserving the project catalogue's status, collaboration, and verification caveats.
- Labs describe methods and expected evidence, not completed tests or security assessments.
- Research remains directions in preparation, not published papers or peer-reviewed findings.
- Credentials are interpreted according to issuer and scope; no new credentials or verification links are introduced.
- Diaries remain database-driven; the new copy explains the purpose and standards of documentation without seeding invented entries.
- Contact copy avoids response-time promises and limits privacy statements to what the actual policy and implementation establish.

## Changes in this content pass

- Added bilingual primary-reference cards to the research page, with an explicit statement that references inform proposed methods and do not prove completed research or formal alignment.
- Corrected English homepage featured-project descriptions so the currently selected records no longer fall through to a generic and potentially misleading “Personal & Academic Project” label. Each known featured record now describes its repository-documented scope and limitations.
- Kept dynamic diary content database-driven; no fabricated journal entries were added.
- Retained existing page-specific layouts and localized page implementations.

## QA notes

- Source-level review is not a substitute for independent verification of every external repository or issuer record.
- The GitHub Actions workflow and screenshot evidence must be checked against the final commit SHA after the content changes; earlier successful checks do not validate later commits.
- Required visual matrix: Arabic and English × dark and light × 375px and 1440px, for Home, About, Skills, Projects, Labs, Research, Credentials, Diaries, and Contact.

## In-flow visual integration revision

The editorial layer is now rendered inside each page's existing primary content flow rather than as a sibling section after the page shell. Where a page has a contact/footer transition, the editorial chapter is positioned before that transition. It inherits the route's typography, content width, palette, and RTL/LTR direction; it no longer paints a separate full-width dark band.

The visual language is code-generated and intentionally explanatory:
- A distinct large SVG diagram is assigned to each section: product architecture (Home), learning timeline (About), capability network (Skills), delivery pipeline (Projects), experimental signal (Labs), evidence graph (Research), credential seal (Credentials), milestone timeline (Diaries), and collaboration hub (Contact).
- Every editorial block includes a compact SVG micro-diagram with five alternating visual grammars rather than a repeated decorative icon.
- CSS keyframe motion animates each diagram's paths, node pulse, orbit traces, and a section-specific code motif. Motion is disabled under `prefers-reduced-motion`.
- The editorial chapter is passed as a server-rendered child into each existing client page component and placed inside its existing `<main>` before the page footer, preserving the original page shell rather than creating a second layout.
- SVG and CSS are decorative only; the editorial text remains available as semantic HTML and does not depend on animation.
- The illustration system uses the existing M.GH.AL navy/gold identity in dark mode and navy/blue/amber treatment in light mode. No raster stock imagery or generated human portraits are introduced.

This is a presentation enhancement only. It adds no claims about project completion, certifications, research publication, measured performance, or independently verified outcomes.
