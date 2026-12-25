export const PUBLIC_DATA_CACHE_SECONDS = 300;

export const PUBLIC_TAGS = Object.freeze({
  articles: "public:articles",
  articlesByLocale: (locale: "ar" | "en") => `public:articles:${locale}`,
  article: (slug: string, locale: "ar" | "en") => `public:article:${slug}:${locale}`,
  diaries: "public:diaries",
  diary: (slug: string) => `public:diary:${slug}`,
  catalog: "public:catalog",
  catalogResource: (resource: string) => `public:catalog:${resource}`,
  records: "public:records",
  recordsByDomain: (domain: string) => `public:records:${domain}`,
  record: (domain: string, slug: string) => `public:record:${domain}:${slug}`,
  timeline: "public:timeline",
  cv: "public:cv",
  sitemap: "public:sitemap",
});

export function isDatabaseUnavailable(error: unknown): boolean {
  return error instanceof Error && error.message === "PUBLIC_DATA_DATABASE_UNAVAILABLE";
}

export function normalizePublicLocale(locale: unknown): "ar" | "en" {
  return locale === "en" ? "en" : "ar";
}

export function normalizePublicLimit(limit: unknown, max = 50): number {
  const parsed = Number(limit);
  return Number.isFinite(parsed) ? Math.max(1, Math.min(max, Math.trunc(parsed))) : max;
}
