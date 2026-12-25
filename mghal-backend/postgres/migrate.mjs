import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Pool } from "pg";
import { normalizePostgresConnectionString } from "../node/postgres-adapter.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ADVISORY_LOCK_KEY_1 = 1835493484; // 'mghal'
const ADVISORY_LOCK_KEY_2 = 1835624295; // 'migr'

function stripDuplicateTransactionMarkers(sql) {
  return sql
    .replace(/^\s*BEGIN\s*;\s*$/gim, "")
    .replace(/^\s*COMMIT\s*;\s*$/gim, "");
}

export async function listPostgresMigrationFiles(dir = __dirname) {
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && /^\d{4}_.+\.sql$/.test(entry.name))
    .map((entry) => ({
      filename: entry.name,
      id: entry.name.replace(/\.sql$/, ""),
      fullPath: path.join(dir, entry.name),
    }))
    .sort((a, b) => a.filename.localeCompare(b.filename));
}

export async function inspectMigrationState(pool, dir = __dirname) {
  const files = await listPostgresMigrationFiles(dir);
  const fileInfo = await Promise.all(
    files.map(async (file) => {
      const bytes = await readFile(file.fullPath);
      return {
        ...file,
        sha256: createHash("sha256").update(bytes).digest("hex"),
        gitBlobSha: createHash("sha1").update(Buffer.from("blob " + bytes.length + "\0")).update(bytes).digest("hex"),
      };
    }),
  );

  const ledgerCheck = await pool.query("SELECT to_regclass('public._mghal_migrations') AS reg, to_regclass('public.admin_users') AS users_reg");
  const hasLedger = Boolean(ledgerCheck.rows?.[0]?.reg);
  const hasCoreTables = Boolean(ledgerCheck.rows?.[0]?.users_reg);

  let applied = [];
  if (hasLedger) {
    const res = await pool.query("SELECT id, checksum, applied_at FROM public._mghal_migrations ORDER BY id ASC");
    applied = res.rows;
  }
  const appliedById = new Map(applied.map((row) => [row.id, row]));

  return {
    hasLedger,
    hasCoreTables,
    applied,
    files: fileInfo.map((file) => ({
      ...file,
      applied: appliedById.has(file.id) || (file.id === "0001_initial" && (appliedById.has("0001_core_platform") || hasCoreTables)),
      ledgerRow: appliedById.get(file.id) || (file.id === "0001_initial" ? appliedById.get("0001_core_platform") : null) || null,
    })),
  };
}

export async function runMigrations({
  connectionString,
  sslMode,
  mode = "status",
  seedBaseRbac = false,
  dir = __dirname,
}) {
  if (!connectionString) throw new Error("DATABASE_URL is required");
  const pool = new Pool({
    connectionString: normalizePostgresConnectionString(connectionString),
    max: 1,
    ssl: sslMode === "disable" ? false : { rejectUnauthorized: true },
  });

  try {
    const state = await inspectMigrationState(pool, dir);
    if (mode === "status" || mode === "verify") {
      return { ok: true, mode, ...state };
    }

    const client = await pool.connect();
    try {
      await client.query("SELECT pg_advisory_lock($1, $2)", [ADVISORY_LOCK_KEY_1, ADVISORY_LOCK_KEY_2]);
      const appliedNow = [];

      const initialFile = state.files.find((f) => f.id === "0001_initial");
      if (initialFile && !state.hasLedger && !state.hasCoreTables) {
        const sql = await readFile(initialFile.fullPath, "utf8");
        await client.query("BEGIN");
        try {
          await client.query(stripDuplicateTransactionMarkers(sql));
          await client.query(
            "INSERT INTO public._mghal_migrations(id, checksum) VALUES ('0001_core_platform', $1) ON CONFLICT (id) DO NOTHING",
            ["postgres-initial-baseline-" + initialFile.sha256.slice(0, 12)],
          );
          await client.query("COMMIT");
          appliedNow.push("0001_initial");
        } catch (err) {
          await client.query("ROLLBACK");
          throw err;
        }
      } else if (initialFile && (state.hasLedger || state.hasCoreTables)) {
        // Never replay 0001_initial.sql against a populated database.
      }

      if (seedBaseRbac) {
        const seedSql = await readFile(path.join(dir, "seed-base-rbac.sql"), "utf8");
        await client.query("BEGIN");
        try {
          await client.query(seedSql);
          await client.query("COMMIT");
        } catch (err) {
          await client.query("ROLLBACK");
          throw err;
        }
      }

      const refreshed = await inspectMigrationState(client, dir);
      for (const file of refreshed.files) {
        if (file.id === "0001_initial" || file.applied) continue;
        const sql = await readFile(file.fullPath, "utf8");
        await client.query("BEGIN");
        try {
          await client.query(stripDuplicateTransactionMarkers(sql));
          await client.query("COMMIT");
          appliedNow.push(file.id);
        } catch (err) {
          await client.query("ROLLBACK");
          throw err;
        }
      }

      const finalState = await inspectMigrationState(client, dir);
      return { ok: true, mode, appliedNow, ...finalState };
    } finally {
      await client.query("SELECT pg_advisory_unlock($1, $2)", [ADVISORY_LOCK_KEY_1, ADVISORY_LOCK_KEY_2]).catch(() => {});
      client.release();
    }
  } finally {
    await pool.end();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = new Set(process.argv.slice(2));
  const mode = args.has("--apply") ? "apply" : args.has("--verify") ? "verify" : "status";
  const seedBaseRbac = args.has("--seed-base-rbac");
  const result = await runMigrations({
    connectionString: process.env.DATABASE_URL,
    sslMode: process.env.PGSSLMODE,
    mode,
    seedBaseRbac,
  });
  console.log(JSON.stringify({
    ok: result.ok,
    mode: result.mode,
    hasLedger: result.hasLedger,
    appliedCount: result.applied.length,
    pendingFiles: result.files.filter((f) => !f.applied).map((f) => f.filename),
    appliedNow: result.appliedNow || [],
  }, null, 2));
}
