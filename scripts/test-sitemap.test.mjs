import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
const robots=readFileSync(new URL('../public/robots.txt',import.meta.url),'utf8');
const rootSitemap=readFileSync(new URL('../sitemap.xml',import.meta.url),'utf8');
const dynamicSitemapRoute=readFileSync(new URL('../app/public-sitemap.xml/route.ts',import.meta.url),'utf8');
const base='https://mghalaosimi-web.vercel.app';
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
const locations=new Set(urls);
const all=["waynah","debwan-live","yemen-ai","mghal-content-os","humanity-system","mghal-digital-os","nasr-market-pro","focusflow","mghal-digital-automation","fixtrack","abdulmalik-store-pro","abdulmalik-store-management","alnasr-supermarket-erp","procurax-enterprise","almanar-college-portal","yemen-universities-student-system","campusos","ciphersphere","academicos"];
test('sitemap structure and copies are valid',()=>{
 assert.match(sitemap,/xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
 assert.match(sitemap,/xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
 assert.ok(sitemap.startsWith('<?xml'));
 assert.ok(sitemap.includes('</urlset>'));
 assert.equal(rootSitemap,sitemap);
});
test('only clean current React routes are listed',()=>{
 for(const path of ['/','/en','/about','/en/about','/projects','/en/projects','/skills','/en/skills','/research','/en/research','/contact','/en/contact','/labs','/en/labs','/credentials','/en/credentials','/diaries','/en/diaries']) assert.ok(locations.has(base+path),'missing '+path);
 assert.ok(!sitemap.includes('.html'));
 assert.ok(!sitemap.includes('mghal.vercel.app'));
});
test('all 19 public projects are listed in the correct route form',()=>{
 for(const slug of all){
  const suffix='';
  assert.ok(locations.has(base+'/projects/'+slug+suffix),'missing Arabic project '+slug);
  assert.ok(locations.has(base+'/en/projects/'+slug+suffix),'missing English project '+slug);
 }
});
test('all 19 project locale pairs expose reciprocal hreflang links',()=>{
 for(const slug of all){
  const suffix='';
  const ar=base+'/projects/'+slug+suffix,en=base+'/en/projects/'+slug+suffix;
  assert.ok(sitemap.includes('hreflang="ar" href="'+ar+'"'),'missing Arabic hreflang '+slug);
  assert.ok(sitemap.includes('hreflang="en" href="'+en+'"'),'missing English hreflang '+slug);
  assert.ok(sitemap.includes('hreflang="x-default" href="'+ar+'"'),'missing x-default hreflang '+slug);
 }
});
test('legacy static profile pages are listed as clean bilingual URL pairs',()=>{
 for(const slug of ['achievements','education','knowledge','resume','showcase']){
  const ar=base+'/'+slug,en=base+'/en/'+slug;
  assert.ok(locations.has(ar),'missing '+ar);
  assert.ok(locations.has(en),'missing '+en);
  assert.ok(sitemap.includes('hreflang="ar" href="'+ar+'"'));
  assert.ok(sitemap.includes('hreflang="en" href="'+en+'"'));
  assert.ok(sitemap.includes('hreflang="x-default" href="'+ar+'"'));
 }
});
test('URLs are unique and use the official host',()=>{
 assert.equal(urls.length,locations.size);
 assert.ok(urls.every(url=>url.startsWith(base+'/')));
 assert.ok(urls.every(url=>!url.endsWith('.html')));
});
test('robots references the official sitemap',()=>assert.ok(robots.includes('Sitemap: '+base+'/sitemap.xml')));


test('photo gallery routes expose exactly the nine curated gallery images',()=>{
 for(const path of ['/photos','/en/photos']) assert.ok(locations.has(base+path),'missing '+path);
 const gallery=['mghal-eid-portrait-2026.png','mghal-cultural-portrait-2026.png','mghal-official-portrait-2026.png','mghal-with-companion-2026.jpg','mghal-professional-poster-01.png','mghal-brand-visual-01.png','mghal-brand-portrait-visual.png','mghal-reading-portrait-2026.jpg','mghal-photo-2026-07-28-b.jpg'];
 for(const image of gallery) assert.ok(sitemap.includes(base+'/profile-gallery/'+image),'missing gallery image '+image);
 for(const image of ['mghal-professional-poster-02.png','mghal-brand-visual-02.png','mghal-photo-2026-07-22.jpg','mghal-photo-2026-07-28-a.jpg']) assert.ok(!sitemap.includes(base+'/profile-gallery/'+image),'stale gallery image must not be advertised: '+image);
 assert.equal(rootSitemap,sitemap);
});


const seoRefreshedPaths = [
  '/', '/en',
  '/about', '/en/about',
  '/projects', '/en/projects',
  '/skills', '/en/skills',
  '/research', '/en/research',
  '/contact', '/en/contact',
  '/labs', '/en/labs',
  '/credentials', '/en/credentials',
  '/photos', '/en/photos', '/diaries', '/en/diaries',
  ...all.flatMap(slug => ['/projects/' + slug, '/en/projects/' + slug]),
];
const projectRefreshPaths = all.flatMap(slug => ['/projects/' + slug, '/en/projects/' + slug]);
const nov24RefreshedPaths = [
  '/about', '/en/about',
  '/credentials', '/en/credentials',
];
const identityRefreshedPaths = ['/', '/en'];
const nov19RefreshedPaths = seoRefreshedPaths.filter(path => !nov24RefreshedPaths.includes(path) && !identityRefreshedPaths.includes(path) && !projectRefreshPaths.includes(path) && !['/diaries','/en/diaries','/','/en','/contact','/en/contact','/photos','/en/photos'].includes(path));
const sitemapLastmodByUrl = new Map(
  [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const block = match[1];
    const url = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    return [url, lastmod];
  }),
);
test('all current GitHub project routes carry the 2026-12-13 inventory review date', () => {
 for (const path of projectRefreshPaths) assert.equal(sitemapLastmodByUrl.get(base + path), '2026-12-13', 'stale project inventory date: ' + path);
});
test('education routes carry the 2026-12-13 redesign date', () => {
 for (const path of ['/education','/en/education']) assert.equal(sitemapLastmodByUrl.get(base + path), '2026-12-13', 'stale education route date: ' + path);
});
test('daily diary routes retain their 2026-12-03 review date', () => {
 for (const path of ['/diaries','/en/diaries']) assert.equal(sitemapLastmodByUrl.get(base + path), '2026-12-03', 'stale diary route date: ' + path);
});
test('sitemap lastmod reflects the 2026-11-19 SEO metadata updates for unchanged routes', () => {
  for (const path of nov19RefreshedPaths) {
    const url = base + path;
    assert.equal(
      sitemapLastmodByUrl.get(url),
      '2026-11-19',
      'stale lastmod for route updated on 2026-11-19: ' + url,
    );
  }
});


test('the official profile lives at the homepage; legacy profile URLs are excluded',()=>{
 assert.ok(!locations.has(base+'/profile'));
 assert.ok(!locations.has(base+'/en/profile'));
 assert.doesNotMatch(sitemap,/<loc>https:\/\/mghalaosimi-web\.vercel\.app\/(?:en\/)?profile<\/loc>/);
});

test('homepage lastmod reflects the verified 2026-12-14 identity metadata update',()=>{
 for(const path of identityRefreshedPaths){
  assert.equal(sitemapLastmodByUrl.get(base+path),'2026-12-14','stale identity lastmod: '+path);
 }
});

test('sitemap lastmod reflects the 2026-11-24 Phase 1 content and structured-data updates', () => {
  for (const path of nov24RefreshedPaths) {
    const url = base + path;
    assert.equal(
      sitemapLastmodByUrl.get(url),
      '2026-11-24',
      'stale lastmod for route updated on 2026-11-24: ' + url,
    );
  }
});

test('daily diaries route is present as a bilingual canonical pair',()=>{
 const ar=base+'/diaries',en=base+'/en/diaries';
 assert.ok(locations.has(ar),'missing '+ar);
 assert.ok(locations.has(en),'missing '+en);
 for(const [lang,url] of [['ar',ar],['en',en],['x-default',ar]]){
  assert.ok(sitemap.includes('hreflang="'+lang+'" href="'+url+'"'),'missing '+lang+' diary alternate');
 }
});


test('EduNivora institutional page is included in the bilingual sitemap', () => {
 const ar=base+'/edunivora', en=base+'/en/edunivora';
 assert.ok(locations.has(ar),'missing canonical EduNivora Arabic profile');
 assert.ok(locations.has(en),'missing canonical EduNivora English profile');
 assert.ok(sitemap.includes('hreflang=\"ar\" href=\"'+ar+'\"'));
 assert.ok(sitemap.includes('hreflang=\"en\" href=\"'+en+'\"'));
 assert.ok(sitemap.includes('hreflang=\"x-default\" href=\"'+ar+'\"'));
});

test('organization directory and both organization profiles are included in the bilingual sitemap', () => {
  const organizationPaths = [
    '/organizations',
    '/organizations/alaosimi-business-systems',
    '/organizations/alaosimi-education-technology',
  ];
  for (const path of organizationPaths) {
    const ar = base + path;
    const en = base + '/en' + path;
    assert.ok(locations.has(ar), 'missing Arabic organization route ' + path);
    assert.ok(locations.has(en), 'missing English organization route ' + path);
    for (const [route, language, href] of [
      [ar, 'ar', ar],
      [ar, 'en', en],
      [ar, 'x-default', ar],
      [en, 'ar', ar],
      [en, 'en', en],
      [en, 'x-default', ar],
    ]) {
      const block = sitemap.split('<url>').find((entry) => entry.includes('<loc>' + route + '</loc>')) || '';
      assert.ok(block.includes('hreflang="' + language + '" href="' + href + '"'),
        'missing ' + language + ' alternate for ' + route);
    }
    assert.equal(sitemapLastmodByUrl.get(ar), '2026-12-13');
    assert.equal(sitemapLastmodByUrl.get(en), '2026-12-13');
  }
});

test('present lastmod values are valid calendar dates and never lie in the future', () => {
  for (const [url, value] of sitemapLastmodByUrl) {
    // Sitemap protocol permits lastmod to be omitted; validate every value that is supplied.
    if (value == null) continue;
    assert.equal(value.length, 10, 'invalid lastmod length for ' + url);
    assert.equal(value[4], '-', 'invalid lastmod separator for ' + url);
    assert.equal(value[7], '-', 'invalid lastmod separator for ' + url);
    const date = new Date(value + 'T00:00:00.000Z');
    assert.ok(Number.isFinite(date.getTime()), 'unparseable lastmod for ' + url);
    assert.equal(date.toISOString().slice(0, 10), value, 'non-calendar lastmod for ' + url);
    assert.ok(date.getTime() <= Date.now(), 'future lastmod for ' + url);
  }
});

test('homepage and contact lastmod reflect their verified 2026-12-14 content updates', () => {
  for (const path of ['/', '/en', '/contact', '/en/contact']) {
    assert.equal(sitemapLastmodByUrl.get(base + path), '2026-12-14', 'stale lastmod for ' + path);
  }
});


test('redirect-only certificates index is excluded from sitemap', () => {
  assert.ok(!locations.has(base + '/certificates'));
});


test('photo gallery lastmod reflects the verified 2026-12-16 gallery update',()=>{
 for(const path of ['/photos','/en/photos']) assert.equal(sitemapLastmodByUrl.get(base+path),'2026-12-16','stale photo gallery lastmod: '+path);
});


test('dynamic sitemap dependency failures return a retryable non-cacheable 503 instead of empty XML',()=>{
 assert.ok(dynamicSitemapRoute.includes('if (entries.unavailable)'));
 assert.ok(dynamicSitemapRoute.includes('status: 503'));
 assert.ok(dynamicSitemapRoute.includes('"Cache-Control": "no-store"'));
 assert.ok(dynamicSitemapRoute.includes('"Retry-After": "300"'));
});

test('institutions, independent EduNivora and Posts archives use clean bilingual canonical sitemap entries',()=>{
 for(const path of ['/institutions','/edunivora','/posts']){
  const ar=base+path,en=base+'/en'+path;
  assert.ok(locations.has(ar),'missing '+ar);
  assert.ok(locations.has(en),'missing '+en);
  for(const [lang,url] of [['ar',ar],['en',en],['x-default',ar]]){
   assert.ok(sitemap.includes('hreflang="'+lang+'" href="'+url+'"'),'missing '+lang+' alternate for '+path);
  }
 }
 assert.ok(!locations.has(base+'/organizations/edunivora'),'legacy EduNivora organization URL redirects and must not be in the sitemap.');
 assert.ok(!locations.has(base+'/en/organizations/edunivora'),'legacy English EduNivora organization URL redirects and must not be in the sitemap.');
});


test('credential detail sitemap URLs use their canonical bilingual route pair',()=>{
 const credentialBlocks=[...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match=>match[1]);
 const credentialUrls=urls.filter(url=>/\/(?:en\/)?credentials\/[a-z0-9-]+$/.test(url));
 const slugs=new Set(credentialUrls.map(url=>url.split('/').pop()));
 assert.equal(slugs.size,33,'all 33 credential detail records must be represented');
 assert.equal(credentialUrls.length,66,'each credential must have Arabic and English canonical URLs');
 assert.ok(!urls.some(url=>/\/(?:en\/)?certificates\//.test(url)),'legacy certificate detail URLs must not be advertised');
 for(const slug of slugs){
  const ar=base+'/credentials/'+slug,en=base+'/en/credentials/'+slug;
  assert.ok(locations.has(ar),'missing Arabic canonical credential '+slug);
  assert.ok(locations.has(en),'missing English canonical credential '+slug);
  for(const route of [ar,en]){
   const block=credentialBlocks.find(entry=>entry.includes('<loc>'+route+'</loc>'))||'';
   assert.ok(block.includes('hreflang="ar" href="'+ar+'"'),'missing Arabic alternate '+route);
   assert.ok(block.includes('hreflang="en" href="'+en+'"'),'missing English alternate '+route);
   assert.ok(block.includes('hreflang="x-default" href="'+ar+'"'),'missing x-default alternate '+route);
  }
 }
});
test('robots files are synchronized and expose both curated and dynamic public sitemaps',()=>{
 const rootRobots=readFileSync(new URL('../robots.txt',import.meta.url),'utf8');
 assert.equal(rootRobots,robots);
 assert.ok(robots.includes('Sitemap: '+base+'/sitemap.xml'));
 assert.ok(robots.includes('Sitemap: '+base+'/public-sitemap.xml'));
});
