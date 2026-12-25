const RECORD_DOMAINS = new Set([
  "academic", "contributions", "project_operations", "events", "teams",
  "surveys", "research", "calendar", "goals", "localization", "operations",
]);
const PUBLIC_RECORD_DOMAINS = new Set([
  "academic", "contributions", "project_operations", "events", "teams",
  "surveys", "research", "calendar", "goals",
]);
const PUBLIC_RECORD_SELECT = [
  "id", "domain", "record_type", "slug", "title_ar", "title_en",
  "summary_ar", "summary_en", "body_ar", "body_en", "published_at",
  "starts_at", "ends_at", "due_at", "sort_order",
].join(",");

const RECORD_COLUMNS = Object.freeze({
  domain: "domain",
  recordType: "record_type",
  slug: "slug",
  titleAr: "title_ar",
  titleEn: "title_en",
  summaryAr: "summary_ar",
  summaryEn: "summary_en",
  bodyAr: "body_ar",
  bodyEn: "body_en",
  payload: "payload",
  visibility: "visibility",
  status: "status",
  scheduledAt: "scheduled_at",
  publishedAt: "published_at",
  startsAt: "starts_at",
  endsAt: "ends_at",
  dueAt: "due_at",
  sortOrder: "sort_order",
});

const RECORD_SELECT = [
  "id", "domain", "record_type", "slug", "title_ar", "title_en",
  "summary_ar", "summary_en", "body_ar", "body_en", "payload",
  "visibility", "status", "scheduled_at", "published_at", "starts_at",
  "ends_at", "due_at", "sort_order", "version", "created_by",
  "updated_by", "created_at", "updated_at", "archived_at",
].join(",");

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

function validateRecord(value, { partial = false } = {}) {
  if (!isPlainObject(value)) return "Invalid record payload";
  const allowed = [...Object.keys(RECORD_COLUMNS), "expectedVersion", "reason"];
  if (Object.keys(value).some((key) => !allowed.includes(key))) return "Unsupported record fields";

  if (!partial && (!RECORD_DOMAINS.has(value.domain) ||
      typeof value.recordType !== "string" ||
      !/^[a-z][a-z0-9_]{0,59}$/.test(value.recordType))) {
    return "Invalid record domain or type";
  }
  if (value.domain !== undefined && !RECORD_DOMAINS.has(value.domain)) return "Invalid record domain";
  if (value.recordType !== undefined &&
      (typeof value.recordType !== "string" || !/^[a-z][a-z0-9_]{0,59}$/.test(value.recordType))) {
    return "Invalid record type";
  }

  for (const key of ["titleAr", "titleEn"]) {
    if ((!partial || value[key] !== undefined) &&
        (typeof value[key] !== "string" || value[key].trim().length < 2 || value[key].length > 200)) {
      return "Arabic and English titles are required and must be under 200 characters";
    }
  }
  for (const key of ["summaryAr", "summaryEn"]) {
    if (value[key] !== undefined && value[key] !== null &&
        (typeof value[key] !== "string" || value[key].length > 1200)) return "Summary is too long";
  }
  for (const key of ["bodyAr", "bodyEn"]) {
    if (value[key] !== undefined && value[key] !== null &&
        (typeof value[key] !== "string" || value[key].length > 30000)) return "Body is too long";
  }
  if (value.slug !== undefined && value.slug !== null && value.slug !== "" &&
      (typeof value.slug !== "string" || value.slug.length > 120 ||
       !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug))) return "Invalid slug";
  if (value.visibility !== undefined && !["public", "private", "unlisted"].includes(value.visibility)) {
    return "Invalid visibility";
  }
  if (value.status !== undefined && !["draft", "published", "scheduled", "archived"].includes(value.status)) {
    return "Invalid publication status";
  }
  if (value.payload !== undefined &&
      (!isPlainObject(value.payload) || JSON.stringify(value.payload).length > 100000)) {
    return "Payload must be a JSON object under 100 KB";
  }
  for (const key of ["scheduledAt", "publishedAt", "startsAt", "endsAt", "dueAt"]) {
    const date = value[key];
    if (date !== undefined && date !== null && date !== "" &&
        (typeof date !== "string" || date.length > 40 || !Number.isFinite(Date.parse(date)))) {
      return "Invalid date value: " + key;
    }
  }
  if (value.sortOrder !== undefined &&
      (!Number.isSafeInteger(value.sortOrder) || value.sortOrder < 0 || value.sortOrder > 100000)) {
    return "Invalid sort order";
  }
  if (value.expectedVersion !== undefined &&
      (!Number.isSafeInteger(value.expectedVersion) || value.expectedVersion < 1)) {
    return "Invalid expected version";
  }
  if (value.reason !== undefined && (typeof value.reason !== "string" || value.reason.length > 500)) {
    return "Invalid revision reason";
  }
  return null;
}

function decodePathValue(value) {
  try { return decodeURIComponent(value); } catch { return ""; }
}

function decodeCursor(raw) {
  if (!raw || typeof raw !== "string" || raw.length > 300) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    if (!parsed || typeof parsed.t !== "string" || typeof parsed.id !== "string") return null;
    if (!Number.isFinite(Date.parse(parsed.t)) || !parsed.id || parsed.id.length > 128) return null;
    return parsed;
  } catch {
    return null;
  }
}

function encodeCursor(t, id) {
  return Buffer.from(JSON.stringify({ t: String(t || ""), id: String(id || "") }), "utf8").toString("base64url");
}

function mapRecordDomainToInvalidationType(domain) {
  if (domain === "academic") return "academic";
  if (domain === "contributions") return "contribution";
  if (domain === "events") return "event";
  if (domain === "surveys") return "survey";
  if (domain === "research") return "research";
  return "academic";
}

export async function handleAdminRecords({ path, method, url, request, current, can, q, out, fail, notifyMutation }) {
  const isPublicRecordsPath = path === "/api/public/records" || path.startsWith("/api/public/records/");
  if (!isPublicRecordsPath && !path.startsWith("/api/admin/records") && !path.startsWith("/api/admin/surveys/") && !path.startsWith("/api/admin/localizations")) return null;

  if (path === "/api/public/records" && method === "GET") {
    const domain = url.searchParams.get("domain") || "";
    const type = url.searchParams.get("type") || "";
    const search = String(url.searchParams.get("q") || "").trim().slice(0, 120);
    const cursorRaw = url.searchParams.get("cursor");
    const cursor = decodeCursor(cursorRaw);
    if (cursorRaw && !cursor) return fail(400, "VALIDATION_ERROR", "Invalid cursor");
    if (domain && !PUBLIC_RECORD_DOMAINS.has(domain)) return fail(400, "VALIDATION_ERROR", "Invalid public record domain");
    if (type && !/^[a-z][a-z0-9_]{0,59}$/.test(type)) return fail(400, "VALIDATION_ERROR", "Invalid public record type");
    const rawLimit = Number(url.searchParams.get("limit") || 20);
    const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(50, Math.trunc(rawLimit))) : 20;
    const now = new Date().toISOString();
    const domains = [...PUBLIC_RECORD_DOMAINS];
    const filters = [
      "visibility='public'",
      "((status='published' AND published_at IS NOT NULL AND CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)) OR (status='scheduled' AND scheduled_at IS NOT NULL AND CAST(scheduled_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)))",
      "domain IN (" + domains.map(() => "?").join(",") + ")",
    ];
    const params = [now, now, ...domains];
    if (domain) { filters.push("domain=?"); params.push(domain); }
    if (type) { filters.push("record_type=?"); params.push(type); }
    if (search) {
      filters.push("(title_ar ILIKE ? OR title_en ILIKE ? OR COALESCE(summary_ar,'') ILIKE ? OR COALESCE(summary_en,'') ILIKE ? OR COALESCE(slug,'') ILIKE ?)");
      for (let index = 0; index < 5; index += 1) params.push("%" + search + "%");
    }
    if (cursor) {
      filters.push("(COALESCE(starts_at,published_at,scheduled_at) < ? OR (COALESCE(starts_at,published_at,scheduled_at) = ? AND id > ?))");
      params.push(cursor.t, cursor.t, cursor.id);
    }
    params.push(limit + 1);
    const rows = await q(
      "SELECT " + PUBLIC_RECORD_SELECT + ", COALESCE(starts_at,published_at,scheduled_at) AS effective_at FROM admin_records WHERE " + filters.join(" AND ") +
      " ORDER BY COALESCE(starts_at,published_at,scheduled_at) DESC,id ASC LIMIT ?",
      ...params,
    ).all();
    const allRows = rows.results || [];
    const hasMore = allRows.length > limit;
    const data = (hasMore ? allRows.slice(0, limit) : allRows).map(({ effective_at: _effectiveAt, ...rest }) => rest);
    const last = hasMore ? allRows[limit - 1] : null;
    const nextCursor = hasMore && last ? encodeCursor(last.effective_at || last.published_at, last.id) : null;
    return out({ data, total: data.length, limit, nextCursor });
  }

  const publicRecordMatch = path.match(/^\/api\/public\/records\/([^/]+)\/([^/]+)$/);
  if (publicRecordMatch && method === "GET") {
    const domain = decodePathValue(publicRecordMatch[1]);
    const slug = decodePathValue(publicRecordMatch[2]);
    if (!PUBLIC_RECORD_DOMAINS.has(domain) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return fail(404, "NOT_FOUND", "Public record not found");
    }
    const now = new Date().toISOString();
    const row = await q(
      "SELECT " + PUBLIC_RECORD_SELECT + " FROM admin_records WHERE domain=? AND slug=? " +
      "AND visibility='public' AND ((status='published' AND published_at IS NOT NULL AND CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)) OR (status='scheduled' AND scheduled_at IS NOT NULL AND CAST(scheduled_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ))) LIMIT 1",
      domain, slug, now, now,
    ).first();
    if (!row) return fail(404, "NOT_FOUND", "Public record not found");
    return out(row);
  }

  const recordIdMatch = path.match(/^\/api\/admin\/records\/([^/]+)$/);
  const revisionsMatch = path.match(/^\/api\/admin\/records\/([^/]+)\/revisions$/);
  const restoreMatch = path.match(/^\/api\/admin\/records\/([^/]+)\/restore$/);
  const relationsMatch = path.match(/^\/api\/admin\/records\/([^/]+)\/relations(?:\/([^/]+))?$/);
  const responsesMatch = path.match(/^\/api\/admin\/surveys\/([^/]+)\/responses$/);
  const responseModerationMatch = path.match(/^\/api\/admin\/surveys\/([^/]+)\/responses\/([^/]+)$/);
  const localizationIdMatch = path.match(/^\/api\/admin\/localizations\/([^/]+)$/);

  if (path === "/api/admin/localizations/completeness" && method === "GET") {
    if (!(await can("records.read")) && !(await can("localization.manage"))) {
      return fail(403, "FORBIDDEN", "Missing localization read permission");
    }
    const rows = await q(
      "SELECT namespace,entry_key,MAX(status) FILTER (WHERE locale='ar') AS ar_status," +
      "MAX(status) FILTER (WHERE locale='en') AS en_status," +
      "COUNT(*) FILTER (WHERE locale='ar') AS ar_rows,COUNT(*) FILTER (WHERE locale='en') AS en_rows " +
      "FROM admin_localization_entries GROUP BY namespace,entry_key ORDER BY namespace,entry_key LIMIT 1000",
    ).all();
    const data = rows.results || [];
    const total = data.length;
    const complete = data.filter((row) => row.ar_status === "complete" && row.en_status === "complete").length;
    return out({ data, total, complete, incomplete: total - complete, completionPercent: total ? Math.round((complete / total) * 100) : 0 });
  }

  if (path === "/api/admin/localizations" && method === "GET") {
    if (!(await can("records.read")) && !(await can("localization.manage"))) {
      return fail(403, "FORBIDDEN", "Missing localization read permission");
    }
    const namespace = String(url.searchParams.get("namespace") || "").slice(0, 80);
    const locale = url.searchParams.get("locale") || "";
    const status = url.searchParams.get("status") || "";
    const search = String(url.searchParams.get("q") || "").trim().slice(0, 120);
    if (locale && !["ar", "en"].includes(locale)) return fail(400, "VALIDATION_ERROR", "Invalid locale");
    if (status && !["complete", "needs_review", "missing"].includes(status)) return fail(400, "VALIDATION_ERROR", "Invalid localization status");
    const filters = [], params = [];
    if (namespace) { filters.push("namespace=?"); params.push(namespace); }
    if (locale) { filters.push("locale=?"); params.push(locale); }
    if (status) { filters.push("status=?"); params.push(status); }
    if (search) { filters.push("(entry_key ILIKE ? OR value ILIKE ?)"); params.push("%" + search + "%", "%" + search + "%"); }
    const where = filters.length ? " WHERE " + filters.join(" AND ") : "";
    const rows = await q(
      "SELECT id,namespace,entry_key,locale,value,source,status,updated_by,updated_at FROM admin_localization_entries" +
      where + " ORDER BY namespace,entry_key,locale LIMIT 500",
      ...params,
    ).all();
    return out({ data: rows.results, total: rows.results.length });
  }

  if (path === "/api/admin/localizations" && method === "POST") {
    if (!(await can("localization.manage"))) return fail(403, "FORBIDDEN", "Missing localization.manage permission");
    const body = await request.json().catch(() => null);
    const allowed = ["namespace", "entryKey", "locale", "value", "source", "status"];
    if (!isPlainObject(body) || Object.keys(body).some((key) => !allowed.includes(key)) ||
        typeof body.namespace !== "string" || !/^[a-z0-9_.-]{1,80}$/.test(body.namespace) ||
        typeof body.entryKey !== "string" || !/^[a-z0-9_.-]{1,120}$/.test(body.entryKey) ||
        !["ar", "en"].includes(body.locale) ||
        typeof body.value !== "string" || body.value.length > 5000 ||
        (body.status !== undefined && !["complete", "needs_review", "missing"].includes(body.status)) ||
        (body.source !== undefined && body.source !== null && (typeof body.source !== "string" || body.source.length > 1000))) {
      return fail(400, "VALIDATION_ERROR", "Invalid localization entry");
    }
    const status = body.status || "needs_review";
    if (status === "complete" && !body.value.trim()) return fail(400, "VALIDATION_ERROR", "A complete translation requires a value");
    const before = await q(
      "SELECT * FROM admin_localization_entries WHERE namespace=? AND entry_key=? AND locale=? LIMIT 1",
      body.namespace, body.entryKey, body.locale,
    ).first();
    const now = new Date().toISOString();
    const entryId = crypto.randomUUID();
    const batch = await q.batch([
      q(
        "INSERT INTO admin_localization_entries(id,namespace,entry_key,locale,value,source,status,updated_by,updated_at) " +
        "VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(namespace,entry_key,locale) DO UPDATE SET value=excluded.value,source=excluded.source,status=excluded.status,updated_by=excluded.updated_by,updated_at=excluded.updated_at RETURNING *",
        entryId, body.namespace, body.entryKey, body.locale, body.value, body.source || null, status, current.id, now,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
        "SELECT ?,?,?,'admin_localization_entries',entry.id,?,to_jsonb(entry)::text FROM admin_localization_entries entry " +
        "WHERE entry.namespace=? AND entry.entry_key=? AND entry.locale=?",
        crypto.randomUUID(), current.id, before ? "update" : "create",
        before ? JSON.stringify(before) : null, body.namespace, body.entryKey, body.locale,
      ),
    ]);
    const row = batch?.[0]?.results?.[0] ?? null;
    if (!row) return fail(500, "LOCALIZATION_SAVE_FAILED", "Localization entry could not be saved");
    return out(row, before ? 200 : 201);
  }

  if (localizationIdMatch && method === "PATCH") {
    if (!(await can("localization.manage"))) return fail(403, "FORBIDDEN", "Missing localization.manage permission");
    const id = decodePathValue(localizationIdMatch[1]);
    const body = await request.json().catch(() => null);
    const allowed = ["value", "source", "status"];
    if (!isPlainObject(body) || !Object.keys(body).length || Object.keys(body).some((key) => !allowed.includes(key)) ||
        (body.value !== undefined && (typeof body.value !== "string" || body.value.length > 5000)) ||
        (body.source !== undefined && body.source !== null && (typeof body.source !== "string" || body.source.length > 1000)) ||
        (body.status !== undefined && !["complete", "needs_review", "missing"].includes(body.status))) {
      return fail(400, "VALIDATION_ERROR", "Invalid localization update");
    }
    if (body.status === "complete" && body.value !== undefined && !body.value.trim()) {
      return fail(400, "VALIDATION_ERROR", "A complete translation requires a value");
    }
    const before = await q("SELECT * FROM admin_localization_entries WHERE id=?", id).first();
    if (!before) return fail(404, "NOT_FOUND", "Localization entry not found");
    if (body.status === "complete" && !String(body.value ?? before.value ?? "").trim()) {
      return fail(400, "VALIDATION_ERROR", "A complete translation requires a value");
    }
    const keys = Object.keys(body);
    const values = keys.map((key) => key === "value" ? body.value : body[key]);
    const batch = await q.batch([
      q(
        "UPDATE admin_localization_entries SET " + keys.map((key) => (key === "entryKey" ? "entry_key" : key) + "=?").join(",") +
        ",updated_by=?,updated_at=? WHERE id=? RETURNING *",
        ...values, current.id, new Date().toISOString(), id,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
        "SELECT ?,?,'update','admin_localization_entries',entry.id,?,to_jsonb(entry)::text FROM admin_localization_entries entry WHERE entry.id=?",
        crypto.randomUUID(), current.id, JSON.stringify(before), id,
      ),
    ]);
    const row = batch?.[0]?.results?.[0] ?? null;
    if (!row) return fail(404, "NOT_FOUND", "Localization entry not found");
    return out(row);
  }


  if (path === "/api/admin/records" && method === "GET") {
    if (!(await can("records.read"))) return fail(403, "FORBIDDEN", "Missing records.read permission");
    const domain = url.searchParams.get("domain") || "";
    const type = url.searchParams.get("type") || "";
    const status = url.searchParams.get("status") || "";
    const visibility = url.searchParams.get("visibility") || "";
    const search = String(url.searchParams.get("q") || "").trim().slice(0, 120);
    if (domain && !RECORD_DOMAINS.has(domain)) return fail(400, "VALIDATION_ERROR", "Invalid record domain");
    if (type && !/^[a-z][a-z0-9_]{0,59}$/.test(type)) return fail(400, "VALIDATION_ERROR", "Invalid record type filter");
    if (status && !["all", "draft", "published", "scheduled", "archived"].includes(status)) {
      return fail(400, "VALIDATION_ERROR", "Invalid status filter");
    }
    if (visibility && !["all", "public", "private", "unlisted"].includes(visibility)) {
      return fail(400, "VALIDATION_ERROR", "Invalid visibility filter");
    }
    const rawLimit = Number(url.searchParams.get("limit") || 100);
    const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(200, Math.trunc(rawLimit))) : 100;
    const filters = [];
    const params = [];
    const add = (clause, value) => { filters.push(clause); params.push(value); };
    if (domain) add("domain=?", domain);
    if (type) add("record_type=?", type);
    if (status && status !== "all") add("status=?", status);
    if (visibility && visibility !== "all") add("visibility=?", visibility);
    if (search) {
      filters.push("(title_ar ILIKE ? OR title_en ILIKE ? OR COALESCE(slug,'') ILIKE ? OR record_type ILIKE ?)");
      for (let i = 0; i < 4; i += 1) params.push("%" + search + "%");
    }
    params.push(limit);
    const where = filters.length ? " WHERE " + filters.join(" AND ") : "";
    const rows = await q("SELECT " + RECORD_SELECT + " FROM admin_records" + where +
      " ORDER BY updated_at DESC,id ASC LIMIT ?", ...params).all();
    return out({ data: rows.results, total: rows.results.length, limit });
  }

  if (recordIdMatch && method === "GET") {
    if (!(await can("records.read"))) return fail(403, "FORBIDDEN", "Missing records.read permission");
    const id = decodePathValue(recordIdMatch[1]);
    const row = await q("SELECT " + RECORD_SELECT + " FROM admin_records WHERE id=? LIMIT 1", id).first();
    if (!row) return fail(404, "NOT_FOUND", "Record not found");
    return out(row);
  }

  if (path === "/api/admin/records" && method === "POST") {
    if (!(await can("records.write"))) return fail(403, "FORBIDDEN", "Missing records.write permission");
    const body = await request.json().catch(() => null);
    const invalid = validateRecord(body);
    if (invalid) return fail(400, "VALIDATION_ERROR", invalid);
    const canPublish = await can("records.publish");
    if ((body.status === "published" || body.status === "scheduled") && !canPublish) {
      return fail(403, "FORBIDDEN", "Missing records.publish permission");
    }
    const status = body.status || (canPublish ? "published" : "draft");
    const visibility = body.visibility || (status === "published" ? "public" : "private");
    if (status === "scheduled" && !body.scheduledAt) {
      return fail(400, "VALIDATION_ERROR", "Scheduled records require scheduledAt");
    }
    const now = new Date().toISOString();
    const id = crypto.randomUUID();
    const publishedAt = status === "published" ? (body.publishedAt || now) : null;
    const batch = await q.batch([
      q(
        "INSERT INTO admin_records(id,domain,record_type,slug,title_ar,title_en,summary_ar,summary_en,body_ar,body_en,payload,visibility,status,scheduled_at,published_at,starts_at,ends_at,due_at,sort_order,created_by,updated_by) " +
        "VALUES(?,?,?,?,?,?,?,?,?,?,?::jsonb,?,?,?,?,?,?,?,?,?,?) RETURNING " + RECORD_SELECT,
        id, body.domain, body.recordType, body.slug || null, body.titleAr.trim(), body.titleEn.trim(),
        body.summaryAr || null, body.summaryEn || null, body.bodyAr || null, body.bodyEn || null,
        JSON.stringify(body.payload || {}), visibility, status, body.scheduledAt || null, publishedAt,
        body.startsAt || null, body.endsAt || null, body.dueAt || null, body.sortOrder || 0, current.id, current.id,
      ),
      q(
        "INSERT INTO admin_record_revisions(id,record_id,version,snapshot,actor_user_id,reason) " +
        "SELECT ?,r.id,r.version,to_jsonb(r),?,'create' FROM admin_records r WHERE r.id=?",
        crypto.randomUUID(), current.id, id,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) " +
        "SELECT ?,?,'create','admin_records',r.id,to_jsonb(r)::text FROM admin_records r WHERE r.id=?",
        crypto.randomUUID(), current.id, id,
      ),
    ]);
    const row = batch?.[0]?.results?.[0] ?? null;
    if (!row) return fail(500, "RECORD_CREATE_FAILED", "Record could not be created");
    if (status === "published" && visibility === "public") {
      await notifyMutation?.({
        action: "publish",
        resourceType: mapRecordDomainToInvalidationType(body.domain),
        id,
        slug: body.slug || id,
        locales: ["ar", "en"],
      });
    }
    return out(row, 201);
  }

  if (recordIdMatch && method === "PATCH") {
    if (!(await can("records.write"))) return fail(403, "FORBIDDEN", "Missing records.write permission");
    const id = decodePathValue(recordIdMatch[1]);
    const body = await request.json().catch(() => null);
    const invalid = validateRecord(body, { partial: true });
    if (invalid) return fail(400, "VALIDATION_ERROR", invalid);
    const before = await q("SELECT * FROM admin_records WHERE id=? LIMIT 1", id).first();
    if (!before) return fail(404, "NOT_FOUND", "Record not found");
    const expectedVersion = Number(body.expectedVersion ?? before.version);
    if (expectedVersion !== Number(before.version)) {
      return fail(409, "VERSION_CONFLICT", "The record changed elsewhere. Reload it before saving.");
    }
    if ((body.status === "published" || body.status === "scheduled" ||
        (body.visibility === "public" && (body.status ?? before.status) === "published")) &&
        !(await can("records.publish"))) {
      return fail(403, "FORBIDDEN", "Missing records.publish permission");
    }
    const nextStarts = body.startsAt ?? before.starts_at;
    const nextEnds = body.endsAt ?? before.ends_at;
    if (nextStarts && nextEnds && Date.parse(nextEnds) < Date.parse(nextStarts)) {
      return fail(400, "VALIDATION_ERROR", "End date must not precede start date");
    }
    const nextStatus = body.status ?? before.status;
    const nextScheduled = body.scheduledAt ?? before.scheduled_at;
    if (nextStatus === "scheduled" && !nextScheduled) {
      return fail(400, "VALIDATION_ERROR", "Scheduled records require scheduledAt");
    }
    const updateKeys = Object.keys(RECORD_COLUMNS).filter((key) => Object.prototype.hasOwnProperty.call(body, key));
    if (!updateKeys.length) return fail(400, "VALIDATION_ERROR", "No editable fields supplied");
    const setParts = updateKeys.map((key) => RECORD_COLUMNS[key] + (key === "payload" ? "=?::jsonb" : "=?"));
    const values = updateKeys.map((key) => key === "payload" ? JSON.stringify(body[key]) : body[key]);
    if (body.status === "published" && !body.publishedAt && !before.published_at) {
      setParts.push("published_at=?");
      values.push(new Date().toISOString());
    } else if (body.status === "draft" && !Object.prototype.hasOwnProperty.call(body, "publishedAt")) {
      setParts.push("published_at=NULL");
    }
    if (body.status === "archived") {
      setParts.push("archived_at=?");
      values.push(new Date().toISOString());
      if (body.visibility === undefined) setParts.push("visibility='private'");
    } else if (body.status !== undefined) {
      setParts.push("archived_at=NULL");
    }
    const row = await q(
      "WITH previous AS (SELECT to_jsonb(r) AS snapshot FROM admin_records r WHERE r.id=? AND r.version=? FOR UPDATE), " +
      "updated AS (UPDATE admin_records SET " + setParts.join(",") +
      ",version=version+1,updated_by=?,updated_at=? WHERE id=? AND version=? RETURNING *), " +
      "revision AS (INSERT INTO admin_record_revisions(id,record_id,version,snapshot,actor_user_id,reason) " +
      "SELECT ?,updated.id,(previous.snapshot->>'version')::integer,previous.snapshot,?,? FROM updated CROSS JOIN previous RETURNING id), " +
      "audit AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
      "SELECT ?,?,'update','admin_records',updated.id,previous.snapshot::text,to_jsonb(updated)::text FROM updated CROSS JOIN previous RETURNING id) " +
      "SELECT * FROM updated",
      id, expectedVersion, ...values, current.id, new Date().toISOString(), id, expectedVersion,
      crypto.randomUUID(), current.id, body.reason || "update", crypto.randomUUID(), current.id,
    ).first();
    if (!row) return fail(409, "VERSION_CONFLICT", "The record changed while saving. Reload it before retrying.");
    const action = row.status === "archived" ? "archive" : row.visibility !== "public" || row.status === "draft" ? "hide" : row.status === "published" ? "publish" : "edit";
    await notifyMutation?.({
      action,
      resourceType: mapRecordDomainToInvalidationType(row.domain),
      id: row.id,
      slug: row.slug || row.id,
      locales: ["ar", "en"],
    });
    return out(row);
  }

  if (recordIdMatch && method === "DELETE") {
    if (!(await can("records.archive"))) return fail(403, "FORBIDDEN", "Missing records.archive permission");
    const id = decodePathValue(recordIdMatch[1]);
    const now = new Date().toISOString();
    const row = await q(
      "WITH previous AS (SELECT to_jsonb(r) AS snapshot FROM admin_records r WHERE r.id=? FOR UPDATE), " +
      "updated AS (UPDATE admin_records SET status='archived',visibility='private',archived_at=?,version=version+1,updated_at=?,updated_by=? " +
      "WHERE id=? AND status<>'archived' RETURNING *), " +
      "revision AS (INSERT INTO admin_record_revisions(id,record_id,version,snapshot,actor_user_id,reason) " +
      "SELECT ?,updated.id,(previous.snapshot->>'version')::integer,previous.snapshot,?,'archive' FROM updated CROSS JOIN previous RETURNING id), " +
      "audit AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
      "SELECT ?,?,'archive','admin_records',updated.id,previous.snapshot::text,to_jsonb(updated)::text FROM updated CROSS JOIN previous RETURNING id) " +
      "SELECT * FROM updated",
      id, now, now, current.id, id, crypto.randomUUID(), current.id, crypto.randomUUID(), current.id,
    ).first();
    if (!row) return fail(404, "NOT_FOUND", "Record not found or already archived");
    await notifyMutation?.({
      action: "archive",
      resourceType: mapRecordDomainToInvalidationType(row.domain),
      id: row.id,
      slug: row.slug || row.id,
      locales: ["ar", "en"],
    });
    return out({ success: true, record: row });
  }

  if (restoreMatch && method === "POST") {
    if (!(await can("records.archive"))) return fail(403, "FORBIDDEN", "Missing records.archive permission");
    const id = decodePathValue(restoreMatch[1]);
    const now = new Date().toISOString();
    const row = await q(
      "WITH previous AS (SELECT to_jsonb(r) AS snapshot FROM admin_records r WHERE r.id=? AND r.status='archived' FOR UPDATE), " +
      "updated AS (UPDATE admin_records SET status='draft',visibility='private',published_at=NULL,archived_at=NULL,version=version+1,updated_at=?,updated_by=? " +
      "WHERE id=? AND status='archived' RETURNING *), " +
      "revision AS (INSERT INTO admin_record_revisions(id,record_id,version,snapshot,actor_user_id,reason) " +
      "SELECT ?,updated.id,(previous.snapshot->>'version')::integer,previous.snapshot,?,'restore' FROM updated CROSS JOIN previous RETURNING id), " +
      "audit AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
      "SELECT ?,?,'restore','admin_records',updated.id,previous.snapshot::text,to_jsonb(updated)::text FROM updated CROSS JOIN previous RETURNING id) " +
      "SELECT * FROM updated",
      id, now, current.id, id, crypto.randomUUID(), current.id, crypto.randomUUID(), current.id,
    ).first();
    if (!row) return fail(404, "NOT_FOUND", "Archived record not found");
    await notifyMutation?.({
      action: "restore",
      resourceType: mapRecordDomainToInvalidationType(row.domain),
      id: row.id,
      slug: row.slug || row.id,
      locales: ["ar", "en"],
    });
    return out(row);
  }

  if (revisionsMatch && method === "GET") {
    if (!(await can("records.read"))) return fail(403, "FORBIDDEN", "Missing records.read permission");
    const id = decodePathValue(revisionsMatch[1]);
    const rows = await q(
      "SELECT id,record_id,version,snapshot,actor_user_id,reason,created_at FROM admin_record_revisions WHERE record_id=? ORDER BY version DESC,created_at DESC LIMIT 50",
      id,
    ).all();
    return out({ data: rows.results });
  }

  if (relationsMatch && method === "GET") {
    if (!(await can("records.read"))) return fail(403, "FORBIDDEN", "Missing records.read permission");
    const id = decodePathValue(relationsMatch[1]);
    const rows = await q(
      "SELECT rel.id,rel.source_record_id,rel.target_record_id,rel.relation_type,rel.metadata,rel.created_at,target.domain,target.record_type,target.title_ar,target.title_en " +
      "FROM admin_record_relations rel JOIN admin_records target ON target.id=rel.target_record_id WHERE rel.source_record_id=? ORDER BY rel.created_at DESC LIMIT 100",
      id,
    ).all();
    return out({ data: rows.results });
  }

  if (relationsMatch && method === "POST" && !relationsMatch[2]) {
    if (!(await can("records.write"))) return fail(403, "FORBIDDEN", "Missing records.write permission");
    const id = decodePathValue(relationsMatch[1]);
    const body = await request.json().catch(() => null);
    if (!isPlainObject(body) || typeof body.targetRecordId !== "string" ||
        body.targetRecordId === id || typeof body.relationType !== "string" ||
        !/^[a-z][a-z0-9_]{0,59}$/.test(body.relationType) ||
        Object.keys(body).some((key) => !["targetRecordId", "relationType", "metadata"].includes(key)) ||
        (body.metadata !== undefined && !isPlainObject(body.metadata))) {
      return fail(400, "VALIDATION_ERROR", "Invalid record relation");
    }
    const source = await q("SELECT id FROM admin_records WHERE id=?", id).first();
    const target = await q("SELECT id FROM admin_records WHERE id=?", body.targetRecordId).first();
    if (!source || !target) return fail(404, "NOT_FOUND", "Source or related record not found");
    const relationId = crypto.randomUUID();
    const batch = await q.batch([
      q(
        "INSERT INTO admin_record_relations(id,source_record_id,target_record_id,relation_type,metadata,created_by) " +
        "VALUES(?,?,?,?,?::jsonb,?) ON CONFLICT(source_record_id,target_record_id,relation_type) DO NOTHING RETURNING *",
        relationId, id, body.targetRecordId, body.relationType, JSON.stringify(body.metadata || {}), current.id,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) " +
        "SELECT ?,?,'link','admin_record_relations',rel.id,to_jsonb(rel)::text FROM admin_record_relations rel WHERE rel.id=?",
        crypto.randomUUID(), current.id, relationId,
      ),
    ]);
    const row = batch?.[0]?.results?.[0] ?? null;
    if (!row) return fail(409, "RELATION_EXISTS", "This relation already exists");
    return out(row, 201);
  }

  if (relationsMatch && relationsMatch[2] && method === "DELETE") {
    if (!(await can("records.write"))) return fail(403, "FORBIDDEN", "Missing records.write permission");
    const id = decodePathValue(relationsMatch[1]);
    const relationId = decodePathValue(relationsMatch[2]);
    const before = await q("SELECT * FROM admin_record_relations WHERE id=? AND source_record_id=?", relationId, id).first();
    if (!before) return fail(404, "NOT_FOUND", "Relation not found");
    const removed = await q(
      "WITH removed AS (DELETE FROM admin_record_relations WHERE id=? AND source_record_id=? RETURNING *) " +
      "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json) " +
      "SELECT ?,?,'unlink','admin_record_relations',removed.id,to_jsonb(removed)::text FROM removed RETURNING resource_id",
      relationId, id, crypto.randomUUID(), current.id,
    ).first();
    if (!removed) return fail(404, "NOT_FOUND", "Relation not found");
    return out({ success: true, id: relationId });
  }

  if (responsesMatch && method === "GET") {
    if (!(await can("surveys.responses.read"))) {
      return fail(403, "FORBIDDEN", "Missing surveys.responses.read permission");
    }
    const surveyId = decodePathValue(responsesMatch[1]);
    const survey = await q("SELECT id FROM admin_records WHERE id=? AND domain='surveys'", surveyId).first();
    if (!survey) return fail(404, "SURVEY_NOT_FOUND", "Survey not found");
    const rows = await q(
      "SELECT id,survey_record_id,answers_json,consent_at,moderation_status,retention_until,created_at " +
      "FROM admin_survey_responses WHERE survey_record_id=? ORDER BY created_at DESC LIMIT 200",
      surveyId,
    ).all();
    return out({ data: rows.results, total: rows.results.length });
  }

  if (responseModerationMatch && method === "PATCH") {
    if (!(await can("surveys.responses.read")) || !(await can("records.write"))) {
      return fail(403, "FORBIDDEN", "Missing survey moderation permissions");
    }
    const surveyId = decodePathValue(responseModerationMatch[1]);
    const responseId = decodePathValue(responseModerationMatch[2]);
    const body = await request.json().catch(() => null);
    if (!isPlainObject(body) || !["pending", "approved", "rejected"].includes(body.moderationStatus) ||
        Object.keys(body).some((k) => k !== "moderationStatus")) {
      return fail(400, "VALIDATION_ERROR", "Invalid survey response moderation status");
    }
    const updated = await q(
      "WITH prior AS (SELECT id,survey_record_id,moderation_status FROM admin_survey_responses WHERE id=? AND survey_record_id=? FOR UPDATE), " +
      "changed AS (UPDATE admin_survey_responses target SET moderation_status=? FROM prior WHERE target.id=prior.id RETURNING target.id,target.survey_record_id,target.moderation_status), " +
      "audited AS (INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
      "SELECT ?,?,'moderate','admin_survey_responses',changed.id,to_jsonb(prior)::text,to_jsonb(changed)::text FROM prior JOIN changed ON changed.id=prior.id RETURNING id) " +
      "SELECT id,survey_record_id,moderation_status FROM changed",
      responseId, surveyId, body.moderationStatus, crypto.randomUUID(), current.id,
    ).first();
    if (!updated) return fail(404, "NOT_FOUND", "Survey response not found");
    return out(updated);
  }

  return null;
}
