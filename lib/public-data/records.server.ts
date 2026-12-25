import "server-only";

import { unstable_cache } from "next/cache";
import { getPublicRecordBySlugStrict, getPublicRecordsStrict } from "../mghal-api-runtime.mjs";
import {
  PUBLIC_DATA_CACHE_SECONDS,
  PUBLIC_TAGS,
  isDatabaseUnavailable,
  normalizePublicLimit,
} from "./policies";
import type { PublicAdminRecord } from "./types";

const ALLOWED_RECORD_DOMAINS = new Set([
  "academic", "contributions", "project_operations", "events",
  "teams", "surveys", "research", "calendar", "goals",
]);

export async function listPublicRecords(options: {
  domain?: string;
  type?: string;
  q?: string;
  limit?: number;
} = {}): Promise<PublicAdminRecord[]> {
  const domain = typeof options.domain === "string" && ALLOWED_RECORD_DOMAINS.has(options.domain) ? options.domain : "";
  const type = typeof options.type === "string" && /^[a-z][a-z0-9_]{0,59}$/.test(options.type) ? options.type : "";
  const q = typeof options.q === "string" ? options.q.trim().slice(0, 120) : "";
  const limit = normalizePublicLimit(options.limit ?? 20, 50);

  const tags = [PUBLIC_TAGS.records];
  if (domain) tags.push(PUBLIC_TAGS.recordsByDomain(domain));

  const cachedRead = unstable_cache(
    () => getPublicRecordsStrict({ domain, type, q, limit }),
    ["mghal-public-data-v1", "records", "list", domain || "all", type || "all", q, String(limit)],
    { revalidate: PUBLIC_DATA_CACHE_SECONDS, tags },
  );
  try {
    return await cachedRead() as PublicAdminRecord[];
  } catch (error) {
    if (isDatabaseUnavailable(error)) return [];
    throw error;
  }
}

export async function getPublicRecordBySlug(domain: string, slug: string): Promise<PublicAdminRecord | null> {
  if (!ALLOWED_RECORD_DOMAINS.has(domain)) return null;
  const safeSlug = typeof slug === "string" ? slug.trim().toLowerCase() : "";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(safeSlug) || safeSlug.length > 120) return null;

  const cachedRead = unstable_cache(
    () => getPublicRecordBySlugStrict(domain, safeSlug),
    ["mghal-public-data-v1", "records", "detail", domain, safeSlug],
    {
      revalidate: PUBLIC_DATA_CACHE_SECONDS,
      tags: [PUBLIC_TAGS.records, PUBLIC_TAGS.recordsByDomain(domain), PUBLIC_TAGS.record(domain, safeSlug)],
    },
  );
  try {
    return await cachedRead() as PublicAdminRecord | null;
  } catch (error) {
    if (isDatabaseUnavailable(error)) return null;
    throw error;
  }
}
