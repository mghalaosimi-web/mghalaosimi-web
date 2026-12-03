import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=process.cwd();
const data=readFileSync(resolve(root,'app/certificates/credentials-data.ts'),'utf8');
const slugs=[...data.matchAll(/'([a-z0-9-]+)':'([a-z0-9-]+)'/g)].map(m=>m[2]);
if(slugs.length!==26)throw new Error('Expected 26 credential slugs; found '+slugs.length);
const base='https://mghalaosimi-web.vercel.app';
function block(path,priority){const ar=base+path,en=base+'/en'+path;return '  <url>\n    <loc>'+ar+'</loc>\n    <lastmod>2026-12-03</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>'+priority+'</priority>\n    <xhtml:link rel="alternate" hreflang="ar" href="'+ar+'"/>\n    <xhtml:link rel="alternate" hreflang="en" href="'+en+'"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+ar+'"/>\n  </url>\n  <url>\n    <loc>'+en+'</loc>\n    <lastmod>2026-12-03</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>'+priority+'</priority>\n    <xhtml:link rel="alternate" hreflang="ar" href="'+ar+'"/>\n    <xhtml:link rel="alternate" hreflang="en" href="'+en+'"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+ar+'"/>\n  </url>';}
const entries=[block('/certificates','0.8'),...slugs.map(slug=>block('/certificates/'+slug,'0.65'))].join('\n');
for(const file of ['public/sitemap.xml','sitemap.xml']){let xml=readFileSync(resolve(root,file),'utf8');xml=xml.replace(/\s*<url>\s*<loc>https:\/\/mghalaosimi-web\.vercel\.app\/(?:en\/)?credentials<\/loc>[\s\S]*?<\/url>/g,'');xml=xml.replace(/\s*<url>\s*<loc>https:\/\/mghalaosimi-web\.vercel\.app\/(?:en\/)?certificates(?:\/[^<]*)?<\/loc>[\s\S]*?<\/url>/g,'');xml=xml.replace(/<urlset([^>]*)>/,(_,attrs)=>'<urlset'+attrs+'>\n'+entries);writeFileSync(resolve(root,file),xml);}
console.log('Generated 54 localized certificate URLs (archive + 26 details) in both sitemap files.');
