import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const about = read("../app/about/AboutExperience.tsx");
const ar = read("../public/resume.html");
const en = read("../public/en/resume.html");
const css = read("../public/assets/brand-resume.css");
const portfolioCss = read("../app/mghal-portfolio.css");

assert.match(about, /href=\{isEn\?"\/en\/resume\.html":"\/resume\.html"\}/, "About hero must link to the localized CV");
assert.ok(ar.includes('<img class="portrait" src="/profile-gallery/mghal-cultural-portrait-2026.png"'), "Arabic CV must display the current profile portrait");
assert.ok(en.includes('<img class="portrait" src="/profile-gallery/mghal-cultural-portrait-2026.png"'), "English CV must display the current profile portrait");
assert.match(about, /FileText/, "About CV action must include its document icon");
assert.ok(about.includes('id="ab2-professional"'), "Professional journey must have a stable in-page destination");
assert.ok(about.includes('id="ab2-personal"'), "Personal journey must have a stable in-page destination");
assert.doesNotMatch(about, /track\s*===\s*["']professional["']\s*\?/, "Personal biography must not be hidden behind a mutually exclusive track switch");
for (const milestone of ["28 ديسمبر 2006", "9 أغسطس 2016", "2018 – 2022", "2023 – 2024", "2024 – الحاضر"]) {
  assert.ok(about.includes(milestone), `Full Arabic personal journey must retain milestone: ${milestone}`);
}
assert.ok(about.includes("timeline") && about.includes("personalAr"), "Personal journey timeline content must remain present");
assert.match(portfolioCss, /\.ab2-milestone-card p\{[^}]*overflow:visible/s, "Biography paragraphs must not be visually clipped");

assert.match(ar, /26 شهادة/, "Arabic CV must reflect 26 documented credentials");
assert.match(en, /26 documented credentials/, "English CV must reflect 26 documented credentials");
assert.match(ar, /19 مشروع/, "Arabic CV must reflect 19 projects");
assert.match(en, /19 projects/, "English CV must reflect 19 projects");
assert.doesNotMatch(ar, /18 شهادة|18 اعتماد/, "Arabic CV must not retain the obsolete 18-credential count");
assert.doesNotMatch(en, /18 professional credentials|18 verified professional credentials/, "English CV must not retain the obsolete credential count");
assert.match(ar, /data-cv-download/, "Arabic CV must expose a clearly labeled PDF download/print action");
assert.ok(ar.includes('href="/assets/brand-resume.css"'), "Arabic CV must load the refreshed CV stylesheet");
assert.match(en, /data-cv-download/, "English CV must expose a clearly labeled PDF download/print action");
assert.ok(en.includes('href="/assets/brand-resume.css"'), "English CV must load the refreshed CV stylesheet");
assert.match(ar, /اختر «حفظ كملف PDF»/, "Arabic CV must explain how to save the print output as PDF");
assert.match(en, /choose Save as PDF/, "English CV must explain how to save the print output as PDF");
assert.match(css, /@page\s*\{[^}]*A4/s, "CV stylesheet must define A4 print output");
assert.match(css, /#172B4D/, "CV stylesheet must use the M.GH.AL navy palette");
assert.match(css, /#B69A62/, "CV stylesheet must use the M.GH.AL gold palette");
assert.match(portfolioCss, /ab2-cv-link/, "About styles must include the CV action treatment");
assert.match(portfolioCss, /@media\s*\(max-width:\s*420px\)/, "About styles must include narrow-phone layout rules");

console.log("About/CV responsive regression checks passed.");
