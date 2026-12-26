import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const runner = readFileSync(new URL('../scripts/run-public-experience-acceptance.mjs', import.meta.url), 'utf8');
const doc = readFileSync(new URL('../docs/PUBLIC_EXPERIENCE_ACCEPTANCE_RUNNER.md', import.meta.url), 'utf8');
const matrix = readFileSync(new URL('../scripts/capture-content-matrix.mjs', import.meta.url), 'utf8');
const aboutCapture = readFileSync(new URL('../scripts/capture-about-acceptance.mjs', import.meta.url), 'utf8');

for (const command of ["['run','lint']", "['run','typecheck']", "['run','build']"]) {
  assert.ok(runner.includes(command), 'Missing acceptance gate ' + command);
}

assert.ok(
  runner.includes("path.join(process.cwd(),'artifacts','public-experience-acceptance')"),
  'Acceptance artifacts must use the documented output directory.',
);
assert.ok(
  runner.includes("path.join(outputDir,'summary.json')"),
  'The runner must write a machine-readable JSON summary.',
);
assert.ok(
  runner.includes("path.join(outputDir,'summary.md')"),
  'The runner must write a Markdown summary.',
);
assert.ok(runner.includes("if(report.failed)process.exitCode=1"), 'Any failed gate must fail the consolidated runner.');
assert.ok(runner.includes("status:exitCode===0?'passed':'failed'"), 'Each command must record its outcome.');
assert.ok(doc.includes('Candidate-build browser accessibility/performance captures and manual review remain separate gates'));
for (const width of [320,375,430,768,1024,1440]) assert.ok(matrix.includes(`width:${width}`), `Responsive acceptance is missing ${width}px coverage.`);
for (const route of ["['photos','/photos']", "['posts','/posts']", "['organizations','/organizations']", "['institutions','/institutions']", "['edunivora','/edunivora']"]) assert.ok(matrix.includes(route), `Responsive acceptance is missing route ${route}.`);
assert.ok(matrix.includes('screenshotCount,360'), 'Responsive acceptance must enforce all 336 route screenshots and 24 Labs modal screenshots.');
assert.ok(aboutCapture.includes("path:'/en/about'") && aboutCapture.includes("homePath:'/en'") && aboutCapture.includes("page.goto(baseURL+locale.path"), 'English About acceptance must use the explicit /en/about route and /en home route; Arabic must use /about and /.');

console.log('Consolidated acceptance contract passed: lint, typecheck, build, per-command logs and fail-closed summary.');
