import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readmes = readFileSync(new URL('../data/project-readmes.ts', import.meta.url), 'utf8');
const projects = readFileSync(new URL('../data/projects.ts', import.meta.url), 'utf8');
const detail = readFileSync(new URL('../app/projects/[slug]/ProjectDetailView.tsx', import.meta.url), 'utf8');
const renderer = readFileSync(new URL('../app/projects/[slug]/ReadmeRenderer.tsx', import.meta.url), 'utf8');

const readmeSlugs = [...readmes.matchAll(/^\s*"([^"]+)":\s*"/gm)].map((match) => match[1]);
const projectSlugs = [...projects.matchAll(/slug:'([^']+)'/g)].map((match) => match[1]);

assert.equal(projectSlugs.length, 19, 'The project registry must contain all 19 approved project entries.');
assert.equal(readmeSlugs.length, 19, 'Every project must have its complete README source snapshot.');
assert.deepEqual([...readmeSlugs].sort(), [...projectSlugs].sort(), 'README snapshots must map one-to-one to the current project registry.');
assert.ok(detail.includes('projectReadmesBySlug[slug]'), 'Project detail pages must render the full README snapshot, not a shortened summary.');
assert.ok(detail.includes('repoUrl={p.readme}'), 'Relative assets must use the exact README URL and its branch.');
assert.ok(renderer.includes('https://raw.githubusercontent.com/') && renderer.includes('/blob/'), 'Images and repository links must resolve against the source repository and branch.');
assert.ok(renderer.includes("['https:', 'http:', 'mailto:']") && renderer.includes("['https:', 'http:']"), 'Links and images must use explicit protocol allow-lists.');
assert.ok(renderer.includes("candidate.startsWith('//')") && renderer.includes('u0000-') && renderer.includes('u001f'), 'Protocol-relative and control-character-obfuscated destinations must be rejected.');
assert.ok(renderer.includes("part === '..'") && !renderer.includes('/main/'), 'Relative paths must reject traversal and must not assume the main branch.');
assert.ok(renderer.includes('noopener noreferrer nofollow') && renderer.includes('referrerPolicy="no-referrer"'), 'External links and images must use safe browser attributes.');

console.log('Project README checks passed: 19/19 complete README snapshots are wired to project details; URL allow-list and source-branch resolution contracts are present.');
