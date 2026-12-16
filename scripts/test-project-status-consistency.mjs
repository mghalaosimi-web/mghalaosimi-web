import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const registry = read('data/projects.ts');
const skills = read('app/skills/SkillsExplorer.tsx');
const homeEn = read('app/HomePageEnglish.tsx');

assert.match(registry, /slug:'mghal-digital-os'[\s\S]*?status:'مرحلة تأسيس وقيد التطوير · غير معتمد كجاهز للإنتاج'[\s\S]*?statusEn:'Foundation and in development · not declared production-ready'/);
assert.doesNotMatch(skills, /featuredProjectCopy/);
assert.match(skills, /en\?project\.statusEn:project\.status/);
assert.match(skills, /en\?project\.summaryEn:project\.summary/);
assert.doesNotMatch(homeEn, /const projectCopy/);
assert.match(homeEn, /project\.statusEn/);
assert.match(homeEn, /project\.summaryEn/);

console.log('Project status localization consistency checks passed.');
