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
      `SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM daily_posts WHERE COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore') <> 'archive' ORDER BY created_at DESC LIMIT $1`,
      [safeLimit],
    );
    return result.rows.map((row) => ({ ...row, likesCount: Number(row.likesCount || 0) }));
  } catch (error) {
    if (error?.code !== '42P01') console.error('M.GH.AL diary read failed:', error?.code || 'UNKNOWN');
    return [];
  }
}

export async function getDailyPostBySlug(slug) {
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) return null;
  const pool = getDatabasePool(process.env);
  if (!pool) return null;
  try {
    const result = await pool.query(
      `SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM daily_posts WHERE slug = $1 AND COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore') <> 'archive' LIMIT 1`,
      [slug],
    );
    const row = result.rows[0];
    return row ? { ...row, likesCount: Number(row.likesCount || 0) } : null;
  } catch (error) {
    if (error?.code !== '42P01') console.error('M.GH.AL diary detail read failed:', error?.code || 'UNKNOWN');
    return null;
  }
}

export async function getDailyPostsStrict(limit = 20) {
  const safeLimit = Number.isFinite(Number(limit)) ? Math.max(1, Math.min(50, Math.trunc(Number(limit)))) : 20;
  const pool = getDatabasePool(process.env);
  if (!pool) throw new Error('PUBLIC_DATA_DATABASE_UNAVAILABLE');

  const result = await pool.query(
    `SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM daily_posts WHERE COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore') <> 'archive' ORDER BY created_at DESC LIMIT $1`,
    [safeLimit],
  );
  return result.rows.map((row) => ({ ...row, likesCount: Number(row.likesCount || 0) }));
}

export async function getDailyPostBySlugStrict(slug) {
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) return null;
  const pool = getDatabasePool(process.env);
  if (!pool) throw new Error('PUBLIC_DATA_DATABASE_UNAVAILABLE');

  const result = await pool.query(
    `SELECT id,slug,title,body,tag,location,image_url AS "imageUrl",is_story AS "isStory",likes_count AS "likesCount",created_at AS "createdAt",media_type AS "mediaType",is_reel AS "isReel",project_url AS "projectUrl",project_slug AS "projectSlug" FROM daily_posts WHERE slug = $1 AND COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore') <> 'archive' LIMIT 1`,
    [slug],
  );
  const row = result.rows[0];
  return row ? { ...row, likesCount: Number(row.likesCount || 0) } : null;
}

export async function getPublishedArticlesStrict(locale = 'ar', limit = 50) {
  const safeLocale = locale === 'en' ? 'en' : 'ar';
  const safeLimit = Number.isFinite(Number(limit)) ? Math.max(1, Math.min(50, Math.trunc(Number(limit)))) : 50;
  const pool = getDatabasePool(process.env);
  if (!pool) throw new Error('PUBLIC_DATA_DATABASE_UNAVAILABLE');

  const result = await pool.query(
    `SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.category_id AS "categoryId",a.cover_media_id AS "coverMediaId",m.public_url AS "coverImageUrl",a.seo_title AS "seoTitle",a.seo_description AS "seoDescription",a.published_at AS "publishedAt" FROM articles a LEFT JOIN media m ON m.id = a.cover_media_id AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' WHERE a.status = $1 AND a.published_at IS NOT NULL AND a.locale = $2 ORDER BY a.published_at DESC, a.id DESC LIMIT $3`,
    ['Published', safeLocale, safeLimit],
  );
  return result.rows;
}

export async function getPublishedArticles(locale = 'ar', limit = 50) {
  try {
    return await getPublishedArticlesStrict(locale, limit);
  } catch (error) {
    if (error?.code !== '42P01' && error?.message !== 'PUBLIC_DATA_DATABASE_UNAVAILABLE') {
      console.error('M.GH.AL published article read failed:', error?.code || 'UNKNOWN');
    }
    return [];
  }
}

export async function getPublishedArticleBySlugStrict(slug, locale = 'ar') {
  const safeSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(safeSlug) || safeSlug.length > 120) return null;
  const safeLocale = locale === 'en' ? 'en' : 'ar';
  const pool = getDatabasePool(process.env);
  if (!pool) throw new Error('PUBLIC_DATA_DATABASE_UNAVAILABLE');

  const result = await pool.query(
    `SELECT a.id,a.slug,a.locale,a.title,a.excerpt,a.body,a.category_id AS "categoryId",a.cover_media_id AS "coverMediaId",m.public_url AS "coverImageUrl",a.seo_title AS "seoTitle",a.seo_description AS "seoDescription",a.published_at AS "publishedAt",(SELECT array_agg(DISTINCT other.locale) FROM articles other WHERE other.slug = a.slug AND other.status = $3 AND other.published_at IS NOT NULL) AS "availableLocales" FROM articles a LEFT JOIN media m ON m.id = a.cover_media_id AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' WHERE a.slug = $1 AND a.locale = $2 AND a.status = $3 AND a.published_at IS NOT NULL LIMIT 1`,
    [safeSlug, safeLocale, 'Published'],
  );
  return result.rows[0] || null;
}

export async function getPublishedArticleBySlug(slug, locale = 'ar') {
  try {
    return await getPublishedArticleBySlugStrict(slug, locale);
  } catch (error) {
    if (error?.code !== '42P01' && error?.message !== 'PUBLIC_DATA_DATABASE_UNAVAILABLE') {
      console.error('M.GH.AL article detail read failed:', error?.code || 'UNKNOWN');
    }
    return null;
  }
}

export async function getPublicSitemapEntries(dependencies = {}) {
  const environment = dependencies.environment || process.env;
  const getPool = dependencies.getPool || getDatabasePool;
  const pool = getPool(environment);
  if (!pool) return { articles: [], diaries: [], unavailable: true };

  try {
    const [articles, diaries] = await Promise.all([
      pool.query(
        `SELECT slug, locale, published_at AS "lastModified" FROM articles WHERE status = 'Published' AND published_at IS NOT NULL ORDER BY published_at DESC LIMIT 5000`,
      ),
      pool.query(
        `SELECT slug, created_at AS "lastModified" FROM daily_posts WHERE COALESCE((SELECT action FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=daily_posts.id AND action IN ('archive','restore') ORDER BY created_at DESC,id DESC LIMIT 1),'restore') <> 'archive' ORDER BY created_at DESC LIMIT 5000`,
      ),
    ]);
    return { articles: articles.rows, diaries: diaries.rows, unavailable: false };
  } catch (error) {
    console.error('M.GH.AL public sitemap read failed:', error?.code || 'UNKNOWN');
    return { articles: [], diaries: [], unavailable: true };
  }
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
