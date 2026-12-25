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
  const gitBlob = createHash('sha1').update(Buffer.from('blob ' + bytes.length + '\0')).update(bytes).digest('hex');
  assert.equal(gitBlob, entry.gitBlobSha, 'Git blob fingerprint mismatch: ' + entry.path);
  const sql = bytes.toString('utf8');
  assert.equal(count(sql, /^\s*DROP\b/gim), 0, 'DROP statement is not allowed: ' + entry.id);
  assert.equal(count(sql, /^\s*TRUNCATE\b/gim), 0, 'TRUNCATE statement is not allowed: ' + entry.id);
  assert.equal(count(sql, /^\s*BEGIN\s*;/gim), entry.beginCount, 'BEGIN marker count changed: ' + entry.id);
  assert.equal(count(sql, /^\s*COMMIT\s*;/gim), entry.commitCount, 'COMMIT marker count changed: ' + entry.id);
  assert.equal(count(sql, /^\s*INSERT\s+INTO\b/gim), entry.insertCount, 'INSERT statement count changed: ' + entry.id);
  assert.equal(count(sql, /^\s*UPDATE\b/gim), entry.updateCount, 'UPDATE statement count changed: ' + entry.id);
  assert.equal(count(sql, /^\s*DELETE\s+FROM\b/gim), entry.deleteFromCount, 'DELETE statement count changed: ' + entry.id);
  if (entry.id === '0026_administrator_least_privilege') {
    assert.match(sql, /DELETE FROM public\.role_permissions rp[\s\S]*AND r\.name\s*=\s*'administrator'[\s\S]*AND p\.code\s+IN\s*\(/);
    assert.doesNotMatch(sql, /DELETE FROM public\.admin_user_roles/i);
  } else {
    assert.equal(entry.deleteFromCount, 0, 'Unexpected DELETE FROM statement in ' + entry.id);
  }
}
assert.equal(manifest.migrations.find(x => x.id === '0015_public_catalog_seed').beginCount, 2);

// Verify baseline (0001), 0006-0013, and 0027 PostgreSQL files + cross-engine 0006 provenance.
const baselineBytes = await readFile(resolve('mghal-backend/postgres/0001_initial.sql'));
const baselineSql = baselineBytes.toString('utf8');
assert.match(baselineSql, /CREATE TABLE IF NOT EXISTS _mghal_migrations/i);
assert.equal(count(baselineSql, /^\s*DROP\b/gim), 0, 'DROP statement is not allowed in 0001_initial.sql');

const additionalPostgresFiles = [
  'mghal-backend/postgres/0006_google_follower_identity.sql',
  'mghal-backend/postgres/0007_rate_limit_retention.sql',
  'mghal-backend/postgres/0008_contact_messages.sql',
  'mghal-backend/postgres/0009_contact_inbox_permissions.sql',
  'mghal-backend/postgres/0010_daily_posts.sql',
  'mghal-backend/postgres/0011_daily_posts_media_reels.sql',
  'mghal-backend/postgres/0012_project_stories_follows.sql',
  'mghal-backend/postgres/0013_credentials_catalog_sync.sql',
  'mghal-backend/postgres/0027_administrator_contact_inbox_isolation.sql',
];
for (const filePath of additionalPostgresFiles) {
  const bytes = await readFile(resolve(filePath));
  const sql = bytes.toString('utf8');
  assert.ok(bytes.length > 0, 'Empty PostgreSQL migration file: ' + filePath);
  assert.equal(count(sql, /^\s*DROP\b/gim), 0, 'DROP statement is not allowed: ' + filePath);
  assert.equal(count(sql, /^\s*TRUNCATE\b/gim), 0, 'TRUNCATE statement is not allowed: ' + filePath);
}

// Verify duplicate 0006 provenance: legacy SQLite/D1 vs PostgreSQL remain distinct files.
const [legacy0006, pg0006] = await Promise.all([
  readFile(resolve('mghal-backend/migrations/0006_google_follower_identity.sql'), 'utf8'),
  readFile(resolve('mghal-backend/postgres/0006_google_follower_identity.sql'), 'utf8'),
]);
assert.notEqual(
  createHash('sha256').update(legacy0006).digest('hex'),
  createHash('sha256').update(pg0006).digest('hex'),
  'Legacy SQLite 0006 and PostgreSQL 0006 must remain distinct engine artifacts',
);
assert.match(pg0006, /DO \$migration\$/);
assert.doesNotMatch(legacy0006, /DO \$migration\$/);

for (const legacyFile of [
  'mghal-backend/migrations/0002_admin_permissions.sql',
  'mghal-backend/migrations/0003_project_localization.sql',
  'mghal-backend/migrations/0004_d1_media_storage.sql',
  'mghal-backend/migrations/0005_technology_visibility.sql',
]) {
  const bytes = await readFile(resolve(legacyFile));
  assert.ok(bytes.length > 0, 'Legacy historical migration must remain preserved: ' + legacyFile);
}

console.log('PostgreSQL candidate migration manifest verified: 13 files (0014–0026) + full 0001–0027 lineage & cross-engine 0006 provenance passed.');

