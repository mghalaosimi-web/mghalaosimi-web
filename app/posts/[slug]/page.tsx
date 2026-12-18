import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cache } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getPublishedArticleBySlug } from "../../../lib/mghal-api-runtime.mjs";
import { localizedAlternates, localizedSocialMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };
type ArticleRecord = {
  id: string; slug: string; locale: "ar" | "en"; title: string; excerpt: string | null; body: string;
  coverImageUrl: string | null; publishedAt: string; seoTitle: string | null; seoDescription: string | null; availableLocales: string[];
};
const siteUrl = "https://mghalaosimi-web.vercel.app";
const getArticle = cache((slug: string, locale: string) => getPublishedArticleBySlug(slug, locale));

function plainExcerpt(value: string) { return value.replace(/\s+/g, " ").trim().slice(0, 170); }

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const article = await getArticle(slug, locale) as ArticleRecord | null;
  if (!article) return { title: en ? "Post not found" : "المنشور غير موجود", robots: { index: false, follow: false } };

  const path = `/posts/${article.slug}`;
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt || plainExcerpt(article.body);
  return {
    title: `${title} | M.GH.AL`,
    description,
    alternates: (() => {
      const base = localizedAlternates(path, locale);
      const bothLocales = article.availableLocales?.includes("ar") && article.availableLocales?.includes("en");
      return bothLocales ? { ...base, languages: { ar: path, en: "/en" + path, "x-default": path } } : base;
    })(),
    ...localizedSocialMetadata(path, locale, title, description),
    robots: { index: true, follow: true },
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const article = await getArticle(slug, locale) as ArticleRecord | null;
  if (!article) notFound();

  const path = `/posts/${article.slug}`;
  const absoluteUrl = siteUrl + path;
  const imageUrl = article.coverImageUrl?.startsWith("/") ? siteUrl + article.coverImageUrl : article.coverImageUrl || undefined;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription || article.excerpt || plainExcerpt(article.body),
    url: absoluteUrl,
    mainEntityOfPage: absoluteUrl,
    inLanguage: locale,
    datePublished: article.publishedAt,
    ...(imageUrl ? { image: imageUrl } : {}),
    author: { "@type": "Person", name: "Mohammed Ghaleb Alaosimi" },
    publisher: { "@type": "Organization", name: "M.GH.AL", url: siteUrl },
  }).replace(/</g, "\\u003c");

  return (
    <main className="mghal-archive mghal-posts-page mghal-post-detail" dir={en ? "ltr" : "rtl"} id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav className="mghal-post-detail-nav" aria-label={en ? "Posts navigation" : "التنقل في المنشورات"}>
        <Link href="/posts">{en ? "← All posts" : "العودة إلى جميع المنشورات ←"}</Link>
      </nav>
      <article className="mghal-post-detail-article">
        <header className="mghal-archive-hero">
          <span className="mghal-eyebrow">M.GH.AL / PUBLISHING</span>
          <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(en ? "en" : "ar", { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>
          <h1>{article.title}</h1>
          {article.excerpt && <p>{article.excerpt}</p>}
        </header>
        {article.coverImageUrl && (
          <figure className="mghal-post-detail-cover">
            <Image src={article.coverImageUrl} alt={article.title} fill sizes="(max-width: 760px) 100vw, 900px" unoptimized priority />
          </figure>
        )}
        <div className="mghal-post-detail-body">
          {article.body.split(/\r?\n/).map((paragraph, index) => paragraph.trim() ? <p key={index}>{paragraph}</p> : null)}
        </div>
        <section className="mghal-article-engagement" data-mghal-article-id={article.id} data-mghal-article-title={article.title} aria-label={en ? "Article interactions" : "التفاعل مع المقال"} />
      </article>
      <div className="mghal-post-detail-footer"><Link href="/posts">{en ? "Browse more posts" : "استعراض المزيد من المنشورات"}</Link></div>
    </main>
  );
}
