import { describe, expect, it } from "vitest";
// @ts-expect-error JavaScript service is validated by the backend TypeScript/lint/build checks.
import { handleAdminRecords } from "../admin-records.mjs";

const owner = { id: "owner-1" };
const sampleRecord = {
  id: "record-1",
  domain: "academic",
  record_type: "subject",
  slug: "systems-analysis",
  title_ar: "تحليل وتصميم النظم",
  title_en: "Systems Analysis and Design",
  summary_ar: null,
  summary_en: null,
  body_ar: null,
  body_en: null,
  payload: {},
  visibility: "public",
  status: "published",
  version: 1,
  created_by: "owner-1",
  updated_by: "owner-1",
};

function harness({ permissions = ["records.read", "records.write", "records.publish", "records.archive", "surveys.responses.read", "localization.manage"], rows = [], batchFailure = false }: { permissions?: string[]; rows?: Array<Record<string, unknown>>; batchFailure?: boolean } = {}) {
  const calls: Array<{ sql: string; params: unknown[] }> = [];
  let committedBatches = 0;
  const q = (sql: string, ...params: unknown[]) => {
    calls.push({ sql, params });
    return {
      sql,
      params,
      async first() {
        if (sql.includes("INSERT INTO admin_localization_entries")) return { id: "translation-1", namespace: "admin", entry_key: "save", locale: "ar", value: "حفظ", status: "complete" };
        if (sql.includes("SELECT * FROM admin_localization_entries WHERE namespace=?")) return null;
        if (sql.includes("SELECT * FROM admin_localization_entries WHERE id=?")) return { id: "translation-1", namespace: "admin", entry_key: "save", locale: "ar", value: "حفظ", status: "needs_review" };
        if (sql.includes("UPDATE admin_localization_entries")) return { id: "translation-1", namespace: "admin", entry_key: "save", locale: "ar", value: "حفظ", status: "missing" };
        if (sql.includes("INSERT INTO admin_records")) return sampleRecord;
        if (sql.includes("FROM admin_records WHERE domain=? AND slug=?")) return sampleRecord;
        if (sql.includes("FROM admin_records WHERE id=? LIMIT 1")) return sampleRecord;
        if (sql.includes("WITH previous AS")) return { ...sampleRecord, version: 2, status: "archived", visibility: "private" };
        if (sql.includes("SELECT id FROM admin_records WHERE id=? AND domain='surveys'")) return { id: "survey-1" };
        if (sql.includes("SELECT id FROM admin_records WHERE id=?")) return { id: params[0] };
        return null;
      },
      async all() { return { results: rows }; },
      async run() { return { success: true, meta: { changes: 1 } }; },
    };
  };
  Object.assign(q, { batch: async (statements: Array<{ sql: string; params: unknown[] }>) => {
    if (batchFailure) throw new Error("simulated transactional batch failure");
    const results = statements.map((statement) => {
      if (statement.sql.includes("INSERT INTO admin_localization_entries") || statement.sql.includes("UPDATE admin_localization_entries")) {
        return { success: true, results: [{ id: "translation-1", namespace: "admin", entry_key: "save", locale: "ar", value: "حفظ", status: "complete" }] };
      }
      if (statement.sql.includes("INSERT INTO admin_records")) return { success: true, results: [sampleRecord] };
      if (statement.sql.includes("INSERT INTO admin_record_relations")) return { success: true, results: [{ id: "relation-1", source_record_id: "record-1", target_record_id: "record-2", relation_type: "related" }] };
      return { success: true, results: [] };
    });
    committedBatches += 1;
    return results;
  } });
  const can = async (permission: string) => permissions.includes(permission);
  const out = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status });
  const fail = (status: number, code: string, message: string) => out({ error: { code, message } }, status);
  const call = (path: string, method: string, body?: unknown, query = "") => {
    const request = new Request("https://api.example.test" + path + query, {
      method,
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return handleAdminRecords({
      path,
      method,
      url: new URL(request.url),
      request,
      current: owner,
      can,
      q,
      out,
      fail,
    });
  };
  return { call, calls, get committedBatches() { return committedBatches; } };
}

describe("admin structured record service", () => {
  it("publishes only public, published records through a safe public projection", async () => {
    const api = harness({ rows: [sampleRecord] });
    const response = await api.call("/api/public/records", "GET", undefined, "?domain=academic&q=systems&limit=10");
    expect(response?.status).toBe(200);
    const query = api.calls[0].sql;
    expect(query).toContain("visibility='public'");
    expect(query).toContain("status='published'");
    expect(query).toContain("published_at IS NOT NULL");
    expect(query).toContain("CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)");
    expect(Number.isFinite(Date.parse(String(api.calls[0].params[0])))).toBe(true);
    expect(query).not.toContain("payload");
    expect(query).not.toContain("created_by");
    expect(api.calls[0].params).toContain("academic");
  });

  it("never exposes internal localization or operations domains publicly", async () => {
    const api = harness();
    const response = await api.call("/api/public/records", "GET", undefined, "?domain=localization");
    expect(response?.status).toBe(400);
    expect(api.calls).toHaveLength(0);
  });

  it("resolves public records by domain and slug without exposing internal fields", async () => {
    const api = harness();
    const response = await api.call("/api/public/records/academic/systems-analysis", "GET");
    expect(response?.status).toBe(200);
    expect(api.calls[0].sql).toContain("domain=? AND slug=?");
    expect(api.calls[0].sql).toContain("visibility='public'");
    expect(api.calls[0].sql).toContain("CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)");
    expect(api.calls[0].sql).not.toContain("payload");
  });

  it("creates bilingual localization entries with a review state and audit record", async () => {
    const api = harness();
    const response = await api.call("/api/admin/localizations", "POST", {
      namespace: "admin",
      entryKey: "save",
      locale: "ar",
      value: "حفظ",
      status: "complete",
      source: "Approved interface glossary",
    });
    expect(response?.status).toBe(201);
    expect(api.calls.some((call) => call.sql.includes("ON CONFLICT(namespace,entry_key,locale) DO UPDATE"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO audit_logs"))).toBe(true);
  });

  it("rejects invalid localization keys and locales", async () => {
    const api = harness();
    const response = await api.call("/api/admin/localizations", "POST", {
      namespace: "bad namespace",
      entryKey: "save",
      locale: "fr",
      value: "Save",
    });
    expect(response?.status).toBe(400);
  });

  it("exposes localization completeness without leaking private fields", async () => {
    const api = harness({ rows: [{ namespace: "admin", entry_key: "save", ar_status: "complete", en_status: "complete" }] });
    const response = await api.call("/api/admin/localizations/completeness", "GET");
    expect(response?.status).toBe(200);
    const payload = await response?.json() as { completionPercent: number };
    expect(payload.completionPercent).toBe(100);
    expect(api.calls[0].sql).toContain("FILTER (WHERE locale='ar')");
  });

  it("restricts localization writes to users with localization.manage", async () => {
    const api = harness({ permissions: ["records.read"] });
    const response = await api.call("/api/admin/localizations", "POST", {
      namespace: "admin",
      entryKey: "save",
      locale: "en",
      value: "Save",
    });
    expect(response?.status).toBe(403);
  });

  it("denies reads when the account lacks records.read", async () => {
    const api = harness({ permissions: [] });
    const response = await api.call("/api/admin/records", "GET");
    expect(response?.status).toBe(403);
    expect(api.calls).toHaveLength(0);
  });

  it("filters records by domain and type using bound parameters", async () => {
    const api = harness({ rows: [sampleRecord] });
    const response = await api.call("/api/admin/records", "GET", undefined, "?domain=academic&type=subject&status=published");
    expect(response?.status).toBe(200);
    const payload = await response?.json() as { total: number; data: unknown[] };
    expect(payload.total).toBe(1);
    expect(api.calls[0].sql).toContain("domain=?");
    expect(api.calls[0].sql).toContain("record_type=?");
    expect(api.calls[0].params.slice(0, 3)).toEqual(["academic", "subject", "published"]);
  });

  it("publishes owner-authored records immediately by default and writes a revision", async () => {
    const api = harness();
    const response = await api.call("/api/admin/records", "POST", {
      domain: "academic",
      recordType: "subject",
      slug: "systems-analysis",
      titleAr: "تحليل وتصميم النظم",
      titleEn: "Systems Analysis and Design",
    });
    expect(response?.status).toBe(201);
    const insert = api.calls.find((call) => call.sql.includes("INSERT INTO admin_records"));
    expect(insert?.params).toContain("published");
    expect(insert?.params).toContain("public");
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO admin_record_revisions"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO audit_logs"))).toBe(true);
  });

  it("does not commit a record when its revision or audit batch fails", async () => {
    const api = harness({ batchFailure: true });
    await expect(api.call("/api/admin/records", "POST", {
      domain: "academic",
      recordType: "subject",
      titleAr: "عنوان",
      titleEn: "Title",
    })).rejects.toThrow("simulated transactional batch failure");
    expect(api.calls.filter((call) => /INSERT INTO (admin_records|admin_record_revisions|audit_logs)/.test(call.sql))).toHaveLength(3);
    expect(api.committedBatches).toBe(0);
  });

  it("rejects unknown fields and malformed domains before writing", async () => {
    const api = harness();
    const response = await api.call("/api/admin/records", "POST", {
      domain: "unknown",
      recordType: "subject",
      titleAr: "عنوان",
      titleEn: "Title",
      isAdmin: true,
    });
    expect(response?.status).toBe(400);
    expect(api.calls).toHaveLength(0);
  });

  it("uses optimistic version checks for updates", async () => {
    const api = harness();
    const response = await api.call("/api/admin/records/record-1", "PATCH", {
      expectedVersion: 1,
      titleEn: "Updated title",
    });
    expect(response?.status).toBe(200);
    expect(api.calls.some((call) => call.sql.includes("WITH previous AS") && call.sql.includes("version=version+1"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO admin_record_revisions"))).toBe(true);
  });

  it("archives records reversibly instead of hard-deleting them", async () => {
    const api = harness();
    const response = await api.call("/api/admin/records/record-1", "DELETE");
    expect(response?.status).toBe(200);
    expect(api.calls.some((call) => call.sql.includes("status='archived'") && call.sql.includes("visibility='private'"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("DELETE FROM admin_records"))).toBe(false);
  });

  it("restores archived records as private drafts requiring an explicit republish", async () => {
    const api = harness();
    const response = await api.call("/api/admin/records/record-1/restore", "POST");
    expect(response?.status).toBe(200);
    expect(api.calls.some((call) => call.sql.includes("status='draft',visibility='private'") && call.sql.includes("published_at=NULL"))).toBe(true);
  });

  it("does not expose private survey responses to ordinary content readers", async () => {
    const api = harness({ permissions: ["records.read"] });
    const response = await api.call("/api/admin/surveys/survey-1/responses", "GET");
    expect(response?.status).toBe(403);
    expect(api.calls).toHaveLength(0);
  });

  it("returns survey answers without exposing respondent hashes to authorized readers", async () => {
    const api = harness({ rows: [{ id: "response-1", answers_json: { q1: "yes" } }] });
    const response = await api.call("/api/admin/surveys/survey-1/responses", "GET");
    expect(response?.status).toBe(200);
    expect(api.calls[0].sql).not.toContain("respondent_hash");
  });

  it("requires records.publish before publishing or scheduling structured records", async () => {
    const api = harness({ permissions: ["records.read", "records.write"] });
    const denied = await api.call("/api/admin/records", "POST", {
      domain: "academic",
      recordType: "subject",
      titleAr: "عنوان",
      titleEn: "Title",
      status: "published",
    });
    expect(denied?.status).toBe(403);

    const draftAllowed = await api.call("/api/admin/records", "POST", {
      domain: "academic",
      recordType: "subject",
      titleAr: "مسودة",
      titleEn: "Draft",
    });
    expect(draftAllowed?.status).toBe(201);
  });

  it("returns a single structured record by id for authorized readers", async () => {
    const api = harness();
    const response = await api.call("/api/admin/records/record-1", "GET");
    expect(response?.status).toBe(200);
    expect(api.calls[0].sql).toContain("FROM admin_records WHERE id=? LIMIT 1");
  });
});
