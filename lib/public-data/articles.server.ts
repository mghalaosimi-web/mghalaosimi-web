import "server-only";

import { unstable_cache } from "next/cache";
import {
  getPublishedArticlesStrict,
  getPublishedArticleBySlugStrict,
  getDailyPostsStrict,
  getDailyPostBySlugStrict,
} from "../mghal-api-runtime.mjs";

const PUBLIC_ARTICLE_CACHE_SECONDS = 300;
const PUBLIC_ARTICLE_LIST_TAG = "public:articles";

function isDatabaseUnavailable(error: unknown): boolean {
  return error instanceof Error && error.message === "PUBLIC_DATA_DATABASE_UNAVAILABLE";
}

function normalizeLocale(locale: unknown): "ar" | "en" {
  return locale === "en" ? "en" : "ar";
}

function normalizeLimit(limit: unknown): number {
  const parsed = Number(limit);
  return Number.isFinite(parsed) ? Math.max(1, Math.min(50, Math.trunc(parsed))) : 50;
}

function normalizeSlug(slug: unknown): string | null {
  if (typeof slug !== "string") return null;
  const normalized = slug.trim().toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalized) && normalized.length <= 120
    ? normalized
    : null;
}

/**
 * Shared public read model for published article archives.
 *
 * The SQL predicate remains the visibility boundary. The cache is only a
 * derived representation of rows already constrained to Published + published_at.
 * Failures are thrown by the strict runtime helper so an outage is never cached
 * as a valid empty archive. Freshness is bounded to five minutes until the
 * authenticated publish invalidation receiver is implemented.
 */
export async function listPublicArticles(locale: unknown = "ar", limit: unknown = 50) {
  const safeLocale = normalizeLocale(locale);
  const safeLimit = normalizeLimit(limit);
  const cachedRead = unstable_cache(
    () => getPublishedArticlesStrict(safeLocale, safeLimit),
    ["mghal-public-data-v1", "articles", "list", safeLocale, String(safeLimit)],
    {
      revalidate: PUBLIC_ARTICLE_CACHE_SECONDS,
      tags: [PUBLIC_ARTICLE_LIST_TAG, `${PUBLIC_ARTICLE_LIST_TAG}:${safeLocale}`],
    },
  );
  try {
    return await cachedRead();
  } catch (error) {
    // Preview deployments may intentionally have no database URL. Preserve the
    // legacy empty-state behavior without caching that absence as valid data.
    if (isDatabaseUnavailable(error)) return [];
    throw error;
  }
}

/**
 * Shared public read model for a single published article.
 * Locale and slug are both part of the cache identity and invalidation tags.
 */
export async function getPublicArticleBySlug(slug: unknown, locale: unknown = "ar") {
  const safeSlug = normalizeSlug(slug);
  if (!safeSlug) return null;
  const safeLocale = normalizeLocale(locale);
  const cachedRead = unstable_cache(
    () => getPublishedArticleBySlugStrict(safeSlug, safeLocale),
    ["mghal-public-data-v1", "articles", "detail", safeLocale, safeSlug],
    {
      revalidate: PUBLIC_ARTICLE_CACHE_SECONDS,
      tags: [
        PUBLIC_ARTICLE_LIST_TAG,
        `${PUBLIC_ARTICLE_LIST_TAG}:${safeLocale}`,
        `public:article:${safeSlug}:${safeLocale}`,
      ],
    },
  );
  try {
    return await cachedRead();
  } catch (error) {
    if (isDatabaseUnavailable(error)) return null;
    throw error;
  }
}

const PUBLIC_DIARY_CACHE_SECONDS = 300;
const PUBLIC_DIARY_LIST_TAG = "public:diaries";

/**
 * Shared public diary archive read model. The source query excludes archived
 * entries using the latest archive/restore audit action before caching.
 */
export async function listPublicDiaries(limit: unknown = 50) {
  const parsed = Number(limit);
  const safeLimit = Number.isFinite(parsed) ? Math.max(1, Math.min(50, Math.trunc(parsed))) : 50;
  const cachedRead = unstable_cache(
    () => getDailyPostsStrict(safeLimit),
    ["mghal-public-data-v1", "diaries", "list", String(safeLimit)],
    {
      revalidate: PUBLIC_DIARY_CACHE_SECONDS,
      tags: [PUBLIC_DIARY_LIST_TAG],
    },
  );
  try {
    return await cachedRead();
  } catch (error) {
    if (isDatabaseUnavailable(error)) return [];
    throw error;
  }
}

/** Shared public diary detail read model, keyed and invalidated by slug. */
export async function getPublicDiaryBySlug(slug: unknown) {
  if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) return null;
  const cachedRead = unstable_cache(
    () => getDailyPostBySlugStrict(slug),
    ["mghal-public-data-v1", "diaries", "detail", slug],
    {
      revalidate: PUBLIC_DIARY_CACHE_SECONDS,
      tags: [PUBLIC_DIARY_LIST_TAG, `public:diary:${slug}`],
    },
  );
  try {
    return await cachedRead();
  } catch (error) {
    if (isDatabaseUnavailable(error)) return null;
    throw error;
  }
}
