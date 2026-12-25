const EXPORTS = Object.freeze({
  projects: {
    table: "projects",
    publicColumns: ["id","name","slug","status","category","is_published","created_at","updated_at"],
    ownerColumns: ["id","name","slug","status","category","description","is_published","created_at","updated_at"],
    where: "is_published=1",
  },
  certificates: {
    table: "certificates",
    publicColumns: ["id","title","issuer","slug","issued_at","expires_at","is_published"],
    ownerColumns: ["id","title","issuer","slug","issued_at","expires_at","description","is_published"],
    where: "is_published=1",
  },
  articles: {
    table: "articles",
    publicColumns: ["id","title","locale","slug","status","published_at"],
    ownerColumns: ["id","title","locale","slug","status","body","published_at"],
    where: "status='Published' AND published_at IS NOT NULL",
  },
  organizations: {
    table: "organizations",
    publicColumns: ["id","slug","name_en","name_ar","tagline_en","tagline_ar","website_url","github_url","is_published"],
    ownerColumns: ["id","slug","name_en","name_ar","tagline_en","tagline_ar","description_en","description_ar","mission_en","mission_ar","website_url","github_url","logo_url","focus_en","focus_ar","is_published"],
    where: "is_published=1",
  },
  institutions: {
    table: "institutions",
    publicColumns: ["id","slug","kind","name_en","name_ar","location_en","location_ar","website_url","ror_identifier","is_published"],
    ownerColumns: ["id","slug","kind","name_en","name_ar","description_en","description_ar","location_en","location_ar","website_url","github_url","ror_identifier","logo_url","is_published"],
    where: "is_published=1",
  },
  learning_progress: {
    table: "learning_progress",
    publicColumns: ["id","name_ar","name_en","progress_percent","duration","difficulty","course_url","is_published"],
    ownerColumns: ["id","name_ar","name_en","progress_percent","duration","difficulty","course_url","is_published"],
    where: "is_published=1",
  },
  credly_skill_wallet: {
    table: "credly_skill_wallet",
    publicColumns: ["id","name_en","name_ar","source_url","source_kind","is_published"],
    ownerColumns: ["id","name_en","name_ar","source_url","source_kind","is_published"],
    where: "is_published=1",
  },
});

const RECORD_DOMAINS = new Set([
  "academic","contributions","project_operations","events","teams","surveys",
  "research","calendar","goals","localization","operations",
]);

function csvCell(value) {
  let text = value === null || value === undefined ? "" :
    typeof value === "object" ? JSON.stringify(value) : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

function makeCsv(rows, columns) {
  const header = columns.map(csvCell).join(",");
  const body = rows.map((row) => columns.map((column) => csvCell(row[column])).join(","));
  return "\uFEFF" + [header, ...body].join("\r\n");
}

export async function handleAdminReports({ path, method, url, current, can, q, headers, fail }) {
  if (path !== "/api/admin/reports/export" || method !== "GET") return null;
  if (!(await can("reports.export"))) return fail(403, "FORBIDDEN", "Missing reports.export permission");

  const resource = url.searchParams.get("resource") || "admin_records";
  const format = url.searchParams.get("format") || "csv";
  if (!["csv","json"].includes(format)) return fail(400, "VALIDATION_ERROR", "Export format must be csv or json");
  const config = EXPORTS[resource];
  const privileged = await can("records.write");
  const rawLimit = Number(url.searchParams.get("limit") || 1000);
  const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(1000, Math.trunc(rawLimit))) : 1000;
  const filters = {};
  const now = new Date().toISOString();
  let columns, rows;

  if (resource === "admin_records") {
    const domain = url.searchParams.get("domain") || "";
    if (domain && !RECORD_DOMAINS.has(domain)) return fail(400, "VALIDATION_ERROR", "Invalid record domain");
    const includePrivate = url.searchParams.get("includePrivate") === "true";
    if (includePrivate && !privileged) return fail(403, "FORBIDDEN", "Only content managers can export private records");
    const publicOnly = !privileged || !includePrivate;
    columns = publicOnly
      ? ["id","domain","record_type","slug","title_ar","title_en","summary_ar","summary_en","body_ar","body_en","visibility","status","published_at","starts_at","ends_at","due_at","updated_at"]
      : ["id","domain","record_type","slug","title_ar","title_en","summary_ar","summary_en","body_ar","body_en","payload","visibility","status","scheduled_at","published_at","starts_at","ends_at","due_at","sort_order","version","created_by","updated_by","created_at","updated_at"];
    const where = [];
    const params = [];
    if (domain) { where.push("domain=?"); params.push(domain); filters.domain = domain; }
    if (publicOnly) {
      where.push("visibility='public' AND ((status='published' AND published_at IS NOT NULL AND CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)) OR (status='scheduled' AND scheduled_at IS NOT NULL AND CAST(scheduled_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)))");
      params.push(now, now);
    }
    filters.publicOnly = publicOnly;
    params.push(limit);
    rows = await q(
      "SELECT " + columns.join(",") + " FROM admin_records" +
      (where.length ? " WHERE " + where.join(" AND ") : "") +
      " ORDER BY updated_at DESC LIMIT ?",
      ...params,
    ).all();
  } else if (resource === "admin_localization_entries") {
    columns = privileged
      ? ["id","namespace","entry_key","locale","value","source","status","updated_by","updated_at"]
      : ["id","namespace","entry_key","locale","value","status","updated_at"];
    const where = privileged ? "" : " WHERE status='complete'";
    filters.publicOnly = !privileged;
    rows = await q(
      "SELECT " + columns.join(",") + " FROM admin_localization_entries" + where +
      " ORDER BY namespace,entry_key,locale LIMIT ?",
      limit,
    ).all();
  } else if (config) {
    columns = privileged ? config.ownerColumns : config.publicColumns;
    const where = privileged ? "" : " WHERE " + config.where;
    filters.publicOnly = !privileged;
    rows = await q(
      "SELECT " + columns.join(",") + " FROM " + config.table + where + " ORDER BY id LIMIT ?",
      limit,
    ).all();
  } else {
    return fail(400, "UNSUPPORTED_EXPORT", "This resource is not available for export");
  }

  const data = rows.results || [];
  const jobId = crypto.randomUUID();
  await q.batch([
    q(
      "INSERT INTO admin_export_jobs(id,requested_by,report_key,filters_json,output_format,status,result_metadata,finished_at) " +
      "VALUES(?,?,?,?,?,'completed',?::jsonb,?)",
      jobId, current.id, resource, JSON.stringify(filters), format,
      JSON.stringify({ row_count: data.length, generated_at: now, public_only: filters.publicOnly }), now,
    ),
    q(
      "INSERT INTO audit_logs(id,actor_user_id,action,resource_type,resource_id,after_json) VALUES(?,?,?,?,?,?)",
      crypto.randomUUID(), current.id, "export", "admin_export_jobs", jobId,
      JSON.stringify({ report_key: resource, format, row_count: data.length, public_only: filters.publicOnly }),
    ),
  ]);

  const responseHeaders = new Headers(headers || {});
  responseHeaders.set("Cache-Control", "private, no-store");
  responseHeaders.set("X-Content-Type-Options", "nosniff");
  if (format === "json") {
    responseHeaders.set("Content-Type", "application/json; charset=utf-8");
    responseHeaders.set("Content-Disposition", 'attachment; filename="mghal-' + resource + '-' + now.slice(0,10) + '.json"');
    return new Response(JSON.stringify({ generated_at: now, resource, total: data.length, data }, null, 2), { headers: responseHeaders });
  }
  responseHeaders.set("Content-Type", "text/csv; charset=utf-8");
  responseHeaders.set("Content-Disposition", 'attachment; filename="mghal-' + resource + '-' + now.slice(0,10) + '.csv"');
  return new Response(makeCsv(data, columns), { headers: responseHeaders });
}
