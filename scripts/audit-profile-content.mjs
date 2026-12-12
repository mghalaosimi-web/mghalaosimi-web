import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const arAbout = read("../app/about/AboutTabs.tsx");
const enAbout = read("../app/about/AboutTabsEnglish.tsx");
const aboutExperience = read("../app/about/AboutExperience.tsx");
const arContact = read("../app/contact/page.tsx");
const enContact = read("../app/contact/ContactPageEnglish.tsx");
const enHome = read("../app/HomePageEnglish.tsx");
const arHome = read("../app/page.tsx");
const arProjects = read("../app/projects/ProjectsPageArabic.tsx");
const enProjects = read("../app/projects/ProjectsExplorerEnglish.tsx");
const research = read("../app/research/page.tsx");
const projects = read("../data/projects.ts");
const siteSearch = read("../app/components/SiteSearch.tsx");
const databaseContent = read("../public/assets/database-content.js");
const publicCatalog = JSON.parse(read("../public/assets/projects/catalog.json"));
const publicSearchIndex = JSON.parse(read("../public/assets/search-index.json"));
const legacySearchIndex = JSON.parse(read("../assets/search-index.json"));
const publicSitemap = read("../public/sitemap.xml");
const publicHomeAr = read("../public/index.html");
const publicHomeEn = read("../public/en/index.html");
const legacyHomeAr = read("../index.html");
const legacyHomeEn = read("../en/index.html");
const publicReadme = read("../README.md");
const publicAssetReadme = read("../public/README.md");
const publicAuditDoc = read("../docs/portfolio-audit.md");
const localizationMigration = read("../mghal-backend/migrations/0003_project_localization.sql");
const arLabs = read("../app/labs/LabsExplorer.tsx");
const enLabs = read("../app/labs/LabsExplorerEnglish.tsx");
const contentOsAr = read("../public/projects/mghal-content-os/index.html");
const contentOsEn = read("../public/en/projects/mghal-content-os/index.html");
const manarAr = read("../public/projects/manar-schedule-system/index.html");
const almanarAr = read("../public/projects/almanar-schedule-system/index.html");
const manarEn = read("../public/en/projects/manar-schedule-system/index.html");
const almanarEn = read("../public/en/projects/almanar-schedule-system/index.html");
const arListing = read("../public/projects.html");
const enListing = read("../public/en/projects.html");
const arRootListing = read("../projects.html");
const enRootListing = read("../en/projects.html");

assert.ok(aboutExperience.includes("محمد غالب العصيمي"), "Arabic profile must use the owner's exact name.");
assert.ok(aboutExperience.includes("أدرس تقنية المعلومات"), "Arabic profile must accurately state current IT studies without implying graduation.");
assert.ok(aboutExperience.includes("Mohammed Ghaleb Alaosimi"), "English profile must use the owner's exact name.");
assert.ok(aboutExperience.includes("I study Information Technology"), "English profile must accurately state current IT studies without implying graduation.");
assert.ok(aboutExperience.includes("Al-Manar College for Science and Technology"), "English profile must use the official college name.");
assert.ok(aboutExperience.includes("الأمن السيبراني مجال اهتمام وتعلّم"), "Arabic profile must distinguish cybersecurity interest from the academic degree.");
assert.ok(aboutExperience.includes("not my academic degree specialization"), "English profile must distinguish cybersecurity interest from the academic degree.");
assert.ok(['overview','academic','focus','work','learning','principles'].every(id => aboutExperience.includes('id:"'+id+'"')), "The six professional profile sections must remain available.");
assert.ok(aboutExperience.includes("9 أغسطس 2016") && aboutExperience.includes("18 يوماً") && aboutExperience.includes("عرفات الكاملي"), "The owner-supplied Arabic personal milestones must remain present.");
assert.ok(aboutExperience.includes("9 August 2016") && aboutExperience.includes("18 days") && aboutExperience.includes("Arafat Al-Kamali"), "The English personal timeline must translate the supplied milestones.");

const forbiddenIdentity = ["الكاملي", "أمن سيبراني وشبكات", "بكالوريوس الأمن السيبراني", "Arfat", "Alkamli", "Cybersecurity and Networks", "Bachelor’s in Cybersecurity", "AEGIS-TITAN", "Offline Academic Assistant"];
for (const [name, source] of [["Arabic about", arAbout], ["English about", enAbout], ["Arabic home", arHome], ["English home", enHome], ["Arabic projects", arProjects], ["English projects", enProjects], ["Research", research], ["Arabic labs", arLabs], ["English labs", enLabs]]) {
  for (const term of forbiddenIdentity) assert.ok(!source.includes(term), name + ": unsupported/reference-owner content leaked: " + term);
}
assert.ok(aboutExperience.includes("الأمن السيبراني مجال اهتمام وتعلّم"), "Cybersecurity may only be represented as an additional learning interest.");
assert.ok(aboutExperience.includes("not my academic degree specialization"), "English profile must distinguish cybersecurity interest from academic degree.");
assert.ok(aboutExperience.includes('id:"learning"'), "The learning section must remain available in the professional track.");

const expectedSlugs = ["abdulmalik-erp","abdulmalik-store-pro","ramzei-erp","manar-schedule-system","waynah","mghal-digital-os","mghal-content-os","debwan-live","alnasr-supermarket-erp","yemen-ai","academic-os2","ciphersphere","abdulmalik-store-management","academicos","almanar-schedule-system","focusflow","mghal-digital-automation","mghal-official-website","cryptolab-x"];
const actualSlugs = [...projects.matchAll(/slug:'([^']+)'/g)].map(match => match[1]);
const cryptoLab = projects.slice(projects.indexOf("slug:'cryptolab-x'"), projects.indexOf("}", projects.indexOf("slug:'cryptolab-x'")));
assert.ok(cryptoLab.includes("category:'cyber-defense'") && cryptoLab.includes("مكتمل وفق إفادة المالك") && cryptoLab.includes("CipherSphere") && !cryptoLab.includes("repository:"), "CryptoLab-X must remain a separate owner-confirmed project without invented public source or stack claims.");
assert.deepEqual(actualSlugs, expectedSlugs, "The public project registry must contain exactly the 19 approved public records in priority order.");
const expectedPublicSlugs = [...expectedSlugs].sort();
const arabicListingSlugs = [...arListing.matchAll(/data-project-slug=["']([^"']+)["']/g)].map(match => match[1]).sort();
const englishListingSlugs = [...enListing.matchAll(/data-project-slug=["']([^"']+)["']/g)].map(match => match[1]).sort();
assert.equal(arabicListingSlugs.length, 19, "Arabic public project listing must show all nineteen projects.");
assert.equal(englishListingSlugs.length, 19, "English public project listing must show all nineteen projects.");
assert.deepEqual(arabicListingSlugs, expectedPublicSlugs, "Arabic listing project set must match the public registry.");
assert.deepEqual(englishListingSlugs, expectedPublicSlugs, "English listing project set must match the public registry.");
const englishStatuses = [...enProjects.matchAll(/status:'([^']+)'/g)].map(match => match[1]);
assert.equal(englishStatuses.length, 19, "English project explorer must provide an explicit status for every public project.");
assert.ok(englishStatuses.every(status => !/[\u0600-\u06FF]/.test(status)), "English project statuses must not fall back to Arabic registry values.");
assert.ok(projects.includes("slug:'manar-schedule-system'") && projects.includes("slug:'almanar-schedule-system'"), "The two academic scheduling repositories must remain separate.");
const publicRepositories = ["abdulmalik-erp","abdulmalik-store-pro","ramzei-erp","manar-schedule-system","waynah","mghal-digital-os","mghal-content-os","debwan-live","alnasr-supermarket-erp","yemen-ai","academic-os2","ciphersphere","abdulmalik-store-management","academicos","almanar-schedule-system","focusflow","mghal-digital-automation","mghal-official-website"];
for (const slug of publicRepositories) assert.ok(projects.includes("slug:'" + slug + "'") && projects.slice(projects.indexOf("slug:'" + slug + "'"), projects.indexOf("}", projects.indexOf("slug:'" + slug + "'"))).includes("repository:'https://github.com/mghalaosimi-web/"), "Missing verified public repository for " + slug);
assert.equal((projects.match(/repository:'https:\/\/github\.com\/mghalaosimi-web\//g) || []).length, 18, "All 18 public repository URLs should be represented without exposing private repository details.");
const legacyStaticSlugs = ["waynah","focusflow","mghal-content-os","manar-schedule-system","almanar-schedule-system","yemen-ai","ciphersphere","mghal-official-website"];
for (const slug of legacyStaticSlugs) {
  assert.ok(existsSync(new URL("../public/projects/" + slug + "/index.html", import.meta.url)), "Missing Arabic project detail route for " + slug);
  assert.ok(existsSync(new URL("../public/en/projects/" + slug + "/index.html", import.meta.url)), "Missing English project detail route for " + slug);
}
assert.ok(existsSync(new URL("../app/projects/[slug]/page.tsx", import.meta.url)), "AL-NASR must be served through the dynamic Next.js project detail route.");
assert.ok(contentOsAr.includes("M.GH.AL Content OS") && contentOsEn.includes("M.GH.AL Content OS"), "The Content OS detail pages must use the approved project name.");
assert.ok(!contentOsAr.includes("Content Studio") && !contentOsEn.includes("Content Studio"), "The outdated Content Studio label must not remain.");
for (const [name, listing] of [["Arabic public listing", arListing], ["English public listing", enListing], ["Arabic root listing", arRootListing], ["English root listing", enRootListing]]) {
  assert.ok(listing.includes("M.GH.AL Content OS") && !listing.includes("Content Studio"), name + ": project list must use the approved Content OS name.");
}
assert.ok(manarAr.includes("<h1>Manar Schedule System</h1>") && almanarAr.includes("<h1>Al-Manar Schedule System</h1>"), "Arabic project details must keep the two scheduling systems distinct.");
assert.ok(manarEn.includes("<h1>Manar Schedule System</h1>") && almanarEn.includes("<h1>Al-Manar Schedule System</h1>"), "English project details must keep the two scheduling systems distinct.");
assert.ok(research.includes("Transaction-Aware Authorization and Bounded Execution for AI Agents in ERP Systems"), "Research page must reflect the selected AI/ERP research direction.");
assert.ok(research.includes("Research direction in preparation · Not published"), "Research must not be represented as published.");

assert.ok(enContact.includes("https://www.linkedin.com/in/mohammed-alaosimi-038155443/"), "English contact must use the verified LinkedIn URL.");
assert.ok(enContact.includes("https://www.credly.com/users/mohammed-ghaleb-al-aosimi"), "English contact must use the owner's Credly profile.");
assert.ok(arContact.includes("https://www.linkedin.com/in/mohammed-alaosimi-038155443/"), "Arabic contact must use the verified LinkedIn URL.");
assert.ok(arContact.includes("https://www.credly.com/users/mohammed-ghaleb-al-aosimi"), "Arabic contact must use the owner's Credly profile.");
for (const [name, source] of [["Arabic contact", arContact], ["English contact", enContact]]) {
  assert.ok(source.includes("https://wa.me/967776778675") && source.includes("tel:+967776778675"), name + ": primary owner-provided WhatsApp and phone links must be present.");
  assert.ok(source.includes("https://wa.me/967773775747") && source.includes("tel:+967773775747"), name + ": secondary owner-provided WhatsApp and phone links must be present.");
}
for (const [name, source] of [["Arabic contact", arContact], ["English contact", enContact]]) {
  for (const term of ["A_AB_ALK","users/mghalaosimi-web","mghalaosimi-web-399676409","Arfat"]) assert.ok(!source.includes(term), name + ": unverified reference contact detail leaked: " + term);
}
for (const [name, source] of [["English about", enAbout], ["English home", enHome], ["English projects", enProjects], ["English contact", enContact]]) {
  assert.ok(!/href=["\']\/en\/(?!projects\/)/.test(source), name + ": only the explicit /en/projects/:slug static detail route is allowed; other English navigation must use locale-cookie root routes.");
  assert.ok(!/href=["']\/en\/(?!projects\/)/.test(source), name + ": only the explicit /en/projects/:slug static detail route is allowed; other English navigation must use locale-cookie root routes.");
}
assert.ok(enHome.includes("/en/projects/") && enProjects.includes("/en/projects/"), "English project detail links must use the English static detail route.");
assert.ok(aboutExperience.includes('href="/projects"') && aboutExperience.includes('href="/credentials"'), "Both profile tracks must link to the projects and credentials centers.");
for (const [name, source] of [["Arabic home", arHome], ["English home", enHome]]) {
  for (const oldPath of ["/projects.html","/skills.html","/certificates.html","/contact.html"]) assert.ok(!source.includes(oldPath), name + ": legacy static route remains in Next.js navigation: " + oldPath);
}
for (const [name, source] of [["Arabic projects", arProjects], ["English projects", enProjects], ["Arabic labs", arLabs], ["English labs", enLabs]]) {
  assert.ok(!source.includes("AEGIS"), name + ": reference-owner AEGIS branding remains.");
  assert.ok(!source.includes("__mghal_featured_disabled__"), name + ": disabled reference project sentinel remains.");
}
assert.ok(enHome.includes("Al-Manar College for Science and Technology"), "English homepage must use the official college name.");
assert.ok(enHome.includes("M.GH.AL"), "English homepage must use M.GH.AL identity branding.");
assert.ok(arContact.includes("M.GH.AL"), "Arabic contact page must use M.GH.AL identity branding.");
console.log("Profile-content audit passed: owner identity, IT degree, official college, 19-public-project registry, AI/ERP research, accurate contacts, localized routes, and private-project exclusion.");


const privateProjectMarkers = ["humanity-system", "mghal-esdp", "Humanity System", "M.GH.AL ESDP"];
for (const [name, source] of [["project registry", projects], ["Arabic about", arAbout], ["English about", enAbout], ["Arabic home", arHome], ["English home", enHome], ["Arabic project listing", arListing], ["English project listing", enListing], ["Arabic legacy listing", arRootListing], ["English legacy listing", enRootListing], ["site search", siteSearch], ["database media map", databaseContent], ["public sitemap", publicSitemap], ["Arabic static home", publicHomeAr], ["English static home", publicHomeEn], ["Arabic legacy home", legacyHomeAr], ["English legacy home", legacyHomeEn], ["README", publicReadme], ["public README asset", publicAssetReadme], ["portfolio audit", publicAuditDoc], ["public project catalogue", JSON.stringify(publicCatalog)], ["public search index", JSON.stringify(publicSearchIndex)], ["legacy root search index", JSON.stringify(legacySearchIndex)]]) {
  for (const marker of privateProjectMarkers) assert.ok(!source.includes(marker), name + ": private project reference leaked: " + marker);
}
assert.ok(!existsSync(new URL("../public/assets/projects/repository-inventory.json", import.meta.url)), "Private repository inventory must not be shipped as a public asset.");
for (const slug of ["humanity-system", "mghal-esdp"]) {
  for (const language of ["ar", "en"]) assert.ok(!existsSync(new URL("../public/" + (language === "en" ? "en/" : "") + "projects/" + slug + "/index.html", import.meta.url)), "Private static project page must not exist: " + slug + " / " + language);
}

for (const [name, records] of [["public search index", publicSearchIndex], ["legacy root search index", legacySearchIndex]]) {
  assert.ok(!records.some(record => ["/profile", "/profile.html", "/en/profile", "/en/profile.html"].includes(record.url)), name + ": a separate profile result must not be indexed.");
}
const indexedPublicProjects = publicSearchIndex.filter(record => /^\/projects\/[a-z0-9-]+$/.test(record.url));
assert.equal(indexedPublicProjects.length, 19, "All public project records must be present in the public search index.");
assert.ok(indexedPublicProjects.some(record => record.title === "CryptoLab-X"), "CryptoLab-X must be indexed as a separate public project.");
assert.ok(!localizationMigration.includes("humanity-system") && !localizationMigration.includes("mghal-esdp"), "Private project slugs and records must not be exposed in public migration files.");
