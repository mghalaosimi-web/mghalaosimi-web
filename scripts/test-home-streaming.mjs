import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const arabicPage = read("../app/page.tsx");
const englishPage = read("../app/HomePageEnglish.tsx");
const dynamicSections = read("../app/diaries/HomeDiarySections.tsx");
const styles = read("../app/home.css");

assert.ok(!arabicPage.includes("getDailyPosts"), "The root page must not await the optional diary database query");
assert.match(arabicPage, /<Suspense fallback={<HomeDiarySectionsFallback locale="ar" \/>}>[\s\S]*?<HomeDiarySections locale="ar" \/>[\s\S]*?<\/Suspense>/, "Arabic homepage must stream its dynamic diary section behind Suspense");
assert.match(englishPage, /export default function HomePageEnglish\(\)/, "English homepage must not receive a pre-fetched diary payload");
assert.match(englishPage, /<Suspense fallback={<HomeDiarySectionsFallback locale="en" \/>}>[\s\S]*?<HomeDiarySections locale="en" \/>[\s\S]*?<\/Suspense>/, "English homepage must stream its dynamic diary section behind Suspense");
assert.match(dynamicSections, /await getDailyPosts\(50\)/, "The optional data query must remain inside the suspended server component");
assert.ok(dynamicSections.includes("<DiariesExperience posts={posts}"), "The suspended section must preserve the existing diary component and its empty-data fallback");
assert.ok(styles.includes(".home-dynamic-loading"), "A bounded loading fallback must be styled");
console.log("Homepage streaming contract passed for Arabic and English shells.");
