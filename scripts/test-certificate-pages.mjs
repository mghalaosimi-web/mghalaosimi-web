import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const data = read("lib/certificate-pages-data.ts");
const page = read("app/certificates/[slug]/page.tsx");
const archiveRedirect = read("app/certificates/page.tsx");
const sitemap = read("public/sitemap.xml");
const rootSitemap = read("sitemap.xml");
const robots = read("public/robots.txt");
const rootRobots = read("robots.txt");
const slugs = [...data.matchAll(/"slug": "([a-z0-9-]+)"/g)].map((m) => m[1]);
assert.equal(slugs.length, 26, "all 26 published credential slugs must have detail pages");
assert.equal(new Set(slugs).size, slugs.length, "certificate slugs must be unique");
assert.match(archiveRedirect, /permanentRedirect\(['"]\/credentials['"]\)/, "legacy /certificates archive must permanently redirect to the canonical /credentials archive");
assert.match(page, /generateStaticParams/);
assert.match(page, /generateMetadata/);
assert.match(page, /robots: \{ index: true, follow: true \}/);
assert.match(page, /notFound\(\)/);
for (const path of ["/", "/about", "/skills", "/projects", "/labs", "/research", "/certificates", "/photos", "/contact", "/diaries"]) {
  assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app" + path + "</loc>"), "missing sitemap path " + path);
}
for (const slug of slugs) assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app/certificates/" + slug + "</loc>"), "missing certificate sitemap slug " + slug);
assert.equal(rootSitemap, sitemap, "root and public sitemap copies must match");
for (const content of [robots, rootRobots]) {
  assert.match(content, /^User-agent: \*\nAllow: \/$/m);
  assert.match(content, /^Disallow: \/admin$/m);
  assert.match(content, /^Disallow: \/api$/m);
  assert.match(content, /Sitemap: https:\/\/mghalaosimi-web\.vercel\.app\/sitemap\.xml/);
}
console.log("Certificate SEO routes passed: 26 static slugs, metadata, canonical, sitemap parity, and robots directives.");
