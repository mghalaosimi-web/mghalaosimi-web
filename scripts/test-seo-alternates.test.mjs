import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {resolveLocalizedAlternates} from '../lib/seo-paths.mjs';

test('home page exposes clean Arabic and English canonicals',()=>{
 assert.deepEqual(resolveLocalizedAlternates('/','ar'),{canonical:'/',languages:{ar:'/',en:'/en','x-default':'/'}});
 assert.deepEqual(resolveLocalizedAlternates('/','en'),{canonical:'/en',languages:{ar:'/',en:'/en','x-default':'/'}});
});
test('primary React pages expose matching bilingual canonicals',()=>{
 const pairs=[['/about','/about','/en/about'],['/projects','/projects','/en/projects'],['/skills','/skills','/en/skills'],['/research','/research','/en/research'],['/contact','/contact','/en/contact'],['/labs','/labs','/en/labs'],['/credentials','/credentials','/en/credentials'],['/diaries','/diaries','/en/diaries']];
 for(const [path,ar,en] of pairs){
  assert.equal(resolveLocalizedAlternates(path,'ar').canonical,ar);
  assert.equal(resolveLocalizedAlternates(path,'en').canonical,en);
  assert.equal(resolveLocalizedAlternates(path,'ar').languages?.en,en);
  assert.equal(resolveLocalizedAlternates(path,'en').languages?.ar,ar);
 }
});
test('legacy static project pages use clean bilingual canonicals',()=>{
 const ar=resolveLocalizedAlternates('/projects/waynah/','ar');
 const en=resolveLocalizedAlternates('/projects/waynah?source=portfolio','en');
 assert.equal(ar.canonical,'/projects/waynah');
 assert.equal(en.canonical,'/en/projects/waynah');
 assert.equal(ar.languages?.en,en.canonical);
 assert.equal(en.languages?.ar,ar.canonical);
});
test('dynamic React project pages expose clean reciprocal bilingual alternates',()=>{
 const ar=resolveLocalizedAlternates('/projects/abdulmalik-erp','ar');
 const en=resolveLocalizedAlternates('/projects/abdulmalik-erp','en');
 assert.equal(ar.canonical,'/projects/abdulmalik-erp');
 assert.equal(en.canonical,'/en/projects/abdulmalik-erp');
 assert.equal(ar.languages?.en,en.canonical);
 assert.equal(en.languages?.ar,ar.canonical);
});
test('legacy static pages expose reciprocal clean locale alternates',()=>{
 const slugs=['achievements','education','knowledge','resume','showcase'];
 for(const slug of slugs){
  const ar=resolveLocalizedAlternates('/'+slug,'ar');
  const en=resolveLocalizedAlternates('/'+slug,'en');
  assert.equal(ar.canonical,'/'+slug);
  assert.equal(en.canonical,'/en/'+slug);
  assert.equal(ar.languages?.en,en.canonical);
  assert.equal(en.languages?.ar,ar.canonical);
  assert.equal(en.languages?.['x-default'],ar.canonical);
 }
});
test('legacy profile URLs are no longer treated as standalone localized profile pages',()=>{
 const middleware=readFileSync(new URL('../middleware.ts',import.meta.url),'utf8');
 assert.ok(middleware.includes("'/profile'"));
 assert.ok(middleware.includes("'/en/profile'"));
 assert.doesNotMatch(middleware,/LEGACY_STATIC_PAGE_SLUGS=new Set\(\[[^\]]*'profile'/s);
});
test('unmapped routes are normalized',()=>{
 assert.deepEqual(resolveLocalizedAlternates('/unknown/route/','en'),{canonical:'/en/unknown/route'});
 assert.equal(resolveLocalizedAlternates('projects/waynah//?q=1','ar').canonical,'/projects/waynah');
});
test('English static project URLs keep their locale prefix without cookie-based internal rewrite',()=>{
 const middleware=readFileSync(new URL('../middleware.ts',import.meta.url),'utf8');
 assert.ok(!middleware.includes('NextResponse.rewrite(destination,'),'Static-First /en/* routes must serve explicit app/en/* pages instead of rewriting.');
 assert.ok(middleware.includes("pathname.startsWith('/en/')"));
 assert.doesNotMatch(middleware,/request\.cookies\.set\('portfolio-locale','en'\)/);
 assert.doesNotMatch(middleware,/setEnglishLocale\(/);
});

test('static homepage HTML declares the Cloudflare origin consistently',()=>{
 const ar=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
 const en=readFileSync(new URL('../public/en/index.html',import.meta.url),'utf8');
 for(const [html,canonical] of [[ar,'https://mghalaosimi.pages.dev/'],[en,'https://mghalaosimi.pages.dev/en']]){
  assert.ok(html.includes('<link rel="canonical" href="'+canonical+'">'));
  assert.ok(html.includes('https://mghalaosimi.pages.dev'));
  assert.ok(!html.includes('mghalaosimi-web.vercel.app'));
  assert.ok(!html.includes('mghal.vercel.app'));
 }
});

test('all English legacy static project pages are preserved as English HTML routes',()=>{
 const slugs=['waynah','yemen-ai','mghal-content-os','manar-schedule-system','ciphersphere','focusflow','mghal-official-website','almanar-schedule-system'];
 for(const slug of slugs){
  const html=readFileSync(new URL('../public/en/projects/'+slug+'/index.html',import.meta.url),'utf8');
  assert.match(html,/<html lang=['"]en['"]/i,'wrong document language for '+slug);
  assert.ok(html.includes('https://mghalaosimi.pages.dev/en/projects/'+slug),'wrong English canonical for '+slug);
 }
});



test('photo gallery serves locale-specific metadata and server-rendered copy',()=>{
 const source=readFileSync(new URL('../app/photos/PhotosPageView.tsx',import.meta.url),'utf8');
 assert.ok(source.includes("localizedAlternates('/photos', locale)"));
 assert.ok(!source.includes('cookies()'),'Static-First PhotosPageView must not read cookies()');
 assert.ok(source.includes('Mohammed Ghaleb Alaosimi — Photo Gallery'));
 assert.ok(source.includes('معرض صور محمد غالب العصيمي'));
 assert.ok(source.includes('altEn:'));
 assert.ok(source.includes('altAr:'));
});

test('page titles do not duplicate the shared M.GH.AL suffix',()=>{
 const files=['../app/skills/SkillsPageView.tsx','../app/research/ResearchPageView.tsx','../app/credentials/CredentialsPageView.tsx','../app/photos/PhotosPageView.tsx'];
 const institutions=readFileSync(new URL('../app/institutions/InstitutionsPageView.tsx',import.meta.url),'utf8');
 const posts=readFileSync(new URL('../app/posts/PostsPageView.tsx',import.meta.url),'utf8');
 assert.ok(institutions.includes("const title = en ? 'Educational Institutions' : 'المؤسسات التعليمية';"),'institutions metadata must rely on the root title template exactly once');
 assert.ok(posts.includes('alternates: localizedAlternates(path, locale)'), 'posts metadata must rely on the root title template exactly once');
 for(const file of files){
  const source=readFileSync(new URL(file,import.meta.url),'utf8');
  assert.doesNotMatch(source,/title\s*:\s*['"][^'"]*\|\s*M\.GH\.AL['"]/,'page metadata must not repeat the root title suffix: '+file);
 }
});

test('projects and credentials pages provide page-specific Open Graph and Twitter metadata',()=>{
 const project=readFileSync(new URL('../app/projects/ProjectsPageView.tsx',import.meta.url),'utf8');
 const credentials=readFileSync(new URL('../app/credentials/CredentialsPageView.tsx',import.meta.url),'utf8');
 for(const source of [project,credentials]){
  assert.match(source,/openGraph:\s*\{/);
  assert.match(source,/url:\s*canonical/);
  assert.match(source,/title,\s*description/);
  assert.match(source,/twitter:\s*\{/);
  assert.match(source,/card:\s*'summary_large_image'/);
 }
});


test('global footer exposes locale-correct photo gallery routes for crawl discovery',()=>{
 const layout=readFileSync(new URL('../app/components/PublicDocument.tsx',import.meta.url),'utf8');
 assert.ok(layout.includes('<a href={`${prefix}/photos`}>{isEn ? \'Photo Gallery\' : \'معرض الصور\'}</a>'));
});

test('Arabic and English project center exposes crawlable localized project detail links',()=>{
 const ar=readFileSync(new URL('../app/projects/ProjectsPageArabic.tsx',import.meta.url),'utf8');
 const en=readFileSync(new URL('../app/projects/ProjectsExplorerEnglish.tsx',import.meta.url),'utf8');
 const shared=readFileSync(new URL('../app/projects/ProjectsCenterV2.tsx',import.meta.url),'utf8');
 assert.ok(ar.includes('locale="ar"'));
 assert.ok(en.includes('locale="en"')&&en.includes('detailBase="/en/projects/"'));
 assert.ok(shared.includes('href={projectPath(p.slug)}'));
 assert.ok(shared.includes('Link className="p2-featured-visual"'));
 assert.ok(shared.includes('className="p2-project-card"'));
 assert.ok(shared.includes('aria-pressed={likes.includes(p.slug)}'));
 assert.ok(shared.includes('aria-pressed={saved.includes(p.slug)}'));
 assert.doesNotMatch(shared,/aria-haspopup="dialog"|role="dialog"/);
 assert.ok(shared.includes('id="p2-library"'));
});

test('semantic project archive cards retain locale-aware alignment and neutral card cursor',()=>{
 const styles=readFileSync(new URL('../app/projects/projects.css',import.meta.url),'utf8');
 const ruleStart=styles.lastIndexOf('.portfolio-project-card{');
 const finalRule=styles.slice(ruleStart,styles.indexOf('}',ruleStart)+1);
 assert.ok(finalRule.includes('text-align:start')&&finalRule.includes('cursor:default'));
});


test('organization directory metadata uses the shared bilingual canonical resolver',()=>{
 const source=readFileSync(new URL('../app/organizations/OrganizationsPageView.tsx',import.meta.url),'utf8');
 assert.ok(source.includes("localizedAlternates('/organizations', locale)") || source.includes("localizedAlternates('/organizations', isEn ? 'en' : 'ar')"));
 for(const locale of ['ar','en']){
  const result=resolveLocalizedAlternates('/organizations',locale);
  assert.equal(result.canonical,locale==='en'?'/en/organizations':'/organizations');
  assert.equal(result.languages?.ar,'/organizations');
  assert.equal(result.languages?.en,'/en/organizations');
  assert.equal(result.languages?.['x-default'],'/organizations');
 }
});

test('organization detail metadata uses the shared bilingual canonical resolver and known slugs',()=>{
 const source=readFileSync(new URL('../app/organizations/[slug]/OrganizationDetailView.tsx',import.meta.url),'utf8');
 const data=readFileSync(new URL('../data/organizations.ts',import.meta.url),'utf8');
 assert.ok(source.includes("localizedAlternates('/organizations/' + slug, locale)") || source.includes("localizedAlternates('/organizations/' + slug, isEn ? 'en' : 'ar')"));
 for(const slug of ['alaosimi-business-systems','alaosimi-education-technology']){
  assert.ok(data.includes("slug: '"+slug+"'"),'missing organization data slug '+slug);
  const ar=resolveLocalizedAlternates('/organizations/'+slug,'ar');
  const en=resolveLocalizedAlternates('/organizations/'+slug,'en');
  assert.equal(ar.canonical,'/organizations/'+slug);
  assert.equal(en.canonical,'/en/organizations/'+slug);
  assert.equal(ar.languages?.en,en.canonical);
  assert.equal(en.languages?.ar,ar.canonical);
  assert.equal(ar.languages?.['x-default'],ar.canonical);
 }
});


test('retired profile URLs canonicalize to the official localized homepage',()=>{
 assert.deepEqual(resolveLocalizedAlternates('/profile','ar'),{canonical:'/'});
 assert.deepEqual(resolveLocalizedAlternates('/profile','en'),{canonical:'/en'});
});

test('legacy HTML entry points have explicit permanent redirects to clean canonical routes',()=>{
 const config=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));
 const redirects=new Map(config.redirects.map(rule=>[rule.source,rule]));
 for(const [source,destination] of [
  ['/skills.html','/skills'],['/contact.html','/contact'],['/education.html','/education'],
  ['/en/skills.html','/en/skills'],['/en/contact.html','/en/contact'],['/en/education.html','/en/education'],
  ['/profile','/'],['/profile.html','/'],['/en/profile','/en'],['/en/profile.html','/en']
 ]){
  assert.equal(redirects.get(source)?.destination,destination,'incorrect redirect for '+source);
  assert.equal(redirects.get(source)?.statusCode,301,'redirect must be permanent for '+source);
 }
});

test('institutions directory exposes reciprocal Arabic and English canonical metadata',()=>{
 const source=readFileSync(new URL('../app/institutions/InstitutionsPageView.tsx',import.meta.url),'utf8');
 assert.ok(source.includes("const title = en ? 'Educational Institutions' : 'المؤسسات التعليمية'"));
 assert.ok(source.includes("localizedAlternates('/institutions', locale)") || source.includes("localizedAlternates('/institutions', en ? 'en' : 'ar')"));
 const ar=resolveLocalizedAlternates('/institutions','ar');
 const en=resolveLocalizedAlternates('/institutions','en');
 assert.equal(ar.canonical,'/institutions');
 assert.equal(en.canonical,'/en/institutions');
 assert.equal(ar.languages?.en,en.canonical);
 assert.equal(en.languages?.ar,ar.canonical);
 assert.equal(en.languages?.['x-default'],ar.canonical);
});

test('credential detail routes canonicalize to the single credentials archive in both locales',()=>{
 const credentials=readFileSync(new URL('../app/credentials/CredentialDetailView.tsx',import.meta.url),'utf8');
 const legacy=readFileSync(new URL('../app/(ar)/certificates/[slug]/page.tsx',import.meta.url),'utf8');
 assert.ok(credentials.includes('const canonicalPath = `/credentials/${entry.slug}`;') && credentials.includes('localizedAlternates(canonicalPath, locale)'), 'credential detail must canonicalize to /credentials/${slug} with active locale');
 assert.ok(legacy.includes("redirect(") || legacy.includes("CredentialDetailView") || legacy.includes("canonicalPath"), 'legacy /certificates/[slug] must redirect or reuse canonical credential detail view');
 for(const slug of ['cisco-introduction-to-cybersecurity','openjs-nodejs-services-development']){
  const ar=resolveLocalizedAlternates('/credentials/'+slug,'ar');
  const en=resolveLocalizedAlternates('/certificates/'+slug,'en');
  assert.equal(ar.canonical,'/credentials/'+slug);
  assert.equal(en.canonical,'/en/credentials/'+slug);
  assert.equal(ar.languages?.en,en.canonical);
  assert.equal(en.languages?.ar,ar.canonical);
  assert.equal(ar.languages?.['x-default'],ar.canonical);
 }
});

test('Posts and independent EduNivora have reciprocal localized canonical routes',()=>{
 for(const path of ['/posts','/edunivora']){
  const ar=resolveLocalizedAlternates(path,'ar'),en=resolveLocalizedAlternates(path,'en');
  assert.equal(ar.canonical,path);
  assert.equal(en.canonical,'/en'+path);
  assert.equal(ar.languages?.en,en.canonical);
  assert.equal(en.languages?.ar,ar.canonical);
  assert.equal(ar.languages?.['x-default'],ar.canonical);
 }
});
