import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const manifest = JSON.parse(await readFile(resolve('mghal-backend/postgres/migration-manifest-2026-12-19.json'), 'utf8'));
assert.equal(manifest.migrations.length, 13, 'Candidate manifest must cover migrations 0014–0026.');
assert.equal(manifest.migrations[0].id, '0014_public_catalog_normalization');
assert.equal(manifest.migrations.at(-1).id, '0026_administrator_least_privilege');

const count = (source, pattern) => [...source.matchAll(pattern)].length;
for (const entry of manifest.migrations) {
  const bytes = await readFile(resolve(entry.path));
  const gitBlob = createHash('sha1').update(Buffer.from(\`blob \${bytes.length}\\0\`)).update(bytes).digest('hex');
  assert.equal(gitBlob, entry.gitBlobSha, \`Git blob fingerprint mismatch: \${entry.path}\`);
  const sql = bytes.toString('utf8');
  assert.equal(count(sql, /^\\s*DROP\\b/gim), 0, \`DROP statement is not allowed: \${entry.id}\`);
  assert.equal(count(sql, /^\\s*TRUNCATE\\b/gim), 0, \`TRUNCATE statement is not allowed: \${entry.id}\`);
  assert.equal(count(sql, /^\\s*BEGIN\\s*;/gim), entry.beginCount, \`BEGIN marker count changed: \${entry.id}\`);
  assert.equal(count(sql, /^\\s*COMMIT\\s*;/gim), entry.commitCount, \`COMMIT marker count changed: \${entry.id}\`);
  assert.equal(count(sql, /^\\s*INSERT\\s+INTO\\b/gim), entry.insertCount, \`INSERT statement count changed: \${entry.id}\`);
  assert.equal(count(sql, /^\\s*UPDATE\\b/gim), entry.updateCount, \`UPDATE statement count changed: \${entry.id}\`);
  assert.equal(count(sql, /^\\s*DELETE\\s+FROM\\b/gim), entry.deleteFromCount, \`DELETE statement count changed: \${entry.id}\`);
  if (entry.id === '0026_administrator_least_privilege') {
    assert.match(sql, /DELETE FROM public\\.role_permissions rp[\\s\\S]*AND r\\.name='administrator'[\\s\\S]*AND p\\.code IN\\s*\\(/);
    assert.doesNotMatch(sql, /DELETE FROM public\\.admin_user_roles/i);
  } else {
    assert.equal(entry.deleteFromCount, 0, \`Unexpected DELETE FROM statement in \${entry.id}\`);
  }
}
assert.equal(manifest.migrations.find(x => x.id === '0015_public_catalog_seed').beginCount, 2);
console.log('PostgreSQL candidate migration manifest verified: 13 files, Git blob fingerprints and SQL statement guards passed.');
