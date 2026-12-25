import "server-only";

import { unstable_cache } from "next/cache";
import { getPublicSitemapEntries } from "../mghal-api-runtime.mjs";
import { PUBLIC_DATA_CACHE_SECONDS, PUBLIC_TAGS } from "./policies";

async function readSitemapStrict() {
  const entries = await getPublicSitemapEntries();
  if (entries.unavailable) {
    throw new Error("PUBLIC_DATA_SITEMAP_UNAVAILABLE");
  }
  return entries;
}

/**
 * Cached dynamic sitemap read model. Database failures throw inside unstable_cache
 * so an outage is never cached as a valid empty sitemap.
 */
export async function getCachedPublicSitemapEntries() {
  const cachedRead = unstable_cache(
    readSitemapStrict,
    ["mghal-public-data-v1", "sitemap"],
    {
      revalidate: PUBLIC_DATA_CACHE_SECONDS,
      tags: [PUBLIC_TAGS.sitemap, PUBLIC_TAGS.articles, PUBLIC_TAGS.diaries],
    },
  );
  try {
    return await cachedRead();
  } catch (error) {
    if (error instanceof Error && error.message === "PUBLIC_DATA_SITEMAP_UNAVAILABLE") {
      return { articles: [], diaries: [], unavailable: true };
    }
    throw error;
  }
}
