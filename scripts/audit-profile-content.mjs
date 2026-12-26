import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const arAbout = read("../app/about/AboutTabs.tsx");
const enAbout = read("../app/about/AboutTabsEnglish.tsx");
const aboutExperience = read("../app/about/AboutExperience.tsx");
const arContact = read("../app/contact/ContactPageView.tsx");
const enContact = read("../app/contact/ContactPageEnglish.tsx");
const enHome = read("../app/HomePageEnglish.tsx");
const arHome = read("../app/HomePageArabic.tsx");
const arProjects = read("../app/projects/ProjectsPageArabic.tsx");
const enProjects = read("../app/projects/ProjectsExplorerEnglish.tsx");
const research = read("../app/research/ResearchPageView.tsx");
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

const expectedSlugs = ["waynah","debwan-live","yemen-ai","mghal-content-os","humanity-system","mghal-digital-os","nasr-market-pro","focusflow","mghal-digital-automation","fixtrack","abdulmalik-store-pro","abdulmalik-store-management","alnasr-supermarket-erp","procurax-enterprise","almanar-college-portal","yemen-universities-student-system","campusos","ciphersphere","academicos"];
const actualSlugs = [...projects.matchAll(/slug:'([^']+)'/g)].map(match => match[1]);
assert.deepEqual(actualSlugs, expectedSlugs, "The public project registry must match the nineteen currently accessible GitHub project repositories.");
assert.equal((projects.match(/repository:'https:\/\/github\.com\//g) || []).length, 19, "Every current GitHub project repository must be linked exactly once.");
assert.equal((projects.match(/readme:'https:\/\/github\.com\//g) || []).length, 19, "Every current GitHub project must link its README.");
assert.ok(projects.includes("division:personal") && projects.includes("division:business") && projects.includes("division:education"), "The project registry must distinguish personal, business and education repositories.");
assert.ok(projects.includes("13 سبتمبر 2027") && projects.includes("September 13, 2027"), "FocusFlow must be presented as a future concept with the planned start date.");
assert.ok(projects.toLowerCase().includes("shared project with arafat al-kamali") && projects.includes("مشروع مشترك"), "CampusOS must remain a shared project with Arafat Al-Kamali.");
assert.ok(projects.includes("M.GH.AL Digital Automation") && projects.includes("إشعارات المصدر والتزامات AGPL-3.0"), "Digital Automation must be presented in the M.GH.AL voice while retaining technical source and license documentation.");
assert.ok(projects.includes("blob/dependabot/npm_and_yarn/npm_and_yarn-0b6ad11b3f/README.md") && !projects.includes("mghal-digital-automation/blob/main/README.md"), "Digital Automation README must follow the repository default branch.");
assert.ok(publicCatalog.projects.some((project) => project.slug === "mghal-digital-automation" && project.docs === "https://github.com/mghalaosimi-web/mghal-digital-automation/blob/dependabot/npm_and_yarn/npm_and_yarn-0b6ad11b3f/README.md"), "Published project catalog README must follow the repository default branch.");
assert.ok(projects.includes("humanity-system") && projects.includes("لا تُعرض بيانات المؤسسة") && !projects.includes("mghal-esdp"), "The public Humanity System project must keep internal institutional data private.");
assert.ok(projects.includes("slug:'academicos'") && projects.includes("slug:'campusos'"), "AcademicOS and CampusOS must remain separate projects.");
assert.ok(enProjects.includes("const copy:Record") && (enProjects.match(/status:'/g) || []).length === 19, "English project explorer must provide an explicit status for all nineteen repositories.");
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
  assert.ok(!/href=["']\/(?:projects|skills|certificates|contact)\.html/.test(source), name + ": legacy .html routes must not appear in English Next.js navigation.");
}
assert.ok(enHome.includes("/en/projects/") && enProjects.includes("/en/projects/"), "English project detail links must use the English static detail route.");
assert.ok(aboutExperience.includes("/projects") && aboutExperience.includes("/credentials"), "Both profile tracks must link to the projects and credentials centers.");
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


const privateProjectMarkers = ["mghal-esdp", "M.GH.AL ESDP"];
for (const [name, source] of [["project registry", projects], ["Arabic about", arAbout], ["English about", enAbout], ["Arabic home", arHome], ["English home", enHome], ["Arabic project listing", arListing], ["English project listing", enListing], ["Arabic legacy listing", arRootListing], ["English legacy listing", enRootListing], ["site search", siteSearch], ["database media map", databaseContent], ["public sitemap", publicSitemap], ["Arabic static home", publicHomeAr], ["English static home", publicHomeEn], ["Arabic legacy home", legacyHomeAr], ["English legacy home", legacyHomeEn], ["README", publicReadme], ["public README asset", publicAssetReadme], ["portfolio audit", publicAuditDoc], ["public project catalogue", JSON.stringify(publicCatalog)], ["public search index", JSON.stringify(publicSearchIndex)], ["legacy root search index", JSON.stringify(legacySearchIndex)]]) {
  for (const marker of privateProjectMarkers) assert.ok(!source.includes(marker), name + ": private project reference leaked: " + marker);
}
assert.ok(!existsSync(new URL("../public/assets/projects/repository-inventory.json", import.meta.url)), "Private repository inventory must not be shipped as a public asset.");
for (const slug of ["mghal-esdp"]) {
  for (const language of ["ar", "en"]) assert.ok(!existsSync(new URL("../public/" + (language === "en" ? "en/" : "") + "projects/" + slug + "/index.html", import.meta.url)), "Private static project page must not exist: " + slug + " / " + language);
}

for (const [name, records] of [["public search index", publicSearchIndex], ["legacy root search index", legacySearchIndex]]) {
  assert.ok(!records.some(record => ["/profile", "/profile.html", "/en/profile", "/en/profile.html"].includes(record.url)), name + ": a separate profile result must not be indexed.");
}
const indexedPublicProjects = publicSearchIndex.filter(record => /^\/projects\/[a-z0-9-]+$/.test(record.url));
assert.equal(indexedPublicProjects.length, 19, "All public project records must be present in the public search index.");
assert.ok(indexedPublicProjects.some(record => record.url === "/projects/humanity-system"), "Humanity System must be indexed as a public repository project without exposing internal institutional records.");
assert.ok(!localizationMigration.includes("humanity-system") && !localizationMigration.includes("mghal-esdp"), "Private project slugs and records must not be exposed in public migration files.");
