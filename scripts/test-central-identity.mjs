import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8');
const identity=read('../lib/identity.ts');
const schema=read('../lib/structured-data.ts');
const seo=read('../lib/seo.ts');
const home=read('../app/page.tsx');
const layout=read('../app/layout.tsx');
const about=read('../app/about/page.tsx');
const aboutExperience=read('../app/about/AboutExperience.tsx');
const editorialDepth=read('../app/components/SiteEditorialDepth.tsx');
const arCv=read('../public/resume.html');
const enCv=read('../public/en/resume.html');
const searchIndex=read('../public/assets/search-index.json');

for(const value of [
  'محمد غالب ناصر العصيمي',
  'محمد غالب العصيمي',
  'محمد العصيمي',
  'Mohammed Ghaleb Alaosimi',
  'Mohammed Alaosimi',
  'M.GH.AL'
]) assert.ok(identity.includes(value),'Canonical identity is missing alias: '+value);

assert.ok(identity.includes('Full-Stack Developer | Software Engineer | IT Student'),'The public role must remain accurate.');
for(const alias of ['محمد غالب ناصر العصيمي','محمد غالب العصيمي','محمد العصيمي','Mohammed Ghaleb Alaosimi','Mohammed Alaosimi','M.GH.AL']) assert.ok(searchIndex.includes(alias),'Public search index must include '+alias);
assert.ok(identity.includes('Information Technology'),'The academic field must remain Information Technology.');
assert.ok(identity.includes('Al-Manar College for Science and Technology'),'The canonical institution must be present.');
assert.ok(identity.includes('https://github.com/mghalaosimi-web'),'Official GitHub link must be centralized.');
assert.ok(identity.includes('https://orcid.org/0009-0000-6007-3170')&&identity.includes("orcid: '0009-0000-6007-3170'"),'ORCID URL and identifier must be centralized.');
assert.ok(schema.includes('canonicalIdentity.identifiers.orcid'),'Person JSON-LD must use the canonical ORCID identifier.');
assert.ok(schema.includes("import {canonicalIdentity} from './identity'"),'Person JSON-LD must consume the canonical identity module.');
assert.ok(layout.includes('metadataBase: new URL(canonicalIdentity.website)')&&layout.includes('canonicalIdentity.descriptions.ar')&&layout.includes('canonicalIdentity.alternateNames'),'Root metadata must use canonical website, description, and name variants.');
assert.ok(seo.includes('image=canonicalIdentity.portrait')&&seo.includes('canonicalIdentity.website'),'Localized social metadata must use canonical portrait and site origin.');
assert.ok(home.includes("import {canonicalIdentity} from '../lib/identity'"),'Homepage metadata must consume the canonical identity module.');
assert.ok(about.includes("import {canonicalIdentity} from '../../lib/identity'"),'About metadata must consume the canonical identity module.');
assert.ok(about.includes('description,canonicalIdentity.portrait'),'About social metadata must use the canonical portrait.');
assert.ok(aboutExperience.includes('/profile-gallery/mghal-official-portrait-2026.png'),'About page must display the approved official portrait.');
assert.ok(aboutExperience.includes('canonicalIdentity.names.ar')&&aboutExperience.includes('canonicalIdentity.names.en'),'About biography and headings must use canonical names.');
assert.ok(editorialDepth.includes('canonicalIdentity.names.ar')&&editorialDepth.includes('canonicalIdentity.names.en'),'Editorial profile copy must use canonical names.');
for(const [label,source] of [['Arabic CV',arCv],['English CV',enCv]]) {
  for(const alias of ['محمد غالب ناصر العصيمي','محمد غالب العصيمي','Mohammed Ghaleb Alaosimi','M.GH.AL']) {
    assert.ok(source.includes(alias),label+' structured identity must include '+alias);
  }
}
for(const [label,source] of [['Arabic CV',arCv],['English CV',enCv]]) {
  assert.ok(source.includes('Full-Stack Developer | Software Engineer | IT Student'),label+' Person JSON-LD must use the canonical role line.');
  for(const url of Object.values({github:'https://github.com/mghalaosimi-web',linkedin:'https://www.linkedin.com/in/mohammed-alaosimi-038155443/',orcid:'https://orcid.org/0009-0000-6007-3170',credly:'https://www.credly.com/users/mohammed-ghaleb-al-aosimi',instagram:'https://www.instagram.com/q_v94/',tiktok:'https://www.tiktok.com/@m.gh.al.2006'})) {
    assert.ok(source.includes(url),label+' Person JSON-LD must include '+url);
  }
}
assert.ok(arCv.includes('/profile-gallery/mghal-official-portrait-2026.png')&&enCv.includes('/profile-gallery/mghal-official-portrait-2026.png'),'Both CV editions must use the approved official portrait.');
assert.ok(!home.includes("href='/profile'")&&!about.includes("href='/profile'"),'The implementation must not introduce a /profile route.');

const metadataConsumers=[
  ['Photos','../app/photos/page.tsx'],
  ['Posts','../app/posts/page.tsx'],
  ['Diaries','../app/diaries/page.tsx'],
  ['Skills','../app/skills/page.tsx'],
  ['Projects','../app/projects/page.tsx'],
  ['Research','../app/research/page.tsx']
];
for(const [label,path] of metadataConsumers) {
 const source=read(path);
 assert.ok(source.includes("import {canonicalIdentity} from '../../lib/identity'"),label+' metadata must import the canonical identity source');
 assert.ok(source.includes('canonicalIdentity.names.en')&&source.includes('canonicalIdentity.names.arCommon'),label+' metadata must use canonical Arabic and English names');
}

const publicConsumers=[
  ['Arabic homepage','../app/page.tsx',"canonicalIdentity.links.github", "canonicalIdentity.links.linkedin", "canonicalIdentity.links.orcid", "canonicalIdentity.links.credly"],
  ['English homepage','../app/HomePageEnglish.tsx',"canonicalIdentity.links.github", "canonicalIdentity.links.linkedin", "canonicalIdentity.links.orcid", "canonicalIdentity.links.credly"],
  ['Arabic contact','../app/contact/page.tsx',"canonicalIdentity.links.github", "canonicalIdentity.links.linkedin", "canonicalIdentity.links.orcid", "canonicalIdentity.links.credly", "canonicalIdentity.links.instagram", "canonicalIdentity.links.tiktok"],
  ['English contact','../app/contact/ContactPageEnglish.tsx',"canonicalIdentity.links.github", "canonicalIdentity.links.linkedin", "canonicalIdentity.links.orcid", "canonicalIdentity.links.credly", "canonicalIdentity.links.instagram", "canonicalIdentity.links.tiktok"],
  ['Shared header','../app/components/SiteHeader.tsx',"canonicalIdentity.links.github"],
  ['Shared layout','../app/layout.tsx',"canonicalIdentity.links.github", "canonicalIdentity.links.orcid", "canonicalIdentity.links.linkedin"]
];
for(const [label,path,...markers] of publicConsumers) {
 const source=read(path);
 assert.ok(source.includes('canonicalIdentity'),label+' must import the canonical identity source');
 for(const marker of markers) assert.ok(source.includes(marker),label+' must use '+marker);
}


console.log('Central identity checks passed: canonical aliases, role, academic field, institution, public links, localized metadata, and CV identity markup.');
