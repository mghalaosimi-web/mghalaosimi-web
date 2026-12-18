import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cache } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getDailyPostBySlug } from "../../../lib/mghal-api-runtime.mjs";
import { localizedAlternates, localizedSocialMetadata } from "../../../lib/seo";
import type { DailyPost } from "../DiariesExperience";

type Props = { params: Promise<{ slug: string }> };
const siteUrl = "https://mghalaosimi-web.vercel.app";
const getDiaryEntry = cache((slug: string) => getDailyPostBySlug(slug));

function formatDate(value: string, en: boolean) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(en ? "en" : "ar", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

function excerpt(value: string) {
  return value.replace(/\\s+/g, " ").trim().slice(0, 160);
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getDiaryEntry(slug) as DailyPost | null;
  if (!post) return { title: "Diary entry not found", robots: { index: false, follow: false } };

  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const path = `/diaries/${post.slug}`;
  const description = excerpt(post.body);
  const social = localizedSocialMetadata(path, locale, post.title, description);

  return {
    title: `${post.title} | M.GH.AL`,
    description,
    alternates: localizedAlternates(path, locale),
    ...social,
    robots: { index: true, follow: true },
  };
}

export default async function DiaryEntryPage({ params }: Props) {
  const { slug } = await params;
  const post = await getDiaryEntry(slug) as DailyPost | null;
  if (!post) notFound();

  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const path = `/diaries/${post.slug}`;
  const absoluteUrl = siteUrl + path;
  const imageUrl = post.imageUrl?.startsWith("/") ? siteUrl + post.imageUrl : undefined;
  const publishedAt = new Date(post.createdAt);
  const publishedIso = Number.isNaN(publishedAt.getTime()) ? undefined : publishedAt.toISOString();
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: excerpt(post.body),
    url: absoluteUrl,
    mainEntityOfPage: absoluteUrl,
    inLanguage: en ? "en" : "ar",
    datePublished: publishedIso,
    ...(imageUrl ? { image: imageUrl } : {}),
    author: { "@type": "Person", name: "Mohammed Ghaleb Alaosimi" },
    publisher: { "@type": "Organization", name: "M.GH.AL", url: siteUrl },
  }).replace(/</g, "\\u003c");

  return (
    <main className="mghal-archive mghal-diaries-page mghal-diary-detail" dir={en ? "ltr" : "rtl"} id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav className="mghal-diary-detail-nav" aria-label={en ? "Diary navigation" : "التنقل في اليوميات"}>
        <Link href="/diaries">{en ? "← All diaries" : "العودة إلى جميع اليوميات ←"}</Link>
      </nav>
      <article className="mghal-diary-detail-article">
        <header className="mghal-archive-hero">
          <span className="mghal-eyebrow">M.GH.AL / PERSONAL JOURNAL</span>
          <div className="mghal-diary-card-meta">
            <span>{post.tag}</span>
            {post.location && <span>{post.location}</span>}
            <time dateTime={post.createdAt}>{formatDate(post.createdAt, en)}</time>
          </div>
          <h1>{post.title}</h1>
          <p>{excerpt(post.body)}</p>
        </header>
        {post.imageUrl && (
          <figure className="mghal-diary-detail-media">
            {post.mediaType === "video" ? (
              <video src={post.imageUrl} controls playsInline preload="metadata" aria-label={post.title} />
            ) : (
              <Image src={post.imageUrl} alt={post.title} fill sizes="(max-width: 760px) 100vw, 900px" unoptimized priority />
            )}
          </figure>
        )}
        <div className="mghal-diary-detail-body">
          {post.body.split(/\\r?\\n/).map((paragraph, index) => paragraph.trim() ? <p key={index}>{paragraph}</p> : null)}
        </div>
        {post.projectUrl && <p className="mghal-diary-detail-related"><Link href={post.projectUrl}>{en ? "Open related project" : "فتح المشروع المرتبط"} ↗</Link></p>}
      </article>
      <div className="mghal-diary-detail-footer">
        <Link href="/diaries">{en ? "Browse more diaries" : "استعراض المزيد من اليوميات"}</Link>
      </div>
    </main>
  );
}
