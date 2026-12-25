import { describe, expect, it } from "vitest";
// @ts-expect-error JavaScript service is validated by backend syntax checks.
import { handleAdminReports } from "../admin-reports.mjs";

function harness({ permissions = ["reports.export", "records.read"], rows = [], batchFailure = false }: { permissions?: string[]; rows?: Array<Record<string, unknown>>; batchFailure?: boolean } = {}) {
  const calls: Array<{ sql: string; params: unknown[] }> = [];
  let committedBatches = 0;
  const q = (sql: string, ...params: unknown[]) => {
    calls.push({ sql, params });
    return {
      sql,
      params,
      async all() { return { results: rows }; },
      async run() { return { success: true, meta: { changes: 1 } }; },
      async first() { return null; },
    };
  };
  Object.assign(q, { batch: async (statements: Array<{ sql: string; params: unknown[] }>) => {
    if (batchFailure) throw new Error("simulated transactional batch failure");
    committedBatches += 1;
    return statements.map(() => ({ success: true, results: [] }));
  } });
  const can = async (permission: string) => permissions.includes(permission);
  const headers = new Headers({ "Access-Control-Allow-Origin": "https://admin.example.test" });
  const fail = (status: number, code: string, message: string) =>
    Response.json({ error: { code, message } }, { status, headers });
  const call = (query: string) => handleAdminReports({
    path: "/api/admin/reports/export",
    method: "GET",
    url: new URL("https://api.example.test/api/admin/reports/export" + query),
    current: { id: "owner-1" },
    can,
    q,
    headers,
    fail,
  });
  return { call, calls, get committedBatches() { return committedBatches; } };
}

describe("privacy-aware admin exports", () => {
  it("exports public records as CSV with formula injection protection", async () => {
    const api = harness({ rows: [{ id: "r1", title_ar: "=HYPERLINK(1)", visibility: "public", status: "published" }] });
    const response = await api.call("?resource=admin_records&domain=academic&format=csv");
    expect(response?.status).toBe(200);
    expect(response?.headers.get("Content-Type")).toContain("text/csv");
    expect(response?.headers.get("Access-Control-Allow-Origin")).toBe("https://admin.example.test");
    const csv = await response?.text();
    expect(csv).toContain("'=HYPERLINK(1)");
    expect(api.calls.some((call) => call.sql.includes("visibility='public'") && call.sql.includes("status='published'"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO admin_export_jobs"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO audit_logs"))).toBe(true);
  });

  it("does not persist an export job without its audit event", async () => {
    const api = harness({ batchFailure: true });
    await expect(api.call("?resource=admin_records&format=json"))
      .rejects.toThrow("simulated transactional batch failure");
    expect(api.calls.filter((call) => call.sql.includes("INSERT INTO admin_export_jobs") || call.sql.includes("INSERT INTO audit_logs"))).toHaveLength(2);
    expect(api.committedBatches).toBe(0);
  });

  it("blocks private exports for analysts even if they request includePrivate", async () => {
    const api = harness({ permissions: ["reports.export", "records.read"] });
    const response = await api.call("?resource=admin_records&includePrivate=true");
    expect(response?.status).toBe(403);
    expect(api.calls).toHaveLength(0);
  });

  it("allows privileged content managers to request JSON exports including private records", async () => {
    const api = harness({ permissions: ["reports.export", "records.write"], rows: [{ id: "r1", visibility: "private" }] });
    const response = await api.call("?resource=admin_records&includePrivate=true&format=json");
    expect(response?.status).toBe(200);
    expect(response?.headers.get("Content-Type")).toContain("application/json");
    const json = await response?.json() as { total: number; data: unknown[] };
    expect(json.total).toBe(1);
    expect(api.calls.some((call) => !call.sql.includes("visibility='public'"))).toBe(true);
  });

  it("excludes unpublished and future-scheduled records from public exports", async () => {
    const api = harness();
    const response = await api.call("?resource=admin_records&format=json");
    expect(response?.status).toBe(200);
    const select = api.calls.find((call) => call.sql.includes("FROM admin_records"));
    expect(select?.sql).toContain("visibility='public'");
    expect(select?.sql).toContain("status='published' AND published_at IS NOT NULL AND CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)");
    expect(select?.sql).toContain("status='scheduled' AND scheduled_at IS NOT NULL AND CAST(scheduled_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)");
    expect(typeof select?.params[0]).toBe("string");
    expect(Number.isFinite(Date.parse(String(select?.params[0])))).toBe(true);
  });

  it("uses the actual PostgreSQL certificate date columns in exports", async () => {
    const api = harness();
    const response = await api.call("?resource=certificates&format=csv");
    expect(response?.status).toBe(200);
    const select = api.calls.find((call) => call.sql.includes("FROM certificates"));
    expect(select?.sql).toContain("issued_at");
    expect(select?.sql).toContain("expires_at");
    expect(select?.sql).not.toContain("issue_date");
    expect(select?.sql).not.toContain("expiry_date");
    const csv = await response?.text();
    expect(csv?.split("\r\n")[0]).toContain('"issued_at"');
    expect(csv?.split("\r\n")[0]).toContain('"expires_at"');
  });

  it("rejects unsupported resources and formats", async () => {
    const api = harness();
    const badResource = await api.call("?resource=admin_users&format=csv");
    expect(badResource?.status).toBe(400);
    const badFormat = await api.call("?resource=projects&format=xlsx");
    expect(badFormat?.status).toBe(400);
  });
});
