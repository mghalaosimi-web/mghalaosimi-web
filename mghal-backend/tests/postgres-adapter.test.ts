import { describe, expect, it } from "vitest";
// @ts-expect-error JavaScript adapter is exercised through its runtime contract.
import { PgPreparedDatabase } from "../node/postgres-adapter.mjs";

function database({ failOn = "" }: { failOn?: string } = {}) {
  const statements: string[] = [];
  let released = false;
  const client = {
    async query(sql: string) {
      statements.push(sql);
      if (failOn && sql.includes(failOn)) throw new Error("simulated PostgreSQL statement failure");
      return { rows: [{ id: "row-1" }], rowCount: 1 };
    },
    release() { released = true; },
  };
  const pool = {
    async connect() { return client; },
    async query(sql: string) {
      statements.push(sql);
      return { rows: [], rowCount: 0 };
    },
  };
  return { db: new PgPreparedDatabase(pool as never), statements, get released() { return released; } };
}

describe("PostgreSQL prepared database transactions", () => {
  it("commits a complete prepared batch and returns each statement result", async () => {
    const api = database();
    const results = await api.db.batch([
      api.db.prepare("INSERT INTO media(id) VALUES(?) RETURNING id").bind("media-1"),
      api.db.prepare("INSERT INTO audit_logs(id) VALUES(?)").bind("audit-1"),
    ]);
    expect(api.statements[0]).toBe("BEGIN");
    expect(api.statements[1]).toBe("INSERT INTO media(id) VALUES($1) RETURNING id");
    expect(api.statements[2]).toBe("INSERT INTO audit_logs(id) VALUES($1)");
    expect(api.statements[3]).toBe("COMMIT");
    expect(results[0].results).toEqual([{ id: "row-1" }]);
    expect(api.released).toBe(true);
  });

  it("rolls back every statement when a later statement fails", async () => {
    const api = database({ failOn: "INSERT INTO audit_logs" });
    await expect(api.db.batch([
      api.db.prepare("INSERT INTO media(id) VALUES(?)").bind("media-1"),
      api.db.prepare("INSERT INTO audit_logs(id) VALUES(?)").bind("audit-1"),
    ])).rejects.toThrow("simulated PostgreSQL statement failure");
    expect(api.statements).toEqual([
      "BEGIN",
      "INSERT INTO media(id) VALUES($1)",
      "INSERT INTO audit_logs(id) VALUES($1)",
      "ROLLBACK",
    ]);
    expect(api.statements).not.toContain("COMMIT");
    expect(api.released).toBe(true);
  });
});
