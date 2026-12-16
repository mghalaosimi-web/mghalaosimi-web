import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const canonical = read("lib/credentials-data.ts");
const detailData = read("lib/certificate-pages-data.ts");
const archivePage = read("app/certificates/page.tsx");
const page = read("app/certificates/[slug]/page.tsx");
const credentialRoute = read("app/credentials/[slug]/page.tsx");
const detailComponent = read("app/credentials/CredentialDetail.tsx");
const detailClient = read("app/credentials/CredentialDetailClient.tsx");
const copy = read("app/certificates/CopyCredentialId.tsx");
const css = read("app/certificates/certificate-ui.css");
const sitemap = read("public/sitemap.xml");
const rootSitemap = read("sitemap.xml");
const robots = read("public/robots.txt");
const rootRobots = read("robots.txt");
const slugs = [...canonical.matchAll(/\{id:'([a-z0-9-]+)'/g)].map((m) => m[1]);
assert.equal(slugs.length, 26, "all 26 canonical credentials must have detail pages");
assert.equal(new Set(slugs).size, 26, "credential slugs must be unique");
assert.match(detailData, /credentials\.map/);
assert.match(archivePage, /<CredentialsCenter en=\{en\} \/>/);
assert.match(archivePage, /localizedAlternates\("\/certificates"/);
assert.match(page, /generateStaticParams/);
assert.match(page, /generateMetadata/);
assert.match(page, /localizedAlternates\(path, en \? "en" : "ar"\)/, "certificate detail pages must publish localized canonical and hreflang metadata");
assert.match(page, /robots: \{ index: true, follow: true \}/);
assert.match(detailClient, /EducationalOccupationalCredential/, "standalone credential page must publish structured credential data");
assert.match(detailComponent, /notFound\(\)/);
assert.match(page, /CredentialDetail/, "legacy certificate URLs must reuse the standalone credential detail view");
assert.match(credentialRoute, /generateStaticParams/, "reference-style /credentials/[slug] pages must be statically generated");
assert.match(credentialRoute, /canonical/);
assert.match(detailClient, /cd-document-frame/, "detail page must display the original certificate in its own frame");
assert.match(detailClient, /cd-lightbox/, "detail page must support expanded image viewing");
assert.match(detailClient, /event.key === "Escape"/, "expanded image viewer must close with Escape");
assert.match(detailClient, /zoomTriggerRef/, "expanded image viewer must restore focus to its trigger");
assert.match(detailClient, /cd-badge-caption/, "issuer identity and digital badge must be distinct");
assert.match(detailClient, /cd-fields/, "detail page must expose structured credential information");
assert.match(detailClient, /cd-competency-list/, "detail page must include evidence-led competencies");
assert.match(detailClient, /cd-skill-list/, "detail page must include skills and domains");
assert.match(detailClient, /cd-topic-list/, "detail page must include coverage topics");
assert.match(detailClient, /api.qrserver.com/, "QR must encode the source verification URL");
assert.match(detailClient, /entry\.verification/, "verification action must come from canonical source data");
assert.match(detailClient, /entry\.file/, "PDF action must come from canonical source data");
assert.match(detailClient, /assetUrl\(entry\.preview\)/, "badge artwork must not be substituted for an original certificate image");
assert.match(detailClient, /not automatically marked as verified/, "a stored verification URL must not automatically claim verified status");
assert.match(copy, /navigator\.clipboard\.writeText/);
for (const path of ["/", "/about", "/skills", "/projects", "/labs", "/research", "/credentials", "/photos", "/contact", "/diaries"]) assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app" + path + "</loc>"), "missing sitemap path " + path);
assert.ok(!sitemap.includes("<loc>https://mghalaosimi-web.vercel.app/certificates</loc>"), "legacy certificate archive alias must not appear in the sitemap because its canonical is /credentials.");
for (const slug of slugs) {
  const ar = "https://mghalaosimi-web.vercel.app/certificates/" + slug;
  const en = "https://mghalaosimi-web.vercel.app/en/certificates/" + slug;
  assert.ok(sitemap.includes("<loc>" + ar + "</loc>"), "missing Arabic detail sitemap slug " + slug);
  assert.ok(sitemap.includes("<loc>" + en + "</loc>"), "missing English detail sitemap slug " + slug);
  for (const [lang, href] of [["ar", ar], ["en", en], ["x-default", ar]]) {
    assert.ok(sitemap.includes('hreflang="' + lang + '" href="' + href + '"'), "missing " + lang + " detail alternate for " + slug);
  }
}
assert.equal(rootSitemap, sitemap, "root and public sitemap copies must match");
for (const content of [robots, rootRobots]) {
  assert.match(content, /^User-agent: \*\nAllow: \/$/m);
  assert.match(content, /^Disallow: \/admin$/m);
  assert.match(content, /^Disallow: \/api$/m);
  assert.match(content, /Sitemap: https:\/\/mghalaosimi-web\.vercel\.app\/sitemap\.xml/);
}
console.log("Certificate detail and SEO checks passed: shared source, 26 static slugs and sitemap parity.");
