import assert from 'node:assert/strict';
import test from 'node:test';

const actions = new Set([
  'create', 'edit', 'publish', 'hide', 'unpublish', 'restore',
  'archive', 'delete', 'reorder', 'media.replace',
]);
const resourceTypes = new Set([
  'article', 'diary', 'project', 'credential', 'research',
  'photo', 'skill', 'organization', 'site-profile', 'media',
]);
const localeSet = new Set(['ar', 'en']);
const localeIndependentResourceTypes = new Set(['media']);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const utcTimestampPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

const validEvents = [
  ['article publish', { schemaVersion: 1, eventId: 'evt-article-001', occurredAt: '2026-12-24T18:50:00.000Z', action: 'publish', resource: { type: 'article', id: 'article-1', slug: 'approved-paper', locales: ['ar', 'en'] }, revision: 'rev-2', visibility: 'public', idempotencyKey: 'idem-article-001' }],
  ['diary archive', { schemaVersion: 1, eventId: 'evt-diary-002', occurredAt: '2026-12-24T18:50:00.000Z', action: 'archive', resource: { type: 'diary', id: 'diary-2', slug: 'field-notes', locales: ['ar'] }, revision: 'rev-3', visibility: 'private', idempotencyKey: 'idem-diary-002' }],
  ['media replacement', { schemaVersion: 1, eventId: 'evt-media-003', occurredAt: '2026-12-24T18:50:00.000Z', action: 'media.replace', resource: { type: 'media', id: 'media-3', slug: 'asset-3', locales: [] }, revision: 'rev-4', visibility: 'public', idempotencyKey: 'idem-media-003' }],
];

function validate(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event)) return false;
  const keys = ['schemaVersion','eventId','occurredAt','action','resource','revision','visibility','idempotencyKey'];
  if (Object.keys(event).sort().join('|') !== keys.sort().join('|')) return false;
  if (event.schemaVersion !== 1 || !actions.has(event.action)) return false;
  if (!event.resource || typeof event.resource !== 'object' || Array.isArray(event.resource)) return false;
  if (!resourceTypes.has(event.resource.type)) return false;
  if (typeof event.eventId !== 'string' || !/^[A-Za-z0-9_-]{8,80}$/.test(event.eventId)) return false;
  if (typeof event.idempotencyKey !== 'string' || !/^[A-Za-z0-9_-]{8,100}$/.test(event.idempotencyKey)) return false;
  if (typeof event.revision !== 'string' || event.revision.length < 1 || event.revision.length > 128) return false;
  if (!['public','private','unknown'].includes(event.visibility)) return false;
  if (typeof event.occurredAt !== 'string' || !utcTimestampPattern.test(event.occurredAt)) return false;
  const occurredAt = new Date(event.occurredAt);
  if (Number.isNaN(occurredAt.getTime()) || occurredAt.toISOString() !== event.occurredAt) return false;
  const resource = event.resource;
  if (Object.keys(resource).sort().join('|') !== ['id','locales','slug','type'].sort().join('|')) return false;
  if (typeof resource.id !== 'string' || resource.id.length < 1 || resource.id.length > 128) return false;
  if (typeof resource.slug !== 'string' || resource.slug.length < 1 || resource.slug.length > 120 || !slugPattern.test(resource.slug)) return false;
  if (!Array.isArray(resource.locales) || resource.locales.some(locale => !localeSet.has(locale))) return false;
  if (resource.locales.length === 0 && !localeIndependentResourceTypes.has(resource.type)) return false;
  if (new Set(resource.locales).size !== resource.locales.length) return false;
  if (Buffer.byteLength(JSON.stringify(event), 'utf8') > 8192) return false;
  return true;
}

test('all lifecycle fixture events conform to the v1 event envelope', () => {
  for (const [name, event] of validEvents) assert.equal(validate(event), true, name);
});

test('all required lifecycle actions are represented in the contract vocabulary', () => {
  for (const action of ['create','edit','publish','hide','unpublish','restore','archive','delete','reorder','media.replace']) assert.ok(actions.has(action), action);
});

test('unknown action, resource type, locale, version and extra caller-controlled fields are rejected', () => {
  const base = structuredClone(validEvents[0][1]);
  for (const mutate of [
    e => { e.action = 'drop-table'; },
    e => { e.resource.type = 'admin-session'; },
    e => { e.resource.locales = ['fr']; },
    e => { e.schemaVersion = 99; },
    e => { e.path = '/arbitrary'; },
    e => { e.tags = ['caller:controlled']; },
  ]) {
    const event = structuredClone(base);
    mutate(event);
    assert.equal(validate(event), false);
  }
});

test('invalid slugs, duplicate locales, non-UTC timestamps and oversized payloads are rejected', () => {
  const mutations = [
    e => { e.resource.slug = '../private'; },
    e => { e.resource.locales = ['ar','ar']; },
    e => { e.occurredAt = '2026-12-24T18:50:00+03:00'; },
    e => { e.occurredAt = '2026-12-24 18:50:00Z'; },
    e => { e.occurredAt = '2026-02-30T18:50:00.000Z'; },
    e => { e.resource.id = 'x'.repeat(9000); },
  ];
  for (const mutate of mutations) {
    const event = structuredClone(validEvents[0][1]);
    mutate(event);
    assert.equal(validate(event), false);
  }
});

test('empty locale arrays are accepted only for locale-independent media resources', () => {
  const media = structuredClone(validEvents[2][1]);
  media.resource.locales = [];
  assert.equal(validate(media), true, 'media is locale-independent');

  for (const type of ['article', 'diary', 'project', 'credential', 'research', 'photo', 'skill', 'organization', 'site-profile']) {
    const event = structuredClone(validEvents[0][1]);
    event.resource.type = type;
    event.resource.locales = [];
    assert.equal(validate(event), false, type + ' requires at least one affected locale');
  }
});

test('event identity and idempotency keys are mandatory and bounded', () => {
  const event = structuredClone(validEvents[0][1]);
  event.eventId = '';
  assert.equal(validate(event), false);
  const second = structuredClone(validEvents[0][1]);
  second.idempotencyKey = 'x'.repeat(101);
  assert.equal(validate(second), false);
});

test('malformed or incomplete nested resource envelopes are rejected without throwing', () => {
  const mutations = [
    e => { e.resource = null; },
    e => { e.resource = 'article'; },
    e => { delete e.resource.slug; },
    e => { delete e.resource.locales; },
    e => { e.resource.locales = null; },
  ];
  for (const mutate of mutations) {
    const event = structuredClone(validEvents[0][1]);
    mutate(event);
    assert.doesNotThrow(() => assert.equal(validate(event), false));
  }
});
