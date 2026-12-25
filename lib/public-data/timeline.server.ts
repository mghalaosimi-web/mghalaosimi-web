import "server-only";

import { unstable_cache } from "next/cache";
import { getPublicTimelineStrict } from "../mghal-api-runtime.mjs";
import {
  PUBLIC_DATA_CACHE_SECONDS,
  PUBLIC_TAGS,
  isDatabaseUnavailable,
  normalizePublicLimit,
  normalizePublicLocale,
} from "./policies";
import type { PublicTimelineResponse } from "./types";

export async function listPublicTimeline(options: {
  locale?: unknown;
  domain?: string;
  limit?: number;
  cursor?: string;
} = {}): Promise<PublicTimelineResponse> {
  const locale = normalizePublicLocale(options.locale);
  const domain = typeof options.domain === "string" ? options.domain.trim() : "";
  const limit = normalizePublicLimit(options.limit ?? 20, 50);
  const cursor = typeof options.cursor === "string" ? options.cursor.trim() : "";

  const cachedRead = unstable_cache(
    () => getPublicTimelineStrict({ locale, domain, limit, cursor }),
    ["mghal-public-data-v1", "timeline", locale, domain || "all", String(limit), cursor],
    {
      revalidate: PUBLIC_DATA_CACHE_SECONDS,
      tags: [PUBLIC_TAGS.timeline, PUBLIC_TAGS.articles, PUBLIC_TAGS.diaries, PUBLIC_TAGS.records],
    },
  );
  try {
    return await cachedRead() as PublicTimelineResponse;
  } catch (error) {
    if (isDatabaseUnavailable(error)) return { data: [], nextCursor: null, total: 0 };
    throw error;
  }
}
