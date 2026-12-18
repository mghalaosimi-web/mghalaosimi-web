import { Pool } from 'pg';
import apiHandler from '../mghal-backend/api-handler.mjs';
import { PgPreparedDatabase, normalizePostgresConnectionString } from '../mghal-backend/node/postgres-adapter.mjs';
import { checkReadiness } from '../mghal-backend/node/health.mjs';

const POOL_KEY = Symbol.for('mghal.vercel.postgres.pool');
const MAX_BODY_BYTES = 2_500_000;
const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST', 'PATCH', 'DELETE', 'OPTIONS']);

function getDatabasePool(environment) {
  const connectionString = environment.DATABASE_URL;
  if (typeof connectionString !== 'string' || !connectionString.trim()) return null;

  if (!globalThis[POOL_KEY]) {
    const pool = new Pool({
      connectionString: normalizePostgresConnectionString(connectionString),
      max: 2,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 5_000,
      allowExitOnIdle: true,
      ssl: { rejectUnauthorized: true },
    });

    pool.on('error', (error) => {
      console.error('M.GH.AL PostgreSQL pool error:', error?.code || 'UNKNOWN');
    });

    globalThis[POOL_KEY] = pool;
  }

  return globalThis[POOL_KEY];
}


export async function getDailyPosts(limit = 20) {
  const pool = getDatabasePool(process.env);
  if (!pool) return [];
  const safeLimit = Number.isFinite(Number(limit)) ? Math.max(1, Math.min(50, Math.trunc(Number(limit)))) : 20;
  try {
    const result = await pool.query(
      'SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM daily_posts ORDER BY created_at DESC LIMIT $1',
      [safeLimit],
    );
    return result.rows.map((row) => ({ ...row, likesCount: Number(row.likesCount || 0) }));
  } catch (error) {
    if (error?.code !== '42P01') console.error('M.GH.AL diary read failed:', error?.code || 'UNKNOWN');
    return [];
  }
}


export async function getPublicSitemapEntries() {
  const pool = getDatabasePool(process.env);
  if (!pool) return { articles: [], diaries: [] };

  try {
    const [articles, diaries] = await Promise.all([
      pool.query(
        "SELECT slug, locale, published_at AS \"lastModified\" FROM articles WHERE status = 'Published' AND published_at IS NOT NULL ORDER BY published_at DESC LIMIT 5000",
      ),
      pool.query(
        'SELECT slug, created_at AS "lastModified" FROM daily_posts ORDER BY created_at DESC LIMIT 5000',
      ),
    ]);
    return { articles: articles.rows, diaries: diaries.rows };
  } catch (error) {
    console.error('M.GH.AL public sitemap read failed:', error?.code || 'UNKNOWN');
    return { articles: [], diaries: [] };
  }
}

export async function getPublishedArticles(locale = 'ar', limit = 50) {
  const safeLocale = locale === 'en' ? 'en' : 'ar';
  const safeLimit = Number.isFinite(Number(limit)) ? Math.max(1, Math.min(50, Math.trunc(Number(limit)))) : 50;
  const pool = getDatabasePool(process.env);
  if (!pool) return [];

  try {
    const result = await pool.query(
      'SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.category_id AS "categoryId",a.cover_media_id AS "coverMediaId",m.public_url AS "coverImageUrl",a.seo_title AS "seoTitle",a.seo_description AS "seoDescription",a.published_at AS "publishedAt" FROM articles a LEFT JOIN media m ON m.id = a.cover_media_id WHERE a.status = $1 AND a.published_at IS NOT NULL AND a.locale = $2 ORDER BY a.published_at DESC, a.id DESC LIMIT $3',
      ['Published', safeLocale, safeLimit],
    );
    return result.rows;
  } catch (error) {
    if (error?.code !== '42P01') console.error('M.GH.AL published article read failed:', error?.code || 'UNKNOWN');
    return [];
  }
}

export async function getPublishedArticleBySlug(slug, locale = 'ar') {
  const safeSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(safeSlug) || safeSlug.length > 120) return null;
  const safeLocale = locale === 'en' ? 'en' : 'ar';
  const pool = getDatabasePool(process.env);
  if (!pool) return null;

  try {
    const result = await pool.query(
      'SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.body,a.category_id AS "categoryId",a.cover_media_id AS "coverMediaId",m.public_url AS "coverImageUrl",a.seo_title AS "seoTitle",a.seo_description AS "seoDescription",a.published_at AS "publishedAt",(SELECT array_agg(DISTINCT other.locale) FROM articles other WHERE other.slug = a.slug AND other.status = 'Published' AND other.published_at IS NOT NULL) AS "availableLocales" FROM articles a LEFT JOIN media m ON m.id = a.cover_media_id WHERE a.slug = $1 AND a.locale = $2 AND a.status = $3 AND a.published_at IS NOT NULL LIMIT 1',
      [safeSlug, safeLocale, 'Published'],
    );
    return result.rows[0] || null;
  } catch (error) {
    if (error?.code !== '42P01') console.error('M.GH.AL article detail read failed:', error?.code || 'UNKNOWN');
    return null;
  }
}

export async function getDailyPostBySlug(slug) {
  const safeSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(safeSlug) || safeSlug.length > 100) return null;

  const pool = getDatabasePool(process.env);
  if (!pool) return null;

  try {
    const result = await pool.query(
      'SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM daily_posts WHERE slug = $1 LIMIT 1',
      [safeSlug],
    );
    const row = result.rows[0];
    return row ? { ...row, likesCount: Number(row.likesCount || 0) } : null;
  } catch (error) {
    if (error?.code !== '42P01') console.error('M.GH.AL diary detail read failed:', error?.code || 'UNKNOWN');
    return null;
  }
}

export async function getUnifiedFeed(locale = 'ar', limit = 50) {
  const safeLocale = locale === 'en' ? 'en' : 'ar';
  const safeLimit = Number.isFinite(Number(limit)) ? Math.max(1, Math.min(100, Math.trunc(Number(limit)))) : 50;
  const pool = getDatabasePool(process.env);
  if (!pool) return [];

  const safeRows = async (sql, params, label) => {
    try {
      const result = await pool.query(sql, params);
      return result.rows;
    } catch (error) {
      if (error?.code !== '42P01') console.error('M.GH.AL timeline ' + label + ' read failed:', error?.code || 'UNKNOWN');
      return [];
    }
  };

  const [diaries, articles, projects, achievements, credentials, education] = await Promise.all([
    getDailyPosts(Math.min(50, safeLimit)),
    getPublishedArticles(safeLocale, Math.min(50, safeLimit)),
    safeRows(
      'SELECT DISTINCT ON (p.slug) p.id,p.slug,CASE WHEN $1 = \'ar\' THEN COALESCE(NULLIF(p.name_ar, \'\'),p.name) ELSE p.name END AS title,CASE WHEN $1 = \'ar\' THEN COALESCE(NULLIF(p.short_description_ar, \'\'),p.short_description) ELSE p.short_description END AS excerpt,p.status,p.created_at AS "publishedAt",m.public_url AS "imageUrl" FROM projects p LEFT JOIN media m ON m.id = p.cover_media_id WHERE p.is_published = 1 ORDER BY p.slug,(p.locale = $1) DESC,p.created_at DESC LIMIT $2',
      [safeLocale, safeLimit],
      'projects',
    ),
    safeRows(
      'SELECT a.id,a.slug,a.title,a.description AS excerpt,a.achieved_at AS "publishedAt",m.public_url AS "imageUrl" FROM achievements a LEFT JOIN media m ON m.id = a.media_id WHERE a.is_published = 1 AND a.achieved_at IS NOT NULL ORDER BY a.achieved_at DESC,a.id DESC LIMIT $1',
      [safeLimit],
      'achievements',
    ),
    safeRows(
      'SELECT c.id,c.slug,c.title,c.description AS excerpt,c.issued_at AS "publishedAt",m.public_url AS "imageUrl" FROM certificates c LEFT JOIN media m ON m.id = c.image_media_id WHERE c.is_published = 1 AND c.issued_at IS NOT NULL ORDER BY c.issued_at DESC,c.id DESC LIMIT $1',
      [safeLimit],
      'credentials',
    ),
    safeRows(
      'SELECT e.id,e.institution AS title,COALESCE(e.description,e.degree,e.field_of_study) AS excerpt,COALESCE(e.start_date,e.end_date) AS "publishedAt" FROM education e WHERE e.is_published = 1 AND COALESCE(e.start_date,e.end_date) IS NOT NULL ORDER BY COALESCE(e.start_date,e.end_date) DESC,e.id DESC LIMIT $1',
      [safeLimit],
      'education',
    ),
  ]);

  const items = [];
  const seen = new Set();
  const add = (type, domain, row, url, title = row.title) => {
    if (!row?.id || !title || !row.publishedAt) return;
    const publishedAt = row.publishedAt instanceof Date ? row.publishedAt.toISOString() : String(row.publishedAt);
    if (Number.isNaN(new Date(publishedAt).getTime())) return;
    const id = type + ':' + row.id;
    if (seen.has(id)) return;
    seen.add(id);
    items.push({
      id,
      sourceId: row.id,
      slug: row.slug || null,
      type,
      domain,
      title,
      excerpt: row.excerpt || row.body || '',
      imageUrl: row.imageUrl || row.coverImageUrl || null,
      publishedAt,
      url,
      status: row.status || null,
    });
  };

  for (const row of diaries) add('diary', 'personal', { ...row, publishedAt: row.createdAt }, '/diaries/' + row.slug);
  for (const row of articles) add('article', 'publishing', row, '/posts/' + row.slug);
  for (const row of projects) add('project', 'projects', row, '/projects/' + row.slug);
  for (const row of achievements) add('achievement', 'achievements', row, '/achievements#' + row.slug);
  for (const row of credentials) add('credential', 'credentials', row, '/credentials/' + row.slug);
  for (const row of education) add('education', 'academic', row, '/about#education');

  return items
    .sort((left, right) => {
      const delta = new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime();
      return Number.isNaN(delta) || delta === 0 ? left.id.localeCompare(right.id) : delta;
    })
    .slice(0, safeLimit);
}

function jsonError(status, code, message) {
  return Response.json(
    { error: { code, message } },
    { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } },
  );
}

function getClientIp(headers) {
  const forwarded = headers.get('x-forwarded-for');
  const forwardedIp = forwarded?.split(',').map((value) => value.trim()).filter(Boolean).at(-1);
  return forwardedIp || headers.get('x-real-ip') || 'unknown';
}

/**
 * Dispatch the existing M.GH.AL API handler inside the current Vercel Node.js
 * function. The optional dependencies argument is used only by isolated tests.
 */
export async function handleMghalApiRequest(request, context, dependencies = {}) {
  const environment = dependencies.environment || process.env;
  const api = dependencies.apiHandler || apiHandler;
  const getPool = dependencies.getPool || getDatabasePool;
  const route = (context?.path || []).join('/');

  let apiPath;
  if (route === 'health') apiPath = '/health';
  else if (route === 'ready') apiPath = '/ready';
  else if (route.startsWith('public/') || route.startsWith('admin/') || route === 'diaries' || route.startsWith('diaries/')) apiPath = '/api/' + route;
  else return jsonError(404, 'NOT_FOUND', 'Route not found');

  if (!ALLOWED_METHODS.has(request.method)) {
    return jsonError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed');
  }

  const pool = getPool(environment);
  if (!pool) {
    return jsonError(503, 'DATABASE_NOT_CONFIGURED', 'The application database is not configured.');
  }

  if (route === 'ready') {
    if (request.method !== 'GET') {
      return jsonError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed');
    }
    const readiness = await checkReadiness(pool);
    return Response.json(readiness.body, {
      status: readiness.statusCode,
      headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
    });
  }

  let body;
  if (!['GET', 'HEAD'].includes(request.method)) {
    const declaredLength = Number(request.headers.get('content-length') || 0);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonError(413, 'PAYLOAD_TOO_LARGE', 'Request body is too large.');
    }

    if (request.body) {
      const reader = request.body.getReader();
      const chunks = [];
      let totalBytes = 0;

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          totalBytes += value.byteLength;
          if (totalBytes > MAX_BODY_BYTES) {
            await reader.cancel().catch(() => {});
            return jsonError(413, 'PAYLOAD_TOO_LARGE', 'Request body is too large.');
          }

          chunks.push(value);
        }
      } finally {
        reader.releaseLock();
      }

      const limitedBody = new Uint8Array(totalBytes);
      let offset = 0;
      for (const chunk of chunks) {
        limitedBody.set(chunk, offset);
        offset += chunk.byteLength;
      }
      body = limitedBody.buffer;
    }
  } else {
    const declaredLength = Number(request.headers.get('content-length') || 0);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonError(413, 'PAYLOAD_TOO_LARGE', 'Request body is too large.');
    }
  }

  const incoming = new URL(request.url);
  incoming.pathname = apiPath;
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.set('X-Client-IP', getClientIp(request.headers));

  const apiRequest = new Request(incoming, {
    method: request.method,
    headers,
    ...(body !== undefined ? { body } : {}),
  });

  const apiEnvironment = {
    DB: new PgPreparedDatabase(pool),
    ALLOWED_ORIGINS: environment.ALLOWED_ORIGINS,
    RATE_LIMIT_PER_MINUTE: environment.RATE_LIMIT_PER_MINUTE,
    OWNER_BOOTSTRAP_TOKEN: environment.OWNER_BOOTSTRAP_TOKEN,
    GOOGLE_AUTH_ENABLED: environment.GOOGLE_AUTH_ENABLED,
    GOOGLE_CLIENT_ID: environment.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: environment.GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI: environment.GOOGLE_REDIRECT_URI,
    PUBLIC_SITE_URL: environment.PUBLIC_SITE_URL,
    VERCEL_ENV: environment.VERCEL_ENV,
    VERCEL_URL: environment.VERCEL_URL,
  };

  try {
    return await api.fetch(apiRequest, apiEnvironment);
  } catch (error) {
    console.error('M.GH.AL API request failed:', error?.code || 'UNEXPECTED_ERROR');
    return jsonError(500, 'INTERNAL_ERROR', 'The API request could not be completed.');
  }
}
