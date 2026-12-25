import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const canonical = read("lib/credentials-data.ts");
const detailData = read("lib/certificate-pages-data.ts");
const archivePage = read("app/(ar)/certificates/page.tsx");
const page = read("app/(ar)/certificates/[slug]/page.tsx");
const credentialRoute = read("app/credentials/CredentialDetailView.tsx");
const detailComponent = read("app/credentials/CredentialDetail.tsx");
const detailClient = read("app/credentials/CredentialDetailClient.tsx");
const copy = read("app/certificates/CopyCredentialId.tsx");
const css = read("app/certificates/certificate-ui.css");
const sitemap = read("public/sitemap.xml");
const rootSitemap = read("sitemap.xml");
const robots = read("public/robots.txt");
const rootRobots = read("robots.txt");
const slugs = [...canonical.matchAll(/\{id:'([a-z0-9-]+)'/g)].map((m) => m[1]);
assert.equal(slugs.length, 33, "all 33 canonical credentials must have detail pages");
assert.equal(new Set(slugs).size, 33, "credential slugs must be unique");
const credentialRows = canonical.split("\n").filter((line) => /^\s*\{id:/.test(line));
const ciscoRecords = credentialRows.filter((line) => line.includes("provider:'Cisco'"));
const edraakRecords = credentialRows.filter((line) => line.includes("provider:'Edraak'"));
const openjsRecords = credentialRows.filter((line) => line.includes("provider:'OpenJS'"));
const shiraaRecords = credentialRows.filter((line) => line.includes("provider:'EMC'"));
assert.equal(ciscoRecords.length, 16, "all 16 Cisco badges must be present");
assert.equal(edraakRecords.length, 6, "all six verified Edraak certificates must be retained");
assert.equal(openjsRecords.length, 1, "the existing OpenJS credential must be preserved");
assert.equal(shiraaRecords.length, 10, "Shiraa must contain one hackathon and nine workshop certificates");
assert.equal(ciscoRecords.filter((line) => line.includes("badgeSkills:[")).length, 16, "all 16 Cisco badges must expose their per-badge skill list");
assert.equal(ciscoRecords.filter((line) => line.includes("badgeSkillsAr:[")).length, 16, "all Cisco badge skills must have Arabic display translations");
assert.equal(ciscoRecords.filter((line) => line.includes("badgeSkillsSource:'credly-badge-page'")).length, 5, "five badge skill lists are sourced from public Credly badge detail pages");
assert.equal(ciscoRecords.filter((line) => line.includes("badgeSkillsSource:'credly-profile-record'")).length, 11, "the remaining eleven badge skill lists are attributed to the dated Credly profile record");
assert.ok(detailClient.includes("entry.badgeSkillsAr"), "credential detail must render Arabic badge skill translations");
assert.ok(detailClient.includes("badgeSkillsSource"), "credential detail must disclose per-badge skill provenance");
const pageData = read("lib/certificate-pages-data.ts");
assert.ok(pageData.includes("badgeSkillsAr: item.badgeSkillsAr"), "detail page data must preserve Arabic badge skills");
assert.ok(pageData.includes("badgeSkillsSource: item.badgeSkillsSource"), "detail page data must preserve badge skill provenance");

const workshopRecords = shiraaRecords.filter((line) => line.includes("credentialKind:'Workshop completion certificate'"));
assert.equal(workshopRecords.length, 9, "Shiraa must distinguish nine workshop completions from the hackathon");
const workshopScores = workshopRecords.map((line) => ({
  score: Number(line.match(/score:(\d+)/)?.[1] ?? 0),
  maximum: Number(line.match(/scoreMax:(\d+)/)?.[1] ?? 0),
}));
assert.equal(workshopScores.reduce((sum, item) => sum + item.score, 0), 179, "Shiraa workshop score total must remain 179");
assert.equal(workshopScores.reduce((sum, item) => sum + item.maximum, 0), 180, "Shiraa workshop maximum must remain 180");
const hackathon = shiraaRecords.find((line) => line.includes("referenceId:'SHR-2026-HK-0144'"));
assert.ok(hackathon, "Shiraa hackathon certificate must be present as a separate credential");
for (const evidence of ["teamName:'بوصلة الذكاء (AI Compass)'", "projectName:'شِفاء AI (Shifa AI)'", "projectId:'062'", "teamPoints:893", "teamRank:24", "projectRank:84", "projectTotal:267", "submissions:'13/13'", "محمد غالب العصيمي (Mohammed Ghaleb Alaosimi)"]) {
  assert.ok(hackathon.includes(evidence), "missing Shiraa hackathon evidence: " + evidence);
}
assert.ok(!hackathon.includes("محمد أنور"), "the incorrect team member alias must not reappear");
const normalizedCredentials = JSON.parse(read("docs/credentials-audit/normalized-credentials.json"));
assert.equal(normalizedCredentials.totalRecords, 33, "normalized inventory must contain 33 credentials");
assert.equal(normalizedCredentials.shiraaWorkshopScores.total, 179, "normalized Shiraa score total must match");
assert.equal(normalizedCredentials.shiraaWorkshopScores.maximum, 180, "normalized Shiraa maximum must match");
const normalizedProgress = JSON.parse(read("docs/credentials-audit/normalized-edraak-progress.json"));
assert.equal(normalizedProgress.inProgressCourses, 3, "three Edraak in-progress courses must remain separate");

const wallet = readFileSync(new URL("../lib/credly-skills-wallet.ts", import.meta.url), "utf8");
assert.equal([...wallet.matchAll(/^  \{ nameEn:/gm)].length, 84, "all 84 Credly Skills Wallet entries must be present");
assert.match(detailData, /credentials\.map/);
const credentialRouteFile = read("app/(ar)/credentials/[slug]/page.tsx");
const englishArchivePage = read("app/en/certificates/page.tsx");
assert.ok(archivePage.includes("redirect('/credentials')") && englishArchivePage.includes("redirect('/en/credentials')"), "legacy /certificates archives must redirect to the canonical /credentials archives in both locales");
assert.ok(!archivePage.includes("CredentialsCenter"), "legacy archive must not render a second indexable copy");
const credentialDetailView = read("app/credentials/CredentialDetailView.tsx");
assert.match(page, /generateStaticParams/);
assert.match(page, /generateMetadata/);
assert.match(credentialDetailView, /robots: \{ index: true, follow: true \}/);
assert.match(detailClient, /EducationalOccupationalCredential/, "standalone credential page must publish structured credential data");
assert.match(detailComponent, /notFound\(\)/);
assert.match(page, /CredentialDetailView/, "legacy certificate URLs must reuse the standalone credential detail view");
assert.match(credentialRouteFile, /generateStaticParams/, "reference-style /credentials/[slug] pages must be statically generated");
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
for (const path of ["/", "/about", "/skills", "/projects", "/labs", "/research", "/photos", "/contact", "/diaries"]) assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app" + path + "</loc>"), "missing sitemap path " + path);
for (const slug of slugs) {
  assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app/credentials/" + slug + "</loc>"), "missing canonical credential sitemap slug " + slug);
  assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app/en/credentials/" + slug + "</loc>"), "missing English canonical credential sitemap slug " + slug);
  assert.ok(!sitemap.includes("https://mghalaosimi-web.vercel.app/certificates/" + slug + "</loc>"), "legacy certificate detail must not be advertised: " + slug);
}
assert.equal(rootSitemap, sitemap, "root and public sitemap copies must match");
for (const content of [robots, rootRobots]) {
  assert.match(content, /^User-agent: \*\nAllow: \/$/m);
  assert.match(content, /^Disallow: \/admin$/m);
  assert.match(content, /^Disallow: \/api$/m);
  assert.match(content, /Sitemap: https:\/\/mghalaosimi-web\.vercel\.app\/sitemap\.xml/);
}
console.log("Certificate detail and SEO checks passed: shared source, 33 static slugs and sitemap parity.");
