const ADMIN_ORIGIN = "https://mghal-admin.m-gh-alaosimi.workers.dev";
const DEFAULT_PUBLIC_SITE_URL = "https://mghalaosimi-web.vercel.app";
const MAX_BODY_BYTES = 2_500_000;
const ALLOWED_METHODS = new Set(["GET", "HEAD", "POST", "PATCH", "DELETE", "OPTIONS"]);
const INVALIDATION_ACTIONS = new Set(["create", "edit", "publish", "hide", "unpublish", "restore", "archive", "delete", "reorder", "media.replace"]);
const INVALIDATION_TYPES = new Set(["article", "diary", "project", "credential", "research", "photo", "skill", "organization", "site-profile", "media", "academic", "contribution", "event", "survey", "cv"]);
const INVALIDATION_TYPE_ALIASES = Object.freeze({
  articles: "article",
  projects: "project",
  certificates: "credential",
  skills: "skill",
  organizations: "organization",
  organization_repositories: "organization",
  institutions: "organization",
  institution_people: "organization",
  institution_repositories: "organization",
  identity: "site-profile",
  resume_sections: "cv",
  profile_links: "cv",
  education: "cv",
  learning_progress: "cv",
  credly_skill_wallet: "skill",
  achievements: "project",
  technologies: "skill",
  daily_posts: "diary",
});
function mapResourceInvalidationType(name) {
  const value = String(name || "");
  return INVALIDATION_TYPE_ALIASES[value] || (INVALIDATION_TYPES.has(value) ? value : "project");
}
const SECURITY_HEADERS = Object.freeze({
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "no-store",
});

function secureResponse(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function jsonError(status, code, message) {
  return secureResponse(Response.json({ error: { code, message } }, { status }));
}

function isTrustedOrigin(request) {
  const originHeader = request.headers.get("Origin");
  if (!originHeader) return true;
  try { return new URL(originHeader).origin === ADMIN_ORIGIN; }
  catch { return false; }
}

async function readBoundedBody(request) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) return { tooLarge: true };
  if (["GET", "HEAD"].includes(request.method) || !request.body) return { body: undefined };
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
        return { tooLarge: true };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return { body };
}

function makeApiRequest(request, pathname, body) {
  const target = new URL(request.url);
  target.pathname = pathname;
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("cookie");
  headers.delete("cookie2");
  headers.delete("cf-connecting-ip");
  headers.delete("content-length");
  headers.delete("transfer-encoding");
  headers.set("X-Client-IP", request.headers.get("cf-connecting-ip") || "unknown");
  headers.set("Cache-Control", "no-store");
  return new Request(target, {
    method: request.method,
    headers,
    ...(body !== undefined ? { body } : {}),
  });
}

function createClientPoolAdapter(client) {
  const query = (sql, params = []) => client.query(sql, params);
  return {
    query,
    connect: async () => ({ query, release() {} }),
  };
}

function makeApiEnvironment(env, database, context, fetchImpl) {
  return {
    DB: database,
    ALLOWED_ORIGINS: ADMIN_ORIGIN,
    RATE_LIMIT_PER_MINUTE: env.RATE_LIMIT_PER_MINUTE || "120",
    OWNER_BOOTSTRAP_TOKEN: env.OWNER_BOOTSTRAP_TOKEN,
    GOOGLE_AUTH_ENABLED: env.GOOGLE_AUTH_ENABLED || "false",
    GOOGLE_CLIENT_ID: env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI: env.GOOGLE_REDIRECT_URI,
    LOGIN_CHALLENGE_REQUIRED: "true",
    PUBLIC_SITE_URL: env.PUBLIC_SITE_URL || DEFAULT_PUBLIC_SITE_URL,
    REVALIDATE_URL: env.REVALIDATE_URL,
    REVALIDATE_HMAC_SECRET: env.REVALIDATE_HMAC_SECRET,
    REVALIDATE_KEY_ID: env.REVALIDATE_KEY_ID || "mghal-admin-worker",
    onContentMutated: async (mutation) => {
      const task = sendPublicInvalidation(mutation, env, fetchImpl);
      if (context && typeof context.waitUntil === "function") { context.waitUntil(task); return; }
      await task;
    },
  };
}

function toHex(bytes) {
  return [...new Uint8Array(bytes)].map((value) => value.toString(16).padStart(2, "0")).join("");
}

async function signHmac(secret, message) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toHex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}

function buildInvalidationEvent(mutation) {
  const action = String(mutation?.action || "");
  const type = mapResourceInvalidationType(mutation?.resourceType);
  const id = String(mutation?.id || "").trim();
  const slug = String(mutation?.slug || "").trim().toLowerCase();
  if (!INVALIDATION_ACTIONS.has(action) || !INVALIDATION_TYPES.has(type)) return null;
  if (!id || id.length > 128 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 120) return null;
  const eventId = crypto.randomUUID().replace(/-/g, "");
  const locales = Array.isArray(mutation?.locales)
    ? [...new Set(mutation.locales.filter((locale) => locale === "ar" || locale === "en"))]
    : [];
  if (!locales.length && type !== "media") locales.push("ar", "en");
  return {
    action,
    eventId,
    idempotencyKey: crypto.randomUUID().replace(/-/g, ""),
    occurredAt: new Date().toISOString(),
    resource: { id, locales, slug, type },
    revision: String(mutation?.revision || eventId).slice(0, 128),
    schemaVersion: 1,
    visibility: ["public", "private", "unknown"].includes(mutation?.visibility) ? mutation.visibility : "unknown",
  };
}

async function sendPublicInvalidation(mutation, env, fetchImpl) {
  const secret = typeof env.REVALIDATE_HMAC_SECRET === "string" ? env.REVALIDATE_HMAC_SECRET : "";
  if (secret.length < 16) return false;
  try {
    const event = buildInvalidationEvent(mutation);
    if (!event) return false;
    const publicSiteUrl = env.PUBLIC_SITE_URL || DEFAULT_PUBLIC_SITE_URL;
    const site = new URL(publicSiteUrl);
    const target = new URL(env.REVALIDATE_URL || "/api/public/revalidate", site);
    if (site.protocol !== "https:" || target.protocol !== "https:" || target.origin !== site.origin) return false;
    const body = JSON.stringify(event);
    const timestamp = String(Date.now());
    const signature = "sha256=" + await signHmac(secret, timestamp + "." + body);
    const response = await fetchImpl(target.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Mghal-Key-Id": env.REVALIDATE_KEY_ID || "mghal-admin-worker",
        "X-Mghal-Timestamp": timestamp,
        "X-Mghal-Signature": signature,
      },
      body,
    });
    if (!response.ok) console.warn("M.GH.AL public cache invalidation returned HTTP " + response.status);
    return response.ok;
  } catch {
    console.warn("M.GH.AL public cache invalidation could not be completed.");
    return false;
  }
}

export function createAdminWorker({ Client, apiHandler, PgPreparedDatabase, fetchImpl = fetch }) {
  async function handleApi(request, env, context) {
    if (!ALLOWED_METHODS.has(request.method)) return jsonError(405, "METHOD_NOT_ALLOWED", "Method not allowed.");
    if (!isTrustedOrigin(request)) return jsonError(403, "ORIGIN_DENIED", "Cross-origin administration requests are not allowed.");
    const url = new URL(request.url);
    const bounded = await readBoundedBody(request);
    if (bounded.tooLarge) return jsonError(413, "PAYLOAD_TOO_LARGE", "Request body is too large.");
    const apiPath = url.pathname === "/api/health" ? "/health" : url.pathname;
    const apiRequest = makeApiRequest(request, apiPath, bounded.body);

    if (request.method === "OPTIONS") {
      const preflightEnvironment = makeApiEnvironment(
        env,
        { prepare() { throw new Error("Database access is not available during CORS preflight."); } },
        context,
        fetchImpl,
      );
      return secureResponse(await apiHandler.fetch(apiRequest, preflightEnvironment));
    }

    if (!env.HYPERDRIVE || typeof env.HYPERDRIVE.connectionString !== "string" || !env.HYPERDRIVE.connectionString) {
      return jsonError(503, "ADMIN_DATABASE_NOT_CONFIGURED", "The administration database connection is not configured.");
    }
    if (url.pathname === "/api/ready" && request.method !== "GET") return jsonError(405, "METHOD_NOT_ALLOWED", "Method not allowed.");

    const client = new Client({
      connectionString: env.HYPERDRIVE.connectionString,
      application_name: "mghal-admin-cloudflare",
      connectionTimeoutMillis: 5000,
    });
    let connected = false;
    try {
      await client.connect();
      connected = true;
      if (url.pathname === "/api/ready") {
        const result = await client.query("SELECT 1 AS ok");
        const ready = Number(result.rows?.[0]?.ok) === 1;
        return secureResponse(Response.json(
          { status: ready ? "ready" : "not_ready", database: ready ? "connected" : "unavailable" },
          { status: ready ? 200 : 503 },
        ));
      }
      const database = new PgPreparedDatabase(createClientPoolAdapter(client));
      const apiEnvironment = makeApiEnvironment(env, database, context, fetchImpl);
      try {
        return secureResponse(await apiHandler.fetch(apiRequest, apiEnvironment));
      } catch (error) {
        console.error("M.GH.AL admin API handler failed:", error?.code || "UNEXPECTED_ERROR");
        return jsonError(500, "INTERNAL_ERROR", "The administration request could not be completed.");
      }
    } catch (error) {
      console.error("M.GH.AL admin database connection failed:", error?.code || "UNKNOWN");
      return jsonError(503, "ADMIN_DATABASE_UNAVAILABLE", "The administration database is temporarily unavailable.");
    } finally {
      if (connected) await client.end().catch(() => {});
    }
  }

  return {
    async fetch(request, env, context) {
      const url = new URL(request.url);
      if (url.pathname === "/api" || url.pathname.startsWith("/api/")) return handleApi(request, env, context);
      if (!env.ASSETS || typeof env.ASSETS.fetch !== "function") {
        return jsonError(503, "ADMIN_ASSETS_NOT_CONFIGURED", "The administration interface is not configured.");
      }
      try { return secureResponse(await env.ASSETS.fetch(request)); }
      catch { return jsonError(502, "ADMIN_ASSETS_UNAVAILABLE", "The administration interface is temporarily unavailable."); }
    },
  };
}
