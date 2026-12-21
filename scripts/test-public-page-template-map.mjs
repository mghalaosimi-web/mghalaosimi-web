import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=(path)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const contract=read('docs/PUBLIC_PAGE_TEMPLATE_MAP.md');
const layout=read('app/layout.tsx');
const routes=[
 ['app/page.tsx','homepage'],
 ['app/about/page.tsx','profile'],
 ['app/skills/page.tsx','skills'],
 ['app/projects/page.tsx','projects'],
 ['app/projects/[slug]/page.tsx','project detail'],
 ['app/labs/page.tsx','labs'],
 ['app/research/page.tsx','research'],
 ['app/posts/page.tsx','posts'],
 ['app/posts/[slug]/page.tsx','post detail'],
 ['app/diaries/page.tsx','diaries'],
 ['app/diaries/[slug]/page.tsx','diary detail'],
 ['app/credentials/page.tsx','credentials'],
 ['app/credentials/[slug]/page.tsx','credential detail'],
 ['app/photos/page.tsx','photos'],
 ['app/contact/page.tsx','contact'],
 ['app/organizations/page.tsx','organizations'],
 ['app/institutions/page.tsx','institutions'],
 ['app/edunivora/page.tsx','independent initiative'],
];
for(const [path,label] of routes){const source=read(path);assert.ok(source.includes('export default'),label+' must have a route composition owner');}
for(const section of ['## Shared shell','## Exceptions and rules','Project detail','Publication archive/detail','Credential archive/detail','Institutions / independent initiative'])assert.ok(contract.includes(section),'Missing template map section '+section);
for(const component of ['SiteHeader','SiteExperience','MobileBottomNav'])assert.ok(layout.includes(component),'Global shell missing '+component);
console.log('Public page template map passed: all page archetypes have route owners and shared-shell boundaries.');
