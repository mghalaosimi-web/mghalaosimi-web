import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const runner = readFileSync(new URL('../scripts/run-public-experience-acceptance.mjs', import.meta.url), 'utf8');
const doc = readFileSync(new URL('../docs/PUBLIC_EXPERIENCE_ACCEPTANCE_RUNNER.md', import.meta.url), 'utf8');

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
assert.ok(doc.includes('Browser capture, deployed performance baseline and manual review remain separate gates'));

console.log('Consolidated acceptance contract passed: lint, typecheck, build, per-command logs and fail-closed summary.');
