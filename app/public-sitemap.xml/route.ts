import { getPublicSitemapEntries } from "../../lib/mghal-api-runtime.mjs";

const origin = "https://mghalaosimi-web.vercel.app";

function xmlEscape(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
  })[character] || character);
}

function lastModified(value: string | null | undefined) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export const dynamic = "force-dynamic";
export const revalidate = 300;

export async function GET() {
  const entries = await getPublicSitemapEntries();
  if (entries.unavailable) {
    return new Response("Dynamic sitemap temporarily unavailable", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "300",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  const { articles, diaries } = entries;
  const urls: string[] = [];
  const bySlug = new Map<string, Map<string, string>>();

  for (const article of articles) {
    if (typeof article.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) continue;
    if (article.locale !== "ar" && article.locale !== "en") continue;
    const variants = bySlug.get(article.slug) || new Map<string, string>();
    variants.set(article.locale, lastModified(article.lastModified));
    bySlug.set(article.slug, variants);
  }

  for (const [slug, variants] of bySlug) {
    for (const [locale, modified] of variants) {
      const path = (locale === "en" ? "/en" : "") + "/posts/" + encodeURIComponent(slug);
      const alternateLinks = variants.has("ar") && variants.has("en")
        ? [
            `<xhtml:link rel="alternate" hreflang="ar" href="${origin}/posts/${encodeURIComponent(slug)}"/>`,
            `<xhtml:link rel="alternate" hreflang="en" href="${origin}/en/posts/${encodeURIComponent(slug)}"/>`,
            `<xhtml:link rel="alternate" hreflang="x-default" href="${origin}/posts/${encodeURIComponent(slug)}"/>`,
          ].join("")
        : "";
      urls.push(
        "<url>" +
          `<loc>${xmlEscape(origin + path)}</loc>` +
          (modified ? `<lastmod>${modified}</lastmod>` : "") +
          alternateLinks +
        "</url>",
      );
    }
  }

  const seenDiaries = new Set<string>();
  for (const diary of diaries) {
    if (typeof diary.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(diary.slug) || seenDiaries.has(diary.slug)) continue;
    seenDiaries.add(diary.slug);
    const path = "/diaries/" + encodeURIComponent(diary.slug);
    const modified = lastModified(diary.lastModified);
    urls.push(
      "<url>" +
        `<loc>${xmlEscape(origin + path)}</loc>` +
        (modified ? `<lastmod>${modified}</lastmod>` : "") +
      "</url>",
    );
  }

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    urls.join("") +
    "</urlset>";

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
