import test from 'node:test';
import assert from 'node:assert/strict';
import apiHandler from '../../api-handler.mjs';

const publicOrigin = 'https://mghalaosimi-web.vercel.app';
const adminOrigin = 'https://mghal-admin.m-gh-alaosimi.workers.dev';

function request(method, origin) {
  return new Request('https://mghalaosimi-web.vercel.app/api/admin/dashboard', {
    method,
    headers: {
      Origin: origin,
      ...(method === 'OPTIONS' ? { 'Access-Control-Request-Method': 'GET' } : {}),
    },
  });
}

function environment(allowedOrigins) {
  return { ALLOWED_ORIGINS: allowedOrigins };
}

test('allows the exact independent admin origin in CORS preflight', async () => {
  const response = await apiHandler.fetch(
    request('OPTIONS', adminOrigin),
    environment(publicOrigin + ',' + adminOrigin),
  );

  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), adminOrigin);
  assert.match(response.headers.get('access-control-allow-headers') || '', /Authorization/i);
  assert.match(response.headers.get('access-control-allow-methods') || '', /GET/);
});

test('does not grant CORS access to an origin outside the exact allow-list', async () => {
  const response = await apiHandler.fetch(
    request('OPTIONS', adminOrigin),
    environment(publicOrigin),
  );

  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
});

test('rejects actual admin API requests from a non-allow-listed origin', async () => {
  const response = await apiHandler.fetch(
    request('GET', adminOrigin),
    environment(publicOrigin),
  );

  assert.equal(response.status, 403);
});

test('does not treat a wildcard as permission to reflect arbitrary origins', async () => {
  const response = await apiHandler.fetch(
    request('OPTIONS', adminOrigin),
    environment('*'),
  );

  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
});
