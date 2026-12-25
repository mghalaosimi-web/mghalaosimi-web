import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const page = read("../app/about/AboutPageView.tsx");
const about = read("../app/about/AboutExperience.tsx");
const header = read("../app/components/SiteHeader.tsx");
const mobileNav = read("../app/components/MobileBottomNav.tsx");
const ar = read("../public/resume.html");
const en = read("../public/en/resume.html");
const css = read("../public/assets/brand-resume.css");
const portfolioCss = read("../app/mghal-portfolio.css");
const aboutAcceptance = read("./capture-about-acceptance.mjs");

const primaryRoutes = ["/", "/about", "/projects", "/credentials", "/institutions", "/organizations", "/edunivora", "/research", "/skills", "/labs"];
for (const route of primaryRoutes) assert.ok(header.includes("{ href: '" + route + "'"), "SiteHeader must retain approved primary route " + route);
assert.equal(header.split("{ href: ").length - 1, 10, "SiteHeader must expose exactly ten direct primary destinations without a More menu");
assert.ok(header.includes("ar: 'الرئيسية'") && header.includes("en: 'Home'"), "SiteHeader must retain localized home labels");
assert.ok(!header.includes("href: '/contact'"), "Contact belongs in the bottom navigation, not the ten-item header");
assert.ok(mobileNav.includes("href: '/contact'"), "Contact must remain discoverable in the bottom navigation");
assert.match(page, /searchParams\?:\s*Promise<\{\s*track\?:\s*string\s*\}>/, "About route must accept the shareable track query");
assert.match(page, /params\.track\s*===\s*'journey'\s*\?\s*'personal'\s*:\s*'professional'/, "track=journey must server-render the personal journey");
assert.match(about, /initialTrack:Track/, "About component must accept the server-selected track");
assert.match(about, /<main id="main" className="content-page ab2"/, "About must expose the shared main landmark for skip links and mobile page navigation.");
assert.ok(header.includes("router.push(isEn ? (swipeLinks[nextIndex].href === '/' ? '/en' : '/en' + swipeLinks[nextIndex].href) : swipeLinks[nextIndex].href);"), "English page swipes must navigate through explicit locale-prefixed routes to avoid middleware redirect races.");
assert.match(aboutAcceptance, /waitForFunction\(\(\{expectedPath,localeId\}\)=>/, "Mobile swipe acceptance must wait for the actual localized destination state rather than a transient URL representation.");
assert.match(aboutAcceptance, /document\.documentElement\.lang===localeId/, "Mobile swipe acceptance must verify the destination document locale.");
assert.match(aboutAcceptance, /aboutMain\.waitFor\(\{state:\x27visible\x27,timeout:10000\}\)/, "Mobile swipe acceptance must wait for the About route content after URL navigation.");
assert.match(about, /window\.history\.pushState\(\{track:next\}/, "Track selection must update the shareable URL");
assert.match(about, /searchParams\.set\("track","journey"\)/, "Personal journey selection must create ?track=journey");
assert.match(about, /track==="professional"\?\(/, "Professional and personal content must be mutually exclusive");
assert.match(about, /id="ab2-professional"/, "Professional track must retain its own stable section");
assert.match(about, /id="ab2-personal"/, "Personal track must retain its own stable section");
assert.match(about, /time dir="ltr" className="inline-block"/, "Timeline dates must be isolated as LTR inline spans");
for (const milestone of ["28 ديسمبر 2006", "9 أغسطس 2016", "2018 – 2022", "2023 – 2024", "2024 – الحاضر"]) {
  assert.ok(about.includes(milestone), `Full Arabic personal journey must retain milestone: ${milestone}`);
}
assert.ok(about.includes("personalAr") && about.includes("personalEn"), "Both complete biography translations must remain available");
assert.match(portfolioCss, /\.ab2-actions\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/, "Mobile hero actions must use a compact two-column grid");
assert.match(portfolioCss, /\.ab2-milestone-card time\{direction:ltr;display:inline-block/, "Timeline year labels must use LTR layout");
assert.match(portfolioCss, /\.mghal-primary-nav a\{flex:0 0 auto;min-width:max-content/, "Desktop navigation links must retain their full intrinsic width");
assert.match(portfolioCss, /\.mghal-search-trigger span,\.mghal-search-trigger kbd\{display:none\}/, "Desktop search trigger must be compact to protect navigation width");

assert.match(about, /href=\{isEn\s*\?\s*"\/en\/cv"\s*:\s*"\/cv"\}|href=\{isEn\?"\/en\/resume\.html":"\/resume\.html"\}/, "About hero must link to the localized CV");
assert.ok(ar.includes('<img class="portrait" src="/profile-gallery/mghal-cultural-portrait-2026.png"'), "Arabic CV must display the current profile portrait");
assert.ok(en.includes('<img class="portrait" src="/profile-gallery/mghal-cultural-portrait-2026.png"'), "English CV must display the current profile portrait");
assert.match(ar, /<body class="resume-page">/, "Arabic CV must activate its dedicated print styles");
assert.match(en, /<body class="resume-page">/, "English CV must activate its dedicated print styles");
assert.match(ar, /data-cv-download/, "Arabic CV must expose a clearly labeled PDF print action");
assert.match(en, /data-cv-download/, "English CV must expose a clearly labeled PDF print action");
assert.ok(ar.includes('href="/assets/brand-resume.css"') && en.includes('href="/assets/brand-resume.css"'), "Both CVs must load the shared print stylesheet");
assert.ok(ar.includes("33 شهادة واعتماداً موثقاً") && en.includes("33 documented credentials"), "Both CV editions must reflect the 33 credential records in the current baseline.");
assert.ok(!ar.includes(">Render<") && !en.includes(">Render<"), "CVs must not list a hosting platform excluded from the current public technology profile.");
assert.match(ar, /اختر «حفظ كملف PDF»/, "Arabic CV must explain how to save the print output as PDF");
assert.match(en, /choose Save as PDF/, "English CV must explain how to save the print output as PDF");
assert.match(css, /@page\{size:A4 portrait;margin:12mm\}/, "CV stylesheet must define clean A4 portrait output");
assert.match(css, /--cv-navy:#0F2958/, "CV print palette must use royal navy #0F2958");
assert.match(css, /--cv-gold:#E5850A/, "CV print palette must use amber #E5850A");
assert.match(css, /body\.resume-page \.top,[\s\S]{0,300}display:none!important/, "CV print output must hide the site navigation header");
assert.match(css, /background:#FFFFFF!important;color:#172033!important/, "CV print output must use a pure white page and readable ink");
assert.match(css, /box-shadow:none!important/, "CV print output must not waste ink on heavy shadows");
assert.match(css, /body\.resume-page \.foot\{[^}]*background:#FFFFFF!important/s, "CV print footer must remain pure white");
assert.match(css, /body\.resume-page \.item\{background:#FFFFFF!important/, "CV print content cards must remain pure white");
assert.match(css, /body\.resume-page \.portrait\{display:block!important/, "CV portrait must remain visible in print output");
assert.match(portfolioCss, /ab2-cv-link/, "About styles must include the CV action treatment");

console.log("About/CV responsive regression checks passed.");

assert.match(about, /aria-label=\{isEn\?"Choose profile journey":"اختر المسار الذي تريد عرضه"\}/, "About track navigation must have a localized accessible label.");
assert.match(about, /aria-pressed=\{track==="professional"\}/, "Professional track state must be exposed to assistive technology.");
assert.match(about, /aria-pressed=\{track==="personal"\}/, "Personal track state must be exposed to assistive technology.");
assert.match(about, /sections:\["نظرة عامة","المسار الأكاديمي","مجالات الاهتمام","المشاريع والمنظومة","التعلم والتطوير","الرؤية والمنهجية"\]/, "Professional content must retain six ordered scan-friendly sections.");
assert.equal((about.match(/date:/g)||[]).length,10,"Arabic and English personal timelines must retain five milestones each.");
assert.doesNotMatch(portfolioCss, /\.ab2-(?:shell|professional|personal|timeline|milestone-card)\{[^}]*max-height/, "About long-form content must not be hidden behind arbitrary height caps.");
const readingFlow = read("../docs/PUBLIC_ABOUT_READING_FLOW_REVIEW.md");
assert.ok(readingFlow.includes("Do not shorten verified content or add an arbitrary height cap."));

assert.ok(about.includes('className="ab2-section-nav"'), "Professional profile must provide an in-page section navigator.");
for (const id of ["overview", "academic", "focus", "work", "learning", "principles"]) {
  assert.ok(about.includes('href={"#ab2-section-"+id}'), "Section navigator must link to " + id);
  assert.ok(about.includes('id={"ab2-section-"+id}'), "Professional section must expose a stable anchor for " + id);
}
assert.match(portfolioCss, /\.ab2-section-nav\{display:flex;gap:8px;overflow-x:auto/, "Section navigation must remain horizontally scrollable on narrow screens.");
assert.match(portfolioCss, /\.ab2-professional-timeline>\.ab2-milestone\{scroll-margin-top:100px\}/, "In-page anchors must account for the sticky site header.");
