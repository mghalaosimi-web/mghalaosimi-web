import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=(path)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const contract=read('docs/PUBLIC_PAGE_TEMPLATE_MAP.md');
const layout=read('app/components/PublicDocument.tsx');
const routes=[
 ['app/HomePageArabic.tsx','homepage'],
 ['app/about/AboutPageView.tsx','profile'],
 ['app/skills/SkillsPageView.tsx','skills'],
 ['app/projects/ProjectsPageView.tsx','projects'],
 ['app/projects/[slug]/ProjectDetailView.tsx','project detail'],
 ['app/labs/LabsPageView.tsx','labs'],
 ['app/research/ResearchPageView.tsx','research'],
 ['app/posts/PostsPageView.tsx','posts'],
 ['app/posts/PostDetailView.tsx','post detail'],
 ['app/diaries/DiariesPageView.tsx','diaries'],
 ['app/(ar)/diaries/[slug]/page.tsx','diary detail'],
 ['app/credentials/CredentialsPageView.tsx','credentials'],
 ['app/credentials/CredentialDetailView.tsx','credential detail'],
 ['app/photos/PhotosPageView.tsx','photos'],
 ['app/contact/ContactPageView.tsx','contact'],
 ['app/organizations/OrganizationsPageView.tsx','organizations'],
 ['app/institutions/InstitutionsPageView.tsx','institutions'],
 ['app/edunivora/EduNivoraPageView.tsx','independent initiative'],
];
for(const [path,label] of routes){const source=read(path);assert.ok(source.includes('export default'),label+' must have a route composition owner');}
for(const section of ['## Shared shell','## Exceptions and rules','Project detail','Publication archive/detail','Credential archive/detail','Institutions / independent initiative'])assert.ok(contract.includes(section),'Missing template map section '+section);
for(const component of ['SiteHeader','SiteExperience','MobileBottomNav'])assert.ok(layout.includes(component),'Global shell missing '+component);
console.log('Public page template map passed: all page archetypes have route owners and shared-shell boundaries.');
