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


const PUBLIC_CATALOG_QUERIES = {
  projects: {
    sql: "SELECT id,slug,name,name_ar,locale,short_description,short_description_ar,description,description_ar,status,label_ar,label_en,status_label_ar,status_label_en,repository_url,repository_owner,repository_name,readme_url,live_url,category,category_ar,stack_json,division,evidence_level,ownership_type,sort_order,created_at,updated_at FROM projects WHERE is_published=1 AND is_visible_in_portfolio=1 AND status<>'Archived' ORDER BY sort_order ASC LIMIT 100",
    locale: false,
  },
  certificates: {
    sql: "SELECT id,slug,title,title_ar,title_en,issuer,issuer_ar,issuer_en,category,credential_id,source_key,provider_key,display_date_ar,display_date_en,issued_at,expires_at,verification_url,description,description_ar,description_en,badge_image_url,source_file_url,preview_image_url,tags_ar,tags_en,badge_skills_ar,badge_skills_en,trainer,program,credential_kind,platform_date,team_name,project_name,sort_order FROM certificates WHERE is_published=1 ORDER BY sort_order ASC LIMIT 200",
    locale: false,
  },
  "learning-progress": { sql: "SELECT id,name_ar,name_en,progress_percent,duration,difficulty,course_url,sort_order FROM learning_progress WHERE is_published=1 ORDER BY sort_order ASC", locale: false },
  "credly-wallet": { sql: "SELECT id,name_en,name_ar,source_url,source_kind,sort_order FROM credly_skill_wallet WHERE is_published=1 ORDER BY sort_order ASC", locale: false },
  organizations: { sql: "SELECT id,slug,name_en,name_ar,tagline_en,tagline_ar,description_en,description_ar,mission_en,mission_ar,github_url,website_url,logo_url,contact_email,focus_en,focus_ar,public_repository_count,project_count,sort_order FROM organizations WHERE is_published=1 ORDER BY sort_order ASC", locale: false },
  "organization-repositories": { sql: "SELECT id,organization_id,repository_owner,repository_name,product_name_en,product_name_ar,repository_url,readme_url,category_en,category_ar,description_en,description_ar,status_en,status_ar,note_en,note_ar,default_branch,visibility,archived,stack_json,image_url,image_alt_en,linked_project_id,source_url,sort_order FROM organization_repositories WHERE is_published=1 AND visibility='public' AND archived=0 ORDER BY organization_id,sort_order", locale: false },
  institutions: { sql: "SELECT id,slug,kind,name_en,name_ar,description_en,description_ar,location_en,location_ar,website_url,github_url,ror_identifier,logo_url,sort_order FROM institutions WHERE is_published=1 ORDER BY sort_order", locale: false },
  "institution-people": { sql: "SELECT id,institution_id,person_name_en,person_name_ar,role_en,role_ar,relation_type,sort_order FROM institution_people WHERE is_published=1 ORDER BY institution_id,sort_order", locale: false },
  "institution-repositories": { sql: "SELECT id,institution_id,repository_owner,repository_name,product_name_en,product_name_ar,repository_url,readme_url,description_en,description_ar,stack_json,sort_order FROM institution_repositories WHERE is_published=1 ORDER BY institution_id,sort_order", locale: false },
  resume: { sql: "SELECT id,section_key,locale,title,subtitle,body,content_json,source_url,sort_order FROM resume_sections WHERE is_published=1 AND locale=$1 ORDER BY sort_order", locale: true },
  "profile-links": { sql: "SELECT id,platform,label_en,label_ar,url,sort_order FROM profile_links WHERE is_published=1 ORDER BY sort_order", locale: false },
  identity: { sql: "SELECT id,locale,full_name,professional_title,headline,biography,location,avatar_media_id,avatar_url,alternate_names,updated_at FROM identity_profiles WHERE is_published=1 ORDER BY locale", locale: false },
  education: { sql: "SELECT id,institution,institution_ar,institution_id,degree,degree_ar,field_of_study,field_of_study_ar,location,location_ar,start_date,end_date,status,description,description_ar,sort_order FROM education WHERE is_published=1 ORDER BY sort_order", locale: false },
  skills: { sql: "SELECT id,name,name_ar,locale,category,display_group,display_group_ar,display_group_en,evidence_type,source_note,proficiency,sort_order FROM skills WHERE is_published=1 ORDER BY display_group,sort_order", locale: false },
};

export async function getPublicCatalogResource(resource, locale = "en") {
  const config = PUBLIC_CATALOG_QUERIES[resource];
  if (!config) return [];
  const pool = getDatabasePool(process.env);
  if (!pool) return [];
  try {
    const result = config.locale
      ? await pool.query(config.sql, [locale === "ar" ? "ar" : "en"])
      : await pool.query(config.sql);
    return result.rows || [];
  } catch (error) {
    console.error("M.GH.AL public catalog read failed:", resource, error?.code || "UNKNOWN");
    return [];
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
