import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
const robots=readFileSync(new URL('../public/robots.txt',import.meta.url),'utf8');
const rootSitemap=readFileSync(new URL('../sitemap.xml',import.meta.url),'utf8');
const base='https://mghalaosimi-web.vercel.app';
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
const locations=new Set(urls);
const all=["abdulmalik-erp","abdulmalik-store-pro","ramzei-erp","manar-schedule-system","waynah","mghal-digital-os","mghal-content-os","debwan-live","alnasr-supermarket-erp","yemen-ai","academic-os2","ciphersphere","abdulmalik-store-management","academicos","almanar-schedule-system","focusflow","mghal-digital-automation","mghal-official-website","cryptolab-x"];
const legacy=["waynah","yemen-ai","mghal-content-os","manar-schedule-system","ciphersphere","focusflow","mghal-official-website","almanar-schedule-system"];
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
test('all credential detail pages use canonical bilingual URLs with reciprocal alternates',()=>{
 const slugs=['cisco-01','cisco-02','cisco-03','cisco-04','cisco-05','cisco-06','cisco-07','cisco-08','cisco-09','cisco-10','cisco-11','cisco-12','cisco-13','cisco-14','edraak-01','edraak-02','edraak-03','edraak-04','edraak-05','edraak-06','jsnad-01','emc-01','emc-02','emc-03','emc-04','emc-05'];
 for(const slug of slugs){
  const ar=base+'/credentials/'+slug,en=base+'/en/credentials/'+slug;
  assert.ok(locations.has(ar),'missing Arabic credential URL '+slug);
  assert.ok(locations.has(en),'missing English credential URL '+slug);
  for(const [lang,url] of [['ar',ar],['en',en],['x-default',ar]]){
   assert.ok(sitemap.includes('hreflang="'+lang+'" href="'+url+'"'),'missing '+lang+' alternate for '+slug);
  }
 }
 assert.equal(urls.length,120,'68 existing canonical URLs plus 52 localized credential detail URLs');
 assert.equal([...sitemap.matchAll(/<xhtml:link/g)].length,360,'every canonical URL must expose three language alternates');
});

test('redirected legacy certificate URLs are excluded from the sitemap',()=>{
 assert.ok(!urls.some(url=>new URL(url).pathname.startsWith('/certificates')));
 assert.equal([...sitemap.matchAll(/<image:loc>/g)].length,17,'the homepage plus two localized eight-image galleries should expose 17 image locations');
});

test('robots references the official sitemap',()=>assert.ok(robots.includes('Sitemap: '+base+'/sitemap.xml')));


test('photo gallery routes expose exactly the eight curated gallery images',()=>{
 for(const path of ['/photos','/en/photos']) assert.ok(locations.has(base+path),'missing '+path);
 const gallery=['/profile-gallery/mghal-eid-portrait-2026.png','/assets/images/mghal-profile-primary.png','/profile-gallery/mghal-with-companion-2026.jpg','/profile-gallery/mghal-professional-poster-01.png','/profile-gallery/mghal-brand-visual-01.png','/profile-gallery/mghal-brand-portrait-visual.png','/profile-gallery/mghal-reading-portrait-2026.jpg','/profile-gallery/mghal-photo-2026-07-28-b.jpg'];
 for(const image of gallery) assert.ok(sitemap.includes(base+image),'missing gallery image '+image);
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
  '/photos', '/en/photos',
  ...all.flatMap(slug => ['/projects/' + slug, '/en/projects/' + slug]),
];
const nov24RefreshedPaths = [
  '/about', '/en/about',
  '/credentials', '/en/credentials',
  '/projects/mghal-content-os', '/en/projects/mghal-content-os',
];
const identityRefreshedPaths = ['/', '/en'];
const nov19RefreshedPaths = seoRefreshedPaths.filter(path => !nov24RefreshedPaths.includes(path) && !identityRefreshedPaths.includes(path));
const sitemapLastmodByUrl = new Map(
  [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const block = match[1];
    const url = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    return [url, lastmod];
  }),
);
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

test('sitemap lastmod reflects the 2026-11-27 official identity metadata update',()=>{
 for(const path of identityRefreshedPaths){
  assert.equal(sitemapLastmodByUrl.get(base+path),'2026-11-27','stale identity lastmod: '+path);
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
