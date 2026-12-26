import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const script=readFileSync(new URL('../scripts/capture-accessibility-audit.mjs',import.meta.url),'utf8');
const docs=readFileSync(new URL('../docs/PUBLIC_ACCESSIBILITY_BASELINE.md',import.meta.url),'utf8');
for(const route of ['/','/en','/about','/en/about','/skills','/en/skills','/projects','/en/projects','/labs','/en/labs','/research','/en/research','/credentials','/en/credentials','/photos','/en/photos','/contact','/en/contact','/diaries','/en/diaries','/institutions','/en/institutions','/organizations','/en/organizations','/edunivora','/en/edunivora'])assert.ok(script.includes("'"+route+"'"),'Missing route '+route);
assert.ok(script.includes("const themes=['dark','light']"));
for(const width of [320,375,430,768,1024,1440])assert.ok(script.includes(`width:${width}`),`Accessibility axe matrix is missing ${width}px coverage.`);
assert.ok(script.includes("wcag22aa")&&script.includes("axe.run"));
assert.ok(script.includes("waitForFunction(expected=>document.documentElement.getAttribute('data-mghal-theme')===expected,theme"), 'Accessibility audit must wait for the requested theme to be applied before measuring contrast.');
assert.ok(script.includes('documentTheme'), 'Accessibility evidence must record the computed root theme state.');
assert.ok(script.includes("artifacts/accessibility-audit.json"));
assert.ok(script.includes('local candidate production build; it does not validate the live production deployment.')&&!script.includes('currently deployed site and may not contain the candidate branch changes'),'Accessibility report must describe the local candidate audit target accurately.');
assert.ok(docs.includes('manual keyboard, screen-reader'));
assert.ok(script.includes("http://127.0.0.1:3000")&&script.includes("node_modules/next/dist/bin/next"),'Default accessibility measurement must audit the locally built candidate.');
for(const path of ['../app/components/LoadingShell.tsx','../app/components/NotFoundShell.tsx']){const source=readFileSync(new URL(path,import.meta.url),'utf8');assert.ok(source.includes('#5B6678')&&!source.includes('#64748b'),'Loading and 404 fallback text must use the AA-safe muted foreground.');}
console.log('Accessibility baseline contract passed: WCAG tags, locale/theme/viewport coverage and manual-review limits.');
