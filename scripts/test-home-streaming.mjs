import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const arabicPage = read("../app/HomePageArabic.tsx");
const englishPage = read("../app/HomePageEnglish.tsx");
const dynamicSections = read("../app/diaries/HomeDiarySections.tsx");
const styles = read("../app/home.css");

assert.ok(!arabicPage.includes("getDailyPosts"), "The root page must not await the optional diary database query");
assert.ok(arabicPage.includes('<Suspense fallback={<HomeDiarySectionsFallback locale="ar" />}>'), "Arabic homepage must declare a Suspense fallback");
assert.ok(arabicPage.includes('<HomeDiarySections locale="ar" />'), "Arabic homepage must render the dynamic section inside Suspense");
assert.match(englishPage, /export default function HomePageEnglish\(\)/, "English homepage must not receive a pre-fetched diary payload");
assert.ok(englishPage.includes('<Suspense fallback={<HomeDiarySectionsFallback locale="en" />}>'), "English homepage must declare a Suspense fallback");
assert.ok(englishPage.includes('<HomeDiarySections locale="en" />'), "English homepage must render the dynamic section inside Suspense");
assert.match(dynamicSections, /await listPublicDiaries\(50\)/, "The optional diary read must use the shared cache inside the suspended server component");
assert.ok(dynamicSections.includes("<DiariesExperience posts={posts}"), "The suspended section must preserve the existing diary component and its empty-data fallback");
assert.ok(styles.includes(".home-dynamic-loading"), "A bounded loading fallback must be styled");
console.log("Homepage streaming contract passed for Arabic and English shells.");
