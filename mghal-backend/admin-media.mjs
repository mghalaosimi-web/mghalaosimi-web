const ALLOWED_TYPES = new Set([
  "image/jpeg", "image/png", "image/webp", "image/svg+xml", "application/pdf",
]);

const sha256 = async (bytes) => {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((value) => value.toString(16).padStart(2, "0")).join("");
};

function detectMediaType(bytes) {
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff &&
      bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9) return "image/jpeg";
  if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e &&
      bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a &&
      String.fromCharCode(...bytes.slice(12, 16)) === "IHDR") return "image/png";
  if (bytes.length >= 16 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP" && new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(4, true) + 8 <= bytes.length) return "image/webp";
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-" &&
      new TextDecoder().decode(bytes.slice(Math.max(0, bytes.length - 2048))).includes("%%EOF")) return "application/pdf";
  const text = new TextDecoder().decode(bytes).replace(/^\uFEFF/, "").trim();
  if (/<svg(?:\s|>)/i.test(text) && /<\/svg\s*>/i.test(text)) {
    if (/<!DOCTYPE|<!ENTITY|<script\b|<foreignObject\b|\bon[a-z]+\s*=|javascript:|@import|url\s*\(|(?:href|src)\s*=\s*["'](?:https?:)?\/\/|(?:href|src)\s*=\s*["']data:/i.test(text)) {
      return "application/x-unsafe-svg";
    }
    return "image/svg+xml";
  }
  return "application/octet-stream";
}

function optionalText(value, max = 250) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string" || value.length > max) return undefined;
  return value.trim() || null;
}

function safeHttpUrl(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string" || value.length > 1000) return undefined;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

const MEDIA_COLUMNS = [
  "m.id", "m.storage_provider", "m.storage_key", "m.public_url", "m.original_name",
  "m.mime_type", "m.size_bytes", "m.alt_ar", "m.alt_en", "m.created_at",
  "COALESCE(meta.visibility,'private') AS visibility",
  "COALESCE(meta.lifecycle_state,'active') AS lifecycle_state",
  "meta.sha256", "meta.detected_mime_type", "meta.source_url", "meta.creator",
  "meta.rights_holder", "meta.license", "meta.permission_reference",
  "rev.asset_group_id AS asset_group_id",
  "COALESCE(refs.reference_count, 0) AS reference_count",
].join(",");

const MEDIA_LIST_SQL =
  "WITH rev AS (SELECT DISTINCT ON (media_id) media_id, asset_group_id FROM media_asset_revisions ORDER BY media_id, revision_number DESC), " +
  "refs AS (SELECT media_id, SUM(cnt)::integer AS reference_count FROM (" +
  "  SELECT cover_media_id AS media_id, COUNT(*) AS cnt FROM projects WHERE cover_media_id IS NOT NULL GROUP BY cover_media_id " +
  "  UNION ALL SELECT avatar_media_id AS media_id, COUNT(*) AS cnt FROM identity_profiles WHERE avatar_media_id IS NOT NULL GROUP BY avatar_media_id " +
  "  UNION ALL SELECT media_id, COUNT(*) AS cnt FROM achievements WHERE media_id IS NOT NULL GROUP BY media_id " +
  "  UNION ALL SELECT cover_media_id AS media_id, COUNT(*) AS cnt FROM articles WHERE cover_media_id IS NOT NULL GROUP BY cover_media_id " +
  "  UNION ALL SELECT image_media_id AS media_id, COUNT(*) AS cnt FROM certificates WHERE image_media_id IS NOT NULL GROUP BY image_media_id " +
  "  UNION ALL SELECT pdf_media_id AS media_id, COUNT(*) AS cnt FROM certificates WHERE pdf_media_id IS NOT NULL GROUP BY pdf_media_id" +
  ") counts GROUP BY media_id) " +
  "SELECT " + MEDIA_COLUMNS + " FROM media m " +
  "LEFT JOIN media_admin_metadata meta ON meta.media_id=m.id " +
  "LEFT JOIN rev ON rev.media_id=m.id " +
  "LEFT JOIN refs ON refs.media_id=m.id " +
  "ORDER BY m.created_at DESC LIMIT 200";

export async function handleAdminMedia({ path, method, request, current, can, q, out, fail, headers, env, notifyMutation }) {
  if (!path.startsWith("/api/admin/media")) return null;

  if (path === "/api/admin/media" && method === "GET") {
    if (!(await can("content.read"))) return fail(403, "FORBIDDEN", "Missing content.read permission");
    const rows = await q(MEDIA_LIST_SQL).all();
    return out({ data: rows.results, total: rows.results.length });
  }

  if (path === "/api/admin/media" && method === "POST") {
    if (!(await can("media.manage"))) return fail(403, "FORBIDDEN", "Missing media.manage permission");
    let form;
    try { form = await request.formData(); }
    catch { return fail(400, "INVALID_MEDIA", "The upload form could not be read"); }
    const file = form.get("file");
    if (!(file instanceof File) || file.size < 1 || file.size > 1572864) {
      return fail(400, "INVALID_MEDIA", "Select a file between 1 byte and 1.5 MiB");
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const detectedType = detectMediaType(bytes);
    if (!ALLOWED_TYPES.has(detectedType) || (file.type && file.type !== detectedType)) {
      return fail(400, "INVALID_MEDIA_SIGNATURE", "The file content does not match an allowed JPEG, PNG, WebP, safe SVG or PDF type");
    }

    const altAr = optionalText(form.get("alt_ar"), 250);
    const altEn = optionalText(form.get("alt_en"), 250);
    if (detectedType.startsWith("image/") && (!altAr || !altEn)) {
      return fail(400, "MEDIA_ALT_REQUIRED", "Images require meaningful Arabic and English alternative text");
    }
    const creator = optionalText(form.get("creator"), 250);
    const rightsHolder = optionalText(form.get("rights_holder"), 250);
    const license = optionalText(form.get("license"), 120);
    const permissionReference = optionalText(form.get("permission_reference"), 1000);
    const sourceUrl = safeHttpUrl(form.get("source_url"));
    if ([altAr, altEn, creator, rightsHolder, license, permissionReference, sourceUrl].includes(undefined)) {
      return fail(400, "INVALID_MEDIA_METADATA", "Check the length and format of the media rights and description fields");
    }
    const requestedVisibility = String(form.get("visibility") || "private");
    if (!["public", "private", "unlisted"].includes(requestedVisibility)) {
      return fail(400, "INVALID_MEDIA_METADATA", "Invalid media visibility");
    }

    const id = crypto.randomUUID();
    const requestedGroup = optionalText(form.get("asset_group_id"), 100);
    if (requestedGroup === undefined) return fail(400, "INVALID_MEDIA_REVISION", "Invalid media revision group");
    let assetGroupId = id;
    let revisionNumber = 1;
    let replacesMediaId = null;
    if (requestedGroup) {
      const latest = await q("SELECT asset_group_id,revision_number,media_id FROM media_asset_revisions WHERE asset_group_id=? ORDER BY revision_number DESC LIMIT 1", requestedGroup).first();
      if (!latest) return fail(404, "MEDIA_REVISION_GROUP_NOT_FOUND", "The original media asset was not found");
      assetGroupId = latest.asset_group_id;
      revisionNumber = Number(latest.revision_number) + 1;
      replacesMediaId = latest.media_id;
    }
    const checksum = await sha256(bytes);
    const siteUrl = (env.PUBLIC_SITE_URL || (env.VERCEL_ENV === "preview" && env.VERCEL_URL ? "https://" + env.VERCEL_URL : "https://mghalaosimi-web.vercel.app")).replace(/\/+$/, "");
    const publicUrl = detectedType.startsWith("image/") ? siteUrl + "/api/public/media/" + id : null;
    const metadata = {
      sha256: checksum, detected_mime_type: detectedType, source_url: sourceUrl,
      creator, rights_holder: rightsHolder, license, permission_reference: permissionReference,
      visibility: requestedVisibility,
    };
    const mediaInsert = q(
      "INSERT INTO media(id,storage_provider,storage_key,public_url,original_name,mime_type,size_bytes,alt_ar,alt_en,uploaded_by,blob_data) " +
      "VALUES(?,'postgres',?,?,?,?,?,?,?,?,?) RETURNING id,storage_provider,storage_key,public_url,original_name,mime_type,size_bytes,alt_ar,alt_en,created_at",
      id, "postgres:" + id, publicUrl, String(file.name || "upload").slice(0, 255), detectedType,
      file.size, altAr, altEn, current.id, bytes,
    );
    const batch = await q.batch([
      mediaInsert,
      q(
        "INSERT INTO media_admin_metadata(media_id,sha256,detected_mime_type,source_url,creator,rights_holder,license,permission_reference,visibility) " +
        "VALUES(?,?,?,?,?,?,?,?,?)",
        id, checksum, detectedType, sourceUrl, creator, rightsHolder, license, permissionReference, requestedVisibility,
      ),
      q(
        "INSERT INTO media_asset_revisions(id,asset_group_id,media_id,revision_number,replaces_media_id,checksum_sha256,metadata_snapshot,created_by) " +
        "VALUES(?,?,?,?,?,?,?::jsonb,?)",
        crypto.randomUUID(), assetGroupId, id, revisionNumber, replacesMediaId, checksum,
        JSON.stringify({ ...metadata, original_name: String(file.name || "upload").slice(0, 255), mime_type: detectedType, size_bytes: file.size }), current.id,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) VALUES(?,?,?,?,?,?)",
        crypto.randomUUID(), current.id, "upload", "media", id,
        JSON.stringify({ mime_type: detectedType, size_bytes: file.size, sha256: checksum, visibility: requestedVisibility }),
      ),
    ]);
    const row = batch?.[0]?.results?.[0] ?? null;
    if (!row) return fail(500, "MEDIA_UPLOAD_FAILED", "The file could not be stored");
    await notifyMutation?.({ action: "media.replace", resourceType: "media", id, slug: id, locales: [] });
    return out({ ...row, ...metadata, asset_group_id: assetGroupId, revision_number: revisionNumber, replaces_media_id: replacesMediaId, reference_count: 0, lifecycle_state: "active" }, 201);
  }

  const revisionMatch = path.match(/^\/api\/admin\/media\/([^/]+)\/revisions$/);
  const restoreMatch = path.match(/^\/api\/admin\/media\/([^/]+)\/restore$/);
  const idMatch = path.match(/^\/api\/admin\/media\/([^/]+)$/);

  if (revisionMatch && method === "GET") {
    if (!(await can("content.read"))) return fail(403, "FORBIDDEN", "Missing content.read permission");
    const id = decodeURIComponent(revisionMatch[1]);
    const currentRevision = await q("SELECT asset_group_id FROM media_asset_revisions WHERE media_id=?", id).first();
    if (!currentRevision) return fail(404, "MEDIA_REVISIONS_NOT_FOUND", "No revision history exists for this file");
    const rows = await q(
      "SELECT r.id,r.asset_group_id,r.media_id,r.revision_number,r.replaces_media_id,r.checksum_sha256,r.metadata_snapshot,r.created_at,m.original_name,m.mime_type,m.size_bytes " +
      "FROM media_asset_revisions r JOIN media m ON m.id=r.media_id WHERE r.asset_group_id=? ORDER BY r.revision_number DESC LIMIT 50",
      currentRevision.asset_group_id,
    ).all();
    return out({ data: rows.results });
  }

  if (restoreMatch && method === "POST") {
    if (!(await can("media.manage"))) return fail(403, "FORBIDDEN", "Missing media.manage permission");
    const id = decodeURIComponent(restoreMatch[1]);
    const before = await q("SELECT m.id,meta.lifecycle_state,meta.visibility FROM media m LEFT JOIN media_admin_metadata meta ON meta.media_id=m.id WHERE m.id=?", id).first();
    if (!before) return fail(404, "MEDIA_NOT_FOUND", "Media not found");
    const restoredAt = new Date().toISOString();
    const restored = await q.batch([
      q(
        "INSERT INTO media_admin_metadata(media_id,lifecycle_state,visibility,archived_at,updated_at) VALUES(?,'active','private',NULL,?) ON CONFLICT(media_id) DO UPDATE SET lifecycle_state='active',visibility='private',archived_at=NULL,updated_at=excluded.updated_at RETURNING media_id,lifecycle_state,visibility",
        id, restoredAt,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) VALUES(?,?,?,?,?,?,?)",
        crypto.randomUUID(), current.id, "restore", "media", id, JSON.stringify(before),
        JSON.stringify({ media_id: id, lifecycle_state: "active", visibility: "private" }),
      ),
    ]);
    const row = restored?.[0]?.results?.[0] ?? null;
    if (!row) return fail(500, "MEDIA_RESTORE_FAILED", "Media could not be restored");
    await notifyMutation?.({ action: "restore", resourceType: "media", id, slug: id, locales: [] });
    return out({ success: true, media: row });
  }

  if (idMatch && method === "PATCH") {
    if (!(await can("media.manage"))) return fail(403, "FORBIDDEN", "Missing media.manage permission");
    const id = decodeURIComponent(idMatch[1]);
    const body = await request.json().catch(() => null);
    const allowed = ["altAr", "altEn", "sourceUrl", "creator", "rightsHolder", "license", "permissionReference", "visibility"];
    if (!body || typeof body !== "object" || Array.isArray(body) || !Object.keys(body).length ||
        Object.keys(body).some((key) => !allowed.includes(key))) {
      return fail(400, "VALIDATION_ERROR", "Invalid media metadata payload");
    }
    const values = {};
    for (const [key, column] of [["altAr", "alt_ar"], ["altEn", "alt_en"]]) {
      if (body[key] !== undefined) {
        const value = optionalText(body[key], 250);
        if (value === undefined) return fail(400, "VALIDATION_ERROR", "Alt text must be under 250 characters");
        values[column] = value;
      }
    }
    for (const [key, column, max] of [
      ["creator", "creator", 250], ["rightsHolder", "rights_holder", 250],
      ["license", "license", 120], ["permissionReference", "permission_reference", 1000],
    ]) {
      if (body[key] !== undefined) {
        const value = optionalText(body[key], max);
        if (value === undefined) return fail(400, "VALIDATION_ERROR", "Invalid media rights metadata");
        values[column] = value;
      }
    }
    if (body.sourceUrl !== undefined) {
      const value = safeHttpUrl(body.sourceUrl);
      if (value === undefined) return fail(400, "VALIDATION_ERROR", "Source URL must be an absolute HTTP(S) URL");
      values.source_url = value;
    }
    if (body.visibility !== undefined) {
      if (!["public", "private", "unlisted"].includes(body.visibility)) return fail(400, "VALIDATION_ERROR", "Invalid media visibility");
      values.visibility = body.visibility;
    }
    const before = await q("SELECT m.id,m.alt_ar,m.alt_en,meta.* FROM media m LEFT JOIN media_admin_metadata meta ON meta.media_id=m.id WHERE m.id=? LIMIT 1", id).first();
    if (!before) return fail(404, "MEDIA_NOT_FOUND", "Media not found");
    const statements = [];
    const now = new Date().toISOString();
    if (Object.keys(values).some((key) => key === "alt_ar" || key === "alt_en")) {
      statements.push(q(
        "UPDATE media SET alt_ar=?,alt_en=? WHERE id=?",
        Object.prototype.hasOwnProperty.call(values, "alt_ar") ? values.alt_ar : before.alt_ar,
        Object.prototype.hasOwnProperty.call(values, "alt_en") ? values.alt_en : before.alt_en, id,
      ));
    }
    const metadataKeys = Object.keys(values).filter((key) => !["alt_ar", "alt_en"].includes(key));
    if (metadataKeys.length) {
      const columns = metadataKeys.map((key) => key + "=?").join(",");
      statements.push(q(
        "INSERT INTO media_admin_metadata(media_id," + metadataKeys.join(",") + ") VALUES(?," + metadataKeys.map(() => "?").join(",") + ") " +
        "ON CONFLICT(media_id) DO UPDATE SET " + columns + ",updated_at=?",
        id, ...metadataKeys.map((key) => values[key]), ...metadataKeys.map((key) => values[key]), now,
      ));
    }
    const afterSnapshot = { ...before, ...values, ...(metadataKeys.length ? { updated_at: now } : {}) };
    statements.push(q(
      "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) VALUES(?,?,?,?,?,?,?)",
      crypto.randomUUID(), current.id, "update", "media", id, JSON.stringify(before), JSON.stringify(afterSnapshot),
    ));
    statements.push(q("SELECT m.id,m.alt_ar,m.alt_en,meta.* FROM media m LEFT JOIN media_admin_metadata meta ON meta.media_id=m.id WHERE m.id=? LIMIT 1", id));
    const updated = await q.batch(statements);
    const after = updated?.[updated.length - 1]?.results?.[0] ?? null;
    if (!after) return fail(500, "MEDIA_UPDATE_FAILED", "Media metadata could not be updated");
    await notifyMutation?.({ action: "edit", resourceType: "media", id, slug: id, locales: [] });
    return out(after);
  }

  if (idMatch && method === "DELETE") {
    if (!(await can("media.manage"))) return fail(403, "FORBIDDEN", "Missing media.manage permission");
    const id = decodeURIComponent(idMatch[1]);
    const before = await q("SELECT m.id,m.original_name,meta.lifecycle_state,meta.visibility FROM media m LEFT JOIN media_admin_metadata meta ON meta.media_id=m.id WHERE m.id=? LIMIT 1", id).first();
    if (!before) return fail(404, "MEDIA_NOT_FOUND", "Media not found");
    const references = await q(
      "SELECT (SELECT COUNT(*) FROM projects WHERE cover_media_id=?) + " +
      "(SELECT COUNT(*) FROM identity_profiles WHERE avatar_media_id=?) + " +
      "(SELECT COUNT(*) FROM achievements WHERE media_id=?) + " +
      "(SELECT COUNT(*) FROM articles WHERE cover_media_id=?) + " +
      "(SELECT COUNT(*) FROM certificates WHERE image_media_id=? OR pdf_media_id=?) AS count",
      id, id, id, id, id, id,
    ).first();
    if (Number(references?.count || 0) > 0) {
      return fail(409, "MEDIA_IN_USE", "This file is still referenced by published or draft content. Replace or detach those references before archiving it.");
    }
    const archivedAt = new Date().toISOString();
    const archivedSnapshot = { media_id: id, visibility: "private", lifecycle_state: "archived", archived_at: archivedAt };
    const archived = await q.batch([
      q(
        "INSERT INTO media_admin_metadata(media_id,visibility,lifecycle_state,archived_at,updated_at) " +
        "SELECT ?,'private','archived',?,? WHERE NOT EXISTS (SELECT 1 FROM projects WHERE cover_media_id=?) " +
        "AND NOT EXISTS (SELECT 1 FROM identity_profiles WHERE avatar_media_id=?) " +
        "AND NOT EXISTS (SELECT 1 FROM achievements WHERE media_id=?) " +
        "AND NOT EXISTS (SELECT 1 FROM articles WHERE cover_media_id=?) " +
        "AND NOT EXISTS (SELECT 1 FROM certificates WHERE image_media_id=? OR pdf_media_id=?) " +
        "ON CONFLICT(media_id) DO UPDATE SET visibility='private',lifecycle_state='archived',archived_at=excluded.archived_at,updated_at=excluded.updated_at " +
        "RETURNING media_id,visibility,lifecycle_state,archived_at",
        id, archivedAt, archivedAt, id, id, id, id, id, id,
      ),
      q(
        "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,before_json,after_json) " +
        "SELECT ?,?,'archive','media',?,?,? WHERE EXISTS (SELECT 1 FROM media_admin_metadata WHERE media_id=? AND lifecycle_state='archived' AND archived_at=?)",
        crypto.randomUUID(), current.id, id, JSON.stringify(before), JSON.stringify(archivedSnapshot), id, archivedAt,
      ),
    ]);
    const row = archived?.[0]?.results?.[0] ?? null;
    if (!row) return fail(409, "MEDIA_IN_USE", "This file is still referenced by content and cannot be archived.");
    await notifyMutation?.({ action: "archive", resourceType: "media", id, slug: id, locales: [] });
    return out({ success: true, media: row });
  }

  if (idMatch && method === "GET") {
    if (!(await can("content.read"))) return fail(403, "FORBIDDEN", "Missing content.read permission");
    const id = decodeURIComponent(idMatch[1]);
    const row = await q("SELECT blob_data,mime_type,original_name FROM media WHERE id=? LIMIT 1", id).first();
    if (!row || !row.blob_data) return fail(404, "MEDIA_NOT_FOUND", "Media not found");
    const responseHeaders = new Headers(headers || {});
    responseHeaders.set("Content-Type", row.mime_type);
    responseHeaders.set("Content-Disposition", "attachment; filename*=UTF-8''" + encodeURIComponent(row.original_name));
    responseHeaders.set("Content-Length", String(row.blob_data.byteLength));
    responseHeaders.set("Cache-Control", "private, no-store");
    responseHeaders.set("X-Content-Type-Options", "nosniff");
    return new Response(row.blob_data, { headers: responseHeaders });
  }

  return null;
}
