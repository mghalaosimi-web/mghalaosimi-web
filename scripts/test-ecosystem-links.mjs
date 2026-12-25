import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const component = read('../app/components/EcosystemOrganizations.tsx');
const homeAr = read('../app/HomePageArabic.tsx');
const homeEn = read('../app/HomePageEnglish.tsx');
const contactAr = read('../app/contact/ContactPageView.tsx');
const contactEn = read('../app/contact/ContactPageEnglish.tsx');
const layout = read('../app/components/PublicDocument.tsx');

const orgUrls = [
  'https://github.com/M-GH-AL-Business-Systems',
  'https://github.com/Alosimi-Education-Technology',
];
for (const url of orgUrls) assert.ok(component.includes(url), 'Organization URL must be present in the shared component: ' + url);
for (const [name, source] of Object.entries({ homeAr, homeEn, contactAr, contactEn })) {
  assert.ok(source.includes('EcosystemOrganizations'), name + ' must include shared organization links.');
}
for (const url of orgUrls) assert.ok(layout.includes(url), 'Global footer must expose organization URL on every route: ' + url);
assert.ok(component.includes("dir={isEn ? 'ltr' : 'rtl'}"), 'Organization links must support RTL and LTR.');
assert.ok(component.includes('noopener noreferrer'), 'External organization links must use safe target attributes.');
console.log('Ecosystem organization links passed: bilingual homepage/contact, global footer, RTL/LTR, safe external links.');
