import { describe, expect, it } from "vitest";
import { File } from "node:buffer";
// @ts-expect-error JavaScript service is validated by backend syntax and lint checks.
import { handleAdminMedia } from "../admin-media.mjs";

const owner = { id: "owner-1" };
const mediaRow = {
  id: "media-1",
  storage_provider: "postgres",
  storage_key: "postgres:media-1",
  public_url: "https://site.example/api/public/media/media-1",
  original_name: "portrait.png",
  mime_type: "image/png",
  size_bytes: 32,
  alt_ar: "صورة",
  alt_en: "Portrait",
  created_at: "2026-12-19T00:00:00.000Z",
};

function harness({ permissions = ["content.read", "media.manage"], referenceCount = 0, latestRevision = null, batchFailureAt = -1 }: { permissions?: string[]; referenceCount?: number; latestRevision?: { asset_group_id: string; revision_number: number; media_id: string } | null; batchFailureAt?: number } = {}) {
  const calls: Array<{ sql: string; params: unknown[] }> = [];
  let committedBatches = 0;
  const q = (sql: string, ...params: unknown[]) => {
    calls.push({ sql, params });
    return {
      sql,
      params,
      async first() {
        if (sql.includes("SELECT asset_group_id,revision_number,media_id FROM media_asset_revisions")) return latestRevision;
        if (sql.includes("SELECT asset_group_id FROM media_asset_revisions WHERE media_id=?")) return { asset_group_id: "media-group-1" };
        if (sql.includes("INSERT INTO media(")) return mediaRow;
        if (sql.includes("SELECT m.id,m.original_name,meta.lifecycle_state")) return { id: "media-1", original_name: "portrait.png", lifecycle_state: "active", visibility: "public" };
        if (sql.includes("SELECT (SELECT COUNT(*) FROM projects")) return { count: referenceCount };
        if (sql.includes("INSERT INTO media_admin_metadata(media_id,lifecycle_state")) return { media_id: "media-1", visibility: "private", lifecycle_state: "archived" };
        if (sql.includes("SELECT blob_data,mime_type,original_name")) return { blob_data: new Uint8Array([1, 2, 3]), mime_type: "application/pdf", original_name: "report.pdf" };
        return null;
      },
      async all() { return { results: [mediaRow] }; },
      async run() { return { success: true, meta: { changes: 1 } }; },
    };
  };
  Object.assign(q, { batch: async (statements: Array<{ sql: string; params: unknown[] }>) => {
    const batchNumber = committedBatches + 1;
    if (batchFailureAt === batchNumber) throw new Error("simulated transactional batch failure");
    const results = statements.map((statement) => {
      if (statement.sql.includes("INSERT INTO media(")) return { success: true, results: [mediaRow] };
      if (statement.sql.includes("INSERT INTO media_admin_metadata") && statement.sql.includes("RETURNING")) {
        return { success: true, results: [{ media_id: "media-1", visibility: "private", lifecycle_state: statement.sql.includes("'archived'") ? "archived" : "active" }] };
      }
      if (statement.sql.startsWith("SELECT m.id,m.alt_ar,m.alt_en")) return { success: true, results: [{ ...mediaRow, visibility: "private" }] };
      return { success: true, results: [] };
    });
    committedBatches += 1;
    return results;
  } });
  const can = async (permission: string) => permissions.includes(permission);
  const out = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Access-Control-Allow-Origin": "https://site.example" } });
  const fail = (status: number, code: string, message: string) => out({ error: { code, message } }, status);
  const headers = new Headers({ "Access-Control-Allow-Origin": "https://site.example" });
  const env = { PUBLIC_SITE_URL: "https://site.example" };
  const call = (path: string, method: string, request = new Request("https://api.example.test" + path, { method })) =>
    handleAdminMedia({ path, method, request, current: owner, can, q, out, fail, headers, env });
  return { call, calls, get committedBatches() { return committedBatches; } };
}

describe("admin media governance service", () => {
  it("treats legacy media without governance metadata as private in the admin listing", async () => {
    const api = harness();
    const response = await api.call("/api/admin/media", "GET");
    expect(response?.status).toBe(200);
    const listing = api.calls.find((call) => call.sql.includes("FROM media m LEFT JOIN media_admin_metadata meta"));
    expect(listing?.sql).toContain("COALESCE(meta.visibility,'private') AS visibility");
  });

  it("denies upload without media.manage", async () => {
    const api = harness({ permissions: ["content.read"] });
    const form = new FormData();
    form.append("file", new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])], "file.png", { type: "image/png" }));
    const response = await api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form }));
    expect(response?.status).toBe(403);
    expect(api.calls).toHaveLength(0);
  });

  it("rejects MIME spoofing before inserting a media row", async () => {
    const api = harness();
    const form = new FormData();
    form.append("file", new File(["not a PNG"], "spoof.png", { type: "image/png" }));
    const response = await api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form }));
    expect(response?.status).toBe(400);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO media("))).toBe(false);
  });

  it("rejects active SVG content and external resource references", async () => {
    const api = harness();
    const form = new FormData();
    form.append("alt_ar", "رسم");
    form.append("alt_en", "Graphic");
    form.append("file", new File(['<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'], "unsafe.svg", { type: "image/svg+xml" }));
    const response = await api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form }));
    expect(response?.status).toBe(400);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO media("))).toBe(false);
  });

  it("stores signed uploads with checksum, rights metadata and a first revision", async () => {
    const api = harness();
    const form = new FormData();
    form.append("file", new File([new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
    ])], "portrait.png", { type: "image/png" }));
    form.append("alt_ar", "صورة شخصية");
    form.append("alt_en", "Profile portrait");
    form.append("creator", "Owner");
    form.append("rights_holder", "M.GH.AL");
    form.append("license", "owner-created");
    form.append("visibility", "public");
    const response = await api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form }));
    expect(response?.status).toBe(201);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO media_admin_metadata"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO media_asset_revisions"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO audit_logs"))).toBe(true);
    const insert = api.calls.find((call) => call.sql.includes("INSERT INTO media("));
    expect(String(insert?.params[2])).toMatch(/^https:\/\/site\.example\/api\/public\/media\/[0-9a-f-]{36}$/i);
  });

  it("rolls back a media upload when a later statement in the atomic batch fails", async () => {
    const api = harness({ batchFailureAt: 1 });
    const form = new FormData();
    form.append("file", new File([new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
    ])], "atomic.png", { type: "image/png" }));
    form.append("alt_ar", "صورة اختبار");
    form.append("alt_en", "Atomic test image");
    await expect(api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form })))
      .rejects.toThrow("simulated transactional batch failure");
    expect(api.calls.filter((call) => /INSERT INTO (media|media_admin_metadata|media_asset_revisions|audit_logs)/.test(call.sql))).toHaveLength(4);
    expect(api.committedBatches).toBe(0);
  });

  it("defaults newly uploaded media to private unless visibility is explicitly selected", async () => {
    const api = harness();
    const form = new FormData();
    form.append("file", new File([new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
    ])], "private.png", { type: "image/png" }));
    form.append("alt_ar", "صورة خاصة");
    form.append("alt_en", "Private image");
    const response = await api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form }));
    expect(response?.status).toBe(201);
    const metadata = api.calls.find((call) => call.sql.includes("INSERT INTO media_admin_metadata"));
    expect(metadata?.params[8]).toBe("private");
    expect(api.calls.find((call) => call.sql.includes("INSERT INTO audit_logs"))?.params[5]).toContain('"visibility":"private"');
  });

  it("adds a new immutable revision to the existing asset group", async () => {
    const api = harness({ latestRevision: { asset_group_id: "media-group-1", revision_number: 2, media_id: "media-old" } });
    const form = new FormData();
    form.append("asset_group_id", "media-group-1");
    form.append("alt_ar", "صورة محدثة");
    form.append("alt_en", "Updated image");
    form.append("file", new File([new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
    ])], "portrait-v2.png", { type: "image/png" }));
    const response = await api.call("/api/admin/media", "POST", new Request("https://api.example.test/api/admin/media", { method: "POST", body: form }));
    expect(response?.status).toBe(201);
    const revision = api.calls.find((call) => call.sql.includes("INSERT INTO media_asset_revisions"));
    expect(revision?.params).toContain("media-group-1");
    expect(revision?.params).toContain(3);
    expect(revision?.params).toContain("media-old");
  });

  it("prevents archiving a media item that is still referenced", async () => {
    const api = harness({ referenceCount: 2 });
    const response = await api.call("/api/admin/media/media-1", "DELETE");
    expect(response?.status).toBe(409);
    expect(api.calls.some((call) => call.sql.includes("INSERT INTO media_admin_metadata(media_id,lifecycle_state"))).toBe(false);
  });

  it("archives unreferenced media without deleting the binary", async () => {
    const api = harness({ referenceCount: 0 });
    const response = await api.call("/api/admin/media/media-1", "DELETE");
    expect(response?.status).toBe(200);
    expect(api.calls.some((call) => call.sql.includes("lifecycle_state='archived'") && call.sql.includes("visibility='private'"))).toBe(true);
    expect(api.calls.some((call) => call.sql.includes("DELETE FROM media"))).toBe(false);
  });

  it("keeps CORS headers on protected media downloads", async () => {
    const api = harness();
    const response = await api.call("/api/admin/media/media-1", "GET");
    expect(response?.status).toBe(200);
    expect(response?.headers.get("Access-Control-Allow-Origin")).toBe("https://site.example");
    expect(response?.headers.get("X-Content-Type-Options")).toBe("nosniff");
  });
});
