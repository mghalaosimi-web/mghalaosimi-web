import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const PUBLIC_INVALIDATION_ACTIONS = new Set([
  "create", "edit", "publish", "hide", "unpublish", "restore",
  "archive", "delete", "reorder", "media.replace",
]);

export const PUBLIC_INVALIDATION_RESOURCE_TYPES = new Set([
  "article", "diary", "project", "credential", "research",
  "photo", "skill", "organization", "site-profile", "media",
  "academic", "contribution", "event", "survey", "cv",
]);

const LOCALE_SET = new Set(["ar", "en"]);
const LOCALE_INDEPENDENT_TYPES = new Set(["media"]);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UTC_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

export function sha256Hex(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function validateInvalidationEvent(event) {
  if (!event || typeof event !== "object" || Array.isArray(event)) return false;
  const expectedKeys = [
    "action", "eventId", "idempotencyKey", "occurredAt",
    "resource", "revision", "schemaVersion", "visibility",
  ];
  if (Object.keys(event).sort().join("|") !== expectedKeys.join("|")) return false;
  if (event.schemaVersion !== 1 || !PUBLIC_INVALIDATION_ACTIONS.has(event.action)) return false;
  if (!event.resource || typeof event.resource !== "object" || Array.isArray(event.resource)) return false;
  if (!PUBLIC_INVALIDATION_RESOURCE_TYPES.has(event.resource.type)) return false;
  if (typeof event.eventId !== "string" || !/^[A-Za-z0-9_-]{8,80}$/.test(event.eventId)) return false;
  if (typeof event.idempotencyKey !== "string" || !/^[A-Za-z0-9_-]{8,100}$/.test(event.idempotencyKey)) return false;
  if (typeof event.revision !== "string" || event.revision.length < 1 || event.revision.length > 128) return false;
  if (!["public", "private", "unknown"].includes(event.visibility)) return false;
  if (typeof event.occurredAt !== "string" || !UTC_TIMESTAMP_PATTERN.test(event.occurredAt)) return false;
  const occurredAt = new Date(event.occurredAt);
  if (Number.isNaN(occurredAt.getTime()) || occurredAt.toISOString() !== event.occurredAt) return false;

  const { resource } = event;
  if (Object.keys(resource).sort().join("|") !== "id|locales|slug|type") return false;
  if (typeof resource.id !== "string" || resource.id.length < 1 || resource.id.length > 128) return false;
  if (typeof resource.slug !== "string" || resource.slug.length < 1 || resource.slug.length > 120 || !SLUG_PATTERN.test(resource.slug)) return false;
  if (!Array.isArray(resource.locales) || resource.locales.some((locale) => !LOCALE_SET.has(locale))) return false;
  if (resource.locales.length === 0 && !LOCALE_INDEPENDENT_TYPES.has(resource.type)) return false;
  if (new Set(resource.locales).size !== resource.locales.length) return false;
  if (Buffer.byteLength(JSON.stringify(event), "utf8") > 8192) return false;
  return true;
}

export function verifyHmacSignature({
  secret,
  previousSecret,
  timestampHeader,
  signatureHeader,
  rawBody,
  nowMs = Date.now(),
  toleranceMs = 300_000,
}) {
  const secrets = [secret, previousSecret].filter((value) => typeof value === "string" && value.length >= 16);
  if (!secrets.length) return { ok: false, reason: "REVALIDATE_NOT_CONFIGURED" };

  if (typeof timestampHeader !== "string" || !timestampHeader.trim()) {
    return { ok: false, reason: "INVALID_TIMESTAMP" };
  }
  const trimmedTs = timestampHeader.trim();
  const parsedTs = /^\d{10,16}$/.test(trimmedTs)
    ? (trimmedTs.length <= 10 ? Number(trimmedTs) * 1000 : Number(trimmedTs))
    : Date.parse(trimmedTs);
  if (!Number.isFinite(parsedTs) || Math.abs(nowMs - parsedTs) > toleranceMs) {
    return { ok: false, reason: "TIMESTAMP_EXPIRED" };
  }

  if (typeof signatureHeader !== "string" || !/^sha256=[0-9a-f]{64}$/i.test(signatureHeader.trim())) {
    return { ok: false, reason: "INVALID_SIGNATURE" };
  }
  const providedHex = signatureHeader.trim().slice(7).toLowerCase();
  const providedBuf = Buffer.from(providedHex, "hex");
  const payload = `${trimmedTs}.${rawBody}`;

  for (const key of secrets) {
    const expectedBuf = createHmac("sha256", key).update(payload, "utf8").digest();
    if (expectedBuf.length === providedBuf.length && timingSafeEqual(expectedBuf, providedBuf)) {
      return { ok: true };
    }
  }
  return { ok: false, reason: "INVALID_SIGNATURE" };
}

export function deriveInvalidationTargets(event) {
  const tags = new Set();
  const paths = new Set();
  const type = event?.resource?.type;
  const slug = typeof event?.resource?.slug === "string" ? event.resource.slug : "";
  const locales = Array.isArray(event?.resource?.locales) && event.resource.locales.length
    ? event.resource.locales
    : ["ar", "en"];

  if (type === "article") {
    tags.add("public:articles");
    tags.add("public:timeline");
    tags.add("public:sitemap");
    paths.add("/posts");
    paths.add("/en/posts");
    paths.add("/research");
    paths.add("/en/research");
    paths.add("/timeline");
    paths.add("/en/timeline");
    paths.add("/public-sitemap.xml");
    for (const loc of locales) {
      tags.add(`public:articles:${loc}`);
      if (slug) tags.add(`public:article:${slug}:${loc}`);
    }
    if (slug) {
      paths.add(`/posts/${slug}`);
      paths.add(`/en/posts/${slug}`);
    }
  } else if (type === "diary") {
    tags.add("public:diaries");
    tags.add("public:timeline");
    tags.add("public:sitemap");
    if (slug) tags.add(`public:diary:${slug}`);
    paths.add("/");
    paths.add("/en");
    paths.add("/diaries");
    paths.add("/en/diaries");
    paths.add("/timeline");
    paths.add("/en/timeline");
    paths.add("/public-sitemap.xml");
    if (slug) {
      paths.add(`/diaries/${slug}`);
      paths.add(`/en/diaries/${slug}`);
    }
  } else if (type === "project") {
    tags.add("public:catalog");
    tags.add("public:catalog:projects");
    tags.add("public:cv");
    tags.add("public:timeline");
    paths.add("/");
    paths.add("/en");
    paths.add("/projects");
    paths.add("/en/projects");
    paths.add("/cv");
    paths.add("/en/cv");
    paths.add("/timeline");
    paths.add("/en/timeline");
    if (slug) {
      paths.add(`/projects/${slug}`);
      paths.add(`/en/projects/${slug}`);
    }
  } else if (type === "credential") {
    tags.add("public:catalog");
    tags.add("public:catalog:certificates");
    tags.add("public:cv");
    tags.add("public:timeline");
    paths.add("/credentials");
    paths.add("/en/credentials");
    paths.add("/certificates");
    paths.add("/en/certificates");
    paths.add("/cv");
    paths.add("/en/cv");
    paths.add("/timeline");
    paths.add("/en/timeline");
    if (slug) {
      paths.add(`/credentials/${slug}`);
      paths.add(`/en/credentials/${slug}`);
    }
  } else if (type === "skill") {
    tags.add("public:catalog");
    tags.add("public:catalog:skills");
    tags.add("public:catalog:technologies");
    tags.add("public:catalog:credly_skill_wallet");
    tags.add("public:cv");
    paths.add("/skills");
    paths.add("/en/skills");
    paths.add("/cv");
    paths.add("/en/cv");
  } else if (type === "organization") {
    tags.add("public:catalog");
    tags.add("public:catalog:organizations");
    tags.add("public:catalog:organization_repositories");
    tags.add("public:catalog:institutions");
    tags.add("public:catalog:institution_people");
    tags.add("public:catalog:institution_repositories");
    paths.add("/organizations");
    paths.add("/en/organizations");
    paths.add("/institutions");
    paths.add("/en/institutions");
    paths.add("/edunivora");
    paths.add("/en/edunivora");
    if (slug) {
      paths.add(`/organizations/${slug}`);
      paths.add(`/en/organizations/${slug}`);
    }
  } else if (type === "site-profile" || type === "cv") {
    tags.add("public:catalog");
    tags.add("public:catalog:identity");
    tags.add("public:catalog:resume_sections");
    tags.add("public:catalog:profile_links");
    tags.add("public:catalog:education");
    tags.add("public:catalog:learning_progress");
    tags.add("public:cv");
    paths.add("/");
    paths.add("/en");
    paths.add("/about");
    paths.add("/en/about");
    paths.add("/cv");
    paths.add("/en/cv");
    paths.add("/education");
    paths.add("/en/education");
  } else if (type === "academic" || type === "contribution") {
    const domain = type === "academic" ? "academic" : "contributions";
    tags.add("public:records");
    tags.add(`public:records:${domain}`);
    if (slug) tags.add(`public:record:${domain}:${slug}`);
    tags.add("public:timeline");
    paths.add("/academic");
    paths.add("/en/academic");
    paths.add("/timeline");
    paths.add("/en/timeline");
  } else if (type === "research") {
    tags.add("public:records");
    tags.add("public:records:research");
    if (slug) tags.add(`public:record:research:${slug}`);
    tags.add("public:timeline");
    paths.add("/research");
    paths.add("/en/research");
    paths.add("/timeline");
    paths.add("/en/timeline");
  } else if (type === "event") {
    tags.add("public:records");
    tags.add("public:records:events");
    if (slug) tags.add(`public:record:events:${slug}`);
    tags.add("public:timeline");
    paths.add("/timeline");
    paths.add("/en/timeline");
  } else if (type === "survey") {
    tags.add("public:records");
    tags.add("public:records:surveys");
    if (slug) tags.add(`public:record:surveys:${slug}`);
    tags.add("public:timeline");
    paths.add("/surveys");
    paths.add("/en/surveys");
    if (slug) {
      paths.add(`/surveys/${slug}`);
      paths.add(`/en/surveys/${slug}`);
    }
    paths.add("/timeline");
    paths.add("/en/timeline");
  } else if (type === "photo" || type === "media") {
    tags.add("public:catalog");
    tags.add("public:articles");
    tags.add("public:diaries");
    tags.add("public:records");
    tags.add("public:timeline");
    paths.add("/photos");
    paths.add("/en/photos");
    paths.add("/diaries");
    paths.add("/en/diaries");
    paths.add("/posts");
    paths.add("/en/posts");
    paths.add("/projects");
    paths.add("/en/projects");
  }

  return { tags: [...tags], paths: [...paths] };
}

export async function applyNextInvalidation({ tags = [], paths = [] }, nextCacheModule) {
  let cacheApi = nextCacheModule;
  if (!cacheApi) {
    try {
      cacheApi = await import("next/cache");
    } catch {
      return { applied: false, tags: [], paths: [] };
    }
  }
  const appliedTags = [];
  const appliedPaths = [];
  for (const tag of tags) {
    try {
      cacheApi.revalidateTag?.(tag);
      appliedTags.push(tag);
    } catch {
      // Ignore outside Next.js request/cache storage contexts (e.g. unit tests).
    }
  }
  for (const path of paths) {
    try {
      cacheApi.revalidatePath?.(path);
      appliedPaths.push(path);
    } catch {
      // Ignore outside Next.js request/cache storage contexts (e.g. unit tests).
    }
  }
  return { applied: true, tags: appliedTags, paths: appliedPaths };
}

function revalidateJson(body, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function handleRevalidateRequest(request, dependencies = {}) {
  const environment = dependencies.environment || process.env;
  const getPool = dependencies.getPool;
  const nextCacheModule = dependencies.nextCacheModule;
  const nowMs = dependencies.nowMs ?? Date.now();

  if (request.method !== "POST") {
    return revalidateJson({ error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed" } }, 405);
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > 8192) {
    return revalidateJson({ error: { code: "PAYLOAD_TOO_LARGE", message: "Invalidation payload exceeds 8 KiB" } }, 413);
  }

  const keyId = (request.headers.get("X-Mghal-Key-Id") || "").trim();
  if (!keyId || keyId.length > 64) {
    return revalidateJson({ error: { code: "INVALID_KEY_ID", message: "Missing or invalid X-Mghal-Key-Id" } }, 401);
  }

  const sigResult = verifyHmacSignature({
    secret: environment.REVALIDATE_HMAC_SECRET,
    previousSecret: environment.REVALIDATE_HMAC_SECRET_PREVIOUS,
    timestampHeader: request.headers.get("X-Mghal-Timestamp") || "",
    signatureHeader: request.headers.get("X-Mghal-Signature") || "",
    rawBody,
    nowMs,
  });
  if (!sigResult.ok) {
    const status = sigResult.reason === "REVALIDATE_NOT_CONFIGURED" ? 503 : 401;
    return revalidateJson({ error: { code: sigResult.reason, message: "Invalidation authentication failed" } }, status);
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return revalidateJson({ error: { code: "VALIDATION_ERROR", message: "Malformed JSON payload" } }, 400);
  }

  if (!validateInvalidationEvent(event)) {
    return revalidateJson({ error: { code: "VALIDATION_ERROR", message: "Invalid invalidation event envelope" } }, 400);
  }

  const pool = typeof getPool === "function" ? getPool(environment) : null;
  if (!pool) {
    return revalidateJson({ error: { code: "DATABASE_NOT_CONFIGURED", message: "Database is required for idempotency" } }, 503);
  }

  const payloadHash = sha256Hex(rawBody);
  const key = `reval:${event.idempotencyKey}`;
  const storedValue = JSON.stringify({
    payloadHash,
    eventId: event.eventId,
    revision: event.revision,
    keyId,
    processedAt: new Date(nowMs).toISOString(),
  });

  const inserted = await pool.query(
    "INSERT INTO site_settings(key, value_json, updated_at) VALUES($1, $2, $3) ON CONFLICT (key) DO NOTHING RETURNING key",
    [key, storedValue, new Date(nowMs).toISOString()],
  );

  if (!inserted.rows?.length) {
    const existing = await pool.query(
      "SELECT value_json FROM site_settings WHERE key = $1 LIMIT 1",
      [key],
    );
    let parsedExisting = null;
    try {
      parsedExisting = existing.rows?.[0]?.value_json ? JSON.parse(existing.rows[0].value_json) : null;
    } catch {
      parsedExisting = null;
    }
    if (parsedExisting?.payloadHash && parsedExisting.payloadHash === payloadHash) {
      return revalidateJson({
        status: "duplicate",
        eventId: event.eventId,
        idempotencyKey: event.idempotencyKey,
      }, 200);
    }
    return revalidateJson({
      error: { code: "IDEMPOTENCY_CONFLICT", message: "Idempotency key already used with a different payload" },
    }, 409);
  }

  const targets = deriveInvalidationTargets(event);
  await applyNextInvalidation(targets, nextCacheModule);

  return revalidateJson({
    status: "revalidated",
    eventId: event.eventId,
    idempotencyKey: event.idempotencyKey,
    tags: targets.tags,
    paths: targets.paths,
  }, 200);
}
