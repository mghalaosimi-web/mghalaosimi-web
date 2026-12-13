import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pages = [
  { path: "public/education.html", locale: "ar", canonical: "/education" },
  { path: "public/en/education.html", locale: "en", canonical: "/en/education" },
  { path: "education.html", locale: "ar", canonical: "/education.html" },
  { path: "en/education.html", locale: "en", canonical: "/en/education.html" },
];
const requiredShared = [
  "/assets/education-page.css",
  "https://mus.edu.ye/",
  "M.GH.AL Technology Ecosystem",
  "rel=\"canonical\"",
  "hreflang=\"ar\"",
  "hreflang=\"en\"",
  "hreflang=\"x-default\"",
  "edu-institution",
  "edu-courses",
  "edu-focus",
];
for (const page of pages) {
  const html = readFileSync(page.path, "utf8");
  for (const value of requiredShared) assert.ok(html.includes(value), `${page.path}: missing ${value}`);
  assert.ok(html.includes(`lang="${page.locale}"`), `${page.path}: wrong language`);
  assert.ok(html.includes(`href="https://mghalaosimi-web.vercel.app${page.canonical}"`), `${page.path}: canonical mismatch`);
  assert.ok(html.includes("independent") || html.includes("مستقلة"), `${page.path}: institutional independence missing`);
  assert.ok(html.includes(page.locale === "en" ? "Al-Manar College for Science and Technology" : "كلية المنار للعلوم والتكنولوجيا"), `${page.path}: institution name missing`);
  assert.ok(html.includes("aria-labelledby"), `${page.path}: semantic section labels missing`);
}
const ar = readFileSync("public/education.html", "utf8");
const en = readFileSync("public/en/education.html", "utf8");
const coursePairs = [
  ["تحليل وتصميم النظم", "Systems Analysis & Design"],
  ["أساسيات تطوير البرمجيات", "Software Development Fundamentals"],
  ["إدارة مشاريع تقنية المعلومات", "IT Project Management"],
  ["الحوسبة السحابية", "Cloud Computing"],
  ["الأدلة الجنائية الرقمية", "Digital Forensics"],
  ["تطوير الويب وأمنه", "Web Development & Security"],
];
for (const [a, b] of coursePairs) {
  assert.ok(ar.includes(a), `Arabic course missing: ${a}`);
  assert.ok(en.includes(b), `English course missing: ${b}`);
}
const css = readFileSync("public/assets/education-page.css", "utf8");
for (const token of ["@media(max-width:640px)", "@media(max-width:900px)", "prefers-reduced-motion", 'data-theme="dark"', ".edu-focus", ".edu-facts"]) {
  assert.ok(css.includes(token), `Education stylesheet missing ${token}`);
}
assert.ok(!/Cybersecurity Specialist|متخصص الأمن السيبراني/i.test(ar + en), "Do not label the profile owner a cybersecurity specialist");
console.log("Education page v2 checks passed: 4 localized source/output pages, canonical/hreflang, independent institution, verified coursework, responsive and dark-theme styling.");
