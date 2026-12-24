import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const layout=readFileSync(new URL('../app/layout.tsx',import.meta.url),'utf8');
const schema=readFileSync(new URL('../lib/structured-data.ts',import.meta.url),'utf8');
const seo=readFileSync(new URL('../lib/seo.ts',import.meta.url),'utf8');

assert.match(layout,/import \{siteJsonLd\} from '\.\.\/lib\/structured-data'/,'The shared Next.js shell must import the site JSON-LD graph.');
assert.match(layout,/type="application\/ld\+json"/,'The shared shell must emit structured data as JSON-LD.');
assert.match(layout,/JSON\.stringify\(siteJsonLd\(isEn\?'en':'ar'\)\)/,'The JSON-LD graph must be serialized with the active locale.');
assert.ok(layout.includes('replace(/</g'),'JSON-LD serialization must escape less-than characters.');

for(const marker of [
  "'@type':'Person'","'@type':'ProfilePage'","'@type':'WebSite'",
  "name:'محمد غالب ناصر العصيمي'","'محمد غالب العصيمي'","'محمد غالب ناصر العصيمي'",
  "'محمد العصيمي'","'Mohammed Ghaleb Alaosimi'","'Mohammed Alaosimi'","'M.GH.AL'",
  "jobTitle:'Full-Stack Developer | Software Engineer | IT Student'",
  "mainEntity:{'@id':personId}","sameAs:[","knowsAbout:[","'@id':personId","publisher:{'@id':personId}"
]) assert.ok(schema.includes(marker),'Missing or incorrect structured-data field: '+marker);

assert.ok(schema.includes("const siteUrl='https://mghalaosimi-web.vercel.app'")&&schema.includes("const personId=siteUrl+'/#person'"),'Person @id must be built from the canonical site origin.');
assert.ok(schema.includes("locale==='en'?'/en/about':'/about'"),'Localized ProfilePage JSON-LD must point to the About route for each language.');
assert.ok(schema.includes("name:'محمد غالب ناصر العصيمي'"),'The canonical Person name must be the complete Arabic identity.');
assert.ok(schema.includes("image:siteUrl+'/profile-gallery/mghal-official-portrait-2026.png'"),'Person schema must point to the newly approved official profile portrait.');
assert.ok(schema.includes('https://orcid.org/0009-0000-6007-3170'),'The academic identifier must be linked in sameAs.');
assert.ok(schema.includes('https://github.com/mghalaosimi-web'),'The official GitHub organization must be linked in sameAs.');
assert.ok(schema.includes('Al-Manar College for Science and Technology'),'The confirmed academic affiliation must be represented accurately.');
assert.ok(layout.includes("images: [{url:profilePortrait,alt:"),'Root Open Graph preview must use the authentic portrait.');
assert.ok(layout.includes("images: [profilePortrait]"),'Root Twitter preview must use the authentic portrait.');
assert.ok(seo.includes("image='/profile-gallery/mghal-official-portrait-2026.png'"),'Localized social previews must default to the newly approved official portrait.');

const homeAr=readFileSync(new URL('../app/page.tsx',import.meta.url),'utf8');
const homeEn=readFileSync(new URL('../app/HomePageEnglish.tsx',import.meta.url),'utf8');
const designTokens=readFileSync(new URL('../public/assets/design-tokens.css',import.meta.url),'utf8');
const sharedStyles=readFileSync(new URL('../app/mghal-portfolio.css',import.meta.url),'utf8');
const homeStyles=readFileSync(new URL('../app/home.css',import.meta.url),'utf8');
const profileImage=readFileSync(new URL('../public/profile-gallery/mghal-cultural-portrait-2026.png',import.meta.url));
const isPng=profileImage[0]===0x89 && profileImage[1]===0x50 && profileImage[2]===0x4e && profileImage[3]===0x47;
const isJpeg=profileImage[0]===0xff && profileImage[1]===0xd8 && profileImage[2]===0xff;
assert.ok(profileImage.length>10000 && (isPng || isJpeg),'The legacy profile image must exist and contain valid PNG or JPEG bytes.');
assert.ok(homeAr.includes('src="/profile-gallery/mghal-official-portrait-2026.png"') && homeEn.includes('/profile-gallery/mghal-official-portrait-2026.png'),'Both homepages must use the newly approved official portrait.');
assert.ok(homeAr.includes('محمد غالب ناصر <span>العصيمي</span>'),'The Arabic homepage heading must use the full canonical name.');
assert.ok(homeEn.includes('Mohammed Ghaleb <span>Alaosimi</span>'),'The English homepage heading must use the canonical English name.');
for(const [source,label] of [[homeAr,'Arabic'],[homeEn,'English']]){
  assert.ok(source.includes("featured=['waynah','mghal-digital-os','alnasr-supermarket-erp']"),label+' homepage must use the three reviewed featured projects.');
  for(const marker of ['hv-biography','hv-work','hv-disciplines','hv-capabilities','hv-credentials','HomeDiarySections','SiteEditorialDepth']){
    assert.ok(source.includes(marker),label+' homepage is missing '+marker+'.');
  }
}
assert.ok(homeAr.includes('{project.status}'),'Arabic featured project cards must show their documented lifecycle status.');
assert.ok(homeEn.includes('{project.statusEn}'),'English featured project cards must show their documented lifecycle status.');
assert.ok(homeAr.indexOf('className="hv-work"')<homeAr.indexOf('className="hv-disciplines"'),'Selected work must precede areas of focus on the Arabic homepage.');
assert.ok(homeEn.indexOf('className="hv-work"')<homeEn.indexOf('className="hv-disciplines"'),'Selected work must precede areas of focus on the English homepage.');
assert.ok(homeAr.indexOf('<HomeDiarySections locale="ar" />')>homeAr.indexOf('className="hv-credentials"'),'Arabic diary stream must follow the profile and credentials summary.');
assert.ok(homeEn.indexOf('<HomeDiarySections locale="en" />')>homeEn.indexOf('className="hv-credentials"'),'English diary stream must follow the profile and credentials summary.');
assert.ok(designTokens.includes('--mghal-brand-navy: #0B1220;') && designTokens.includes('--mghal-brand-gold: #D4AF37;'),'Dark brand tokens must use the approved navy and gold.');
for(const color of ['--mghal-brand-navy:#0F2958','--mghal-brand-blue:#1E3A8A','--mghal-brand-gold:#E5850A']){
  assert.ok(sharedStyles.includes(color),'Light theme must preserve approved brand token '+color);
}
assert.ok(homeStyles.includes('hv-project-status') && homeStyles.includes('max-width:640px'),'Homepage must style project status and include a mobile layout breakpoint.');
const preserved=['about/page.tsx','skills/page.tsx','projects/page.tsx','labs/page.tsx','research/page.tsx','certificates/page.tsx','photos/page.tsx','contact/page.tsx','diaries/page.tsx'];
for(const route of preserved)assert.ok(existsSync(new URL('../app/'+route,import.meta.url)),'Protected route must remain present: '+route);

console.log('Structured-data tests passed: unified Person/ProfilePage/WebSite graph, name variants, verified profiles, academic affiliation, and authentic portrait previews.');

const projectDetail=readFileSync(new URL('../app/projects/[slug]/page.tsx',import.meta.url),'utf8');
const projectStyles=readFileSync(new URL('../app/projects/projects-v2.css',import.meta.url),'utf8');
assert.ok(projectDetail.includes("'@type':'BreadcrumbList'"),'Project detail JSON-LD must expose a named BreadcrumbList.');
assert.ok(projectDetail.includes("'name':en?'Home':'الرئيسية'") || projectDetail.includes("'name':en?'Home':'الرئيسية'") || projectDetail.includes("name':en?'Home':'الرئيسية'"),'Project breadcrumb must name the localized home item.');
assert.ok(projectDetail.includes('className="p2-breadcrumbs"') && projectDetail.includes('aria-current="page"'),'Project detail must render the breadcrumb represented by structured data.');
assert.ok(projectDetail.includes("const projectPath=(en?'/en':'')+'/projects/'+p.slug"),'Project structured data must use the localized canonical project URL.');
assert.ok(projectStyles.includes('.p2-detail .p2-breadcrumbs'),'Project breadcrumbs must have responsive site styling.');
