test('removes legacy sslmode query flags while preserving other PostgreSQL connection options', () => {
  const normalized = normalizePostgresConnectionString(
    'postgresql://app:placeholder@ep.example.neon.tech/mghal?sslmode=require&channel_binding=require&application_name=mghal',
  );
  const parsed = new URL(normalized);

  assert.equal(parsed.searchParams.has('sslmode'), false);
  assert.equal(parsed.searchParams.get('channel_binding'), 'require');
  assert.equal(parsed.searchParams.get('application_name'), 'mghal');
  assert.equal(parsed.hostname, 'ep.example.neon.tech');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { handleMghalApiRequest, getPublicSitemapEntries } from '../../../lib/mghal-api-runtime.mjs';
import { normalizePostgresConnectionString } from '../postgres-adapter.mjs';

test('API fails closed when a preview deployment has no isolated database URL', async () => {
  const response = await handleMghalApiRequest(
    new Request('https://preview.example.vercel.app/api/public/projects'),
    { path: ['public', 'projects'] },
    { environment: {}, getPool: () => null },
  );

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    error: { code: 'DATABASE_NOT_CONFIGURED', message: 'The application database is not configured.' },
  });
});

test('dispatches API requests internally and preserves method, query, auth, visitor token and body', async () => {
  let captured;
  const apiHandler = {
    async fetch(request, environment) {
      captured = { request, environment };
      return Response.json({ ok: true }, { status: 201 });
    },
  };

  const response = await handleMghalApiRequest(
    new Request('https://mghalaosimi-web.vercel.app/api/admin/projects?status=published', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: 'Bearer session-token',
        'x-visitor-token': 'visitor-token',
        'x-forwarded-for': '198.51.100.8, 203.0.113.7',
        'x-client-ip': '192.0.2.200',
      },
      body: JSON.stringify({ name: 'M.GH.AL' }),
    }),
    { path: ['admin', 'projects'] },
    {
      environment: {
        DATABASE_URL: 'postgresql://test.invalid/db',
        ALLOWED_ORIGINS: 'https://mghalaosimi-web.vercel.app',
        VERCEL_ENV: 'production',
      },
      getPool: () => ({ query: async () => ({ rows: [{ ok: 1 }] }) }),
      apiHandler,
    },
  );

  assert.equal(response.status, 201);
  assert.equal(captured.request.url, 'https://mghalaosimi-web.vercel.app/api/admin/projects?status=published');
  assert.equal(captured.request.method, 'POST');
  assert.equal(captured.request.headers.get('authorization'), 'Bearer session-token');
  assert.equal(captured.request.headers.get('x-visitor-token'), 'visitor-token');
  assert.equal(captured.request.headers.get('x-client-ip'), '203.0.113.7');
  assert.deepEqual(await captured.request.json(), { name: 'M.GH.AL' });
  assert.equal(captured.environment.VERCEL_ENV, 'production');
  assert.ok(captured.environment.DB);
});

test('readiness verifies the database using SELECT 1', async () => {
  let statement;
  const response = await handleMghalApiRequest(
    new Request('https://mghalaosimi-web.vercel.app/api/ready'),
    { path: ['ready'] },
    {
      environment: { DATABASE_URL: 'configured' },
      getPool: () => ({
        async query(sql) {
          statement = sql;
          return { rows: [{ ok: 1 }] };
        },
      }),
    },
  );

  assert.equal(statement, 'SELECT 1 AS ok');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ready', database: 'connected' });
});

test('rejects unsupported methods and unknown paths without database access', async () => {
  let poolRequested = false;
  const dependencies = {
    environment: {},
    getPool: () => { poolRequested = true; return null; },
  };

  const methodResponse = await handleMghalApiRequest(
    new Request('https://example.vercel.app/api/public/projects', { method: 'PUT' }),
    { path: ['public', 'projects'] },
    dependencies,
  );
  assert.equal(methodResponse.status, 405);

  const pathResponse = await handleMghalApiRequest(
    new Request('https://example.vercel.app/api/internal/secret'),
    { path: ['internal', 'secret'] },
    dependencies,
  );
  assert.equal(pathResponse.status, 404);
  assert.equal(poolRequested, false);
});

test('rejects oversized request bodies before dispatch', async () => {
  const body = new Uint8Array(2_500_001);
  const response = await handleMghalApiRequest(
    new Request('https://example.vercel.app/api/public/comments', {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body,
    }),
    { path: ['public', 'comments'] },
    {
      environment: { DATABASE_URL: 'configured' },
      getPool: () => ({ query: async () => ({ rows: [{ ok: 1 }] }) }),
      apiHandler: { fetch: async () => { throw new Error('must not dispatch'); } },
    },
  );

  assert.equal(response.status, 413);
  assert.deepEqual(await response.json(), {
    error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large.' },
  });
});


test('stops reading an oversized streaming request body as soon as the limit is crossed', async () => {
  let pulls = 0;
  let cancelled = false;
  const stream = new ReadableStream({
    pull(controller) {
      pulls += 1;
      if (pulls === 1) controller.enqueue(new Uint8Array(1_500_000));
      else if (pulls === 2) controller.enqueue(new Uint8Array(1_000_001));
      else controller.enqueue(new Uint8Array(1));
    },
    cancel() {
      cancelled = true;
    },
  }, { highWaterMark: 0 });

  const response = await handleMghalApiRequest(
    new Request('https://mghalaosimi-web.vercel.app/api/public/comments', {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: stream,
      duplex: 'half',
    }),
    { path: ['public', 'comments'] },
    {
      environment: { DATABASE_URL: 'configured' },
      getPool: () => ({ query: async () => ({ rows: [{ ok: 1 }] }) }),
      apiHandler: { fetch: async () => { throw new Error('must not dispatch'); } },
    },
  );

  assert.equal(response.status, 413);
  assert.deepEqual(await response.json(), {
    error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large.' },
  });
  assert.equal(cancelled, true);
  assert.equal(pulls, 2);
});


test('dynamic sitemap distinguishes an unconfigured database from a valid empty dataset', async () => {
  const unavailable = await getPublicSitemapEntries({ getPool: () => null });
  assert.deepEqual(unavailable, { articles: [], diaries: [], unavailable: true });

  const empty = await getPublicSitemapEntries({
    getPool: () => ({ query: async () => ({ rows: [] }) }),
  });
  assert.deepEqual(empty, { articles: [], diaries: [], unavailable: false });
});

test('dynamic sitemap marks partial query failures unavailable instead of returning a valid empty sitemap', async () => {
  const result = await getPublicSitemapEntries({
    getPool: () => ({
      query: async (sql) => {
        if (sql.includes('FROM daily_posts')) throw Object.assign(new Error('injected dependency failure'), { code: 'ECONNRESET' });
        return { rows: [] };
      },
    }),
  });
  assert.deepEqual(result, { articles: [], diaries: [], unavailable: true });
});
