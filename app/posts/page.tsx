import {canonicalIdentity} from '../../lib/identity';
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { getPublishedArticles } from "../../lib/mghal-api-runtime.mjs";
import { localizedAlternates, localizedSocialMetadata } from "../../lib/seo";

type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImageUrl: string | null;
  publishedAt: string;
};

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const path = "/posts";
  const title = en ? "Posts & Articles" : "المنشورات والمقالات";
  const description = en
    ? `Published posts and articles by ${canonicalIdentity.names.en}.`
    : `المنشورات والمقالات المنشورة بقلم ${canonicalIdentity.names.arCommon}.`;
  return { title: `${title} | M.GH.AL`, description, alternates: localizedAlternates(path, locale), ...localizedSocialMetadata(path, locale, title, description) };
}

export default async function PostsArchivePage() {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const posts = await getPublishedArticles(locale, 50) as ArticleSummary[];

  return (
    <main className="mghal-archive mghal-posts-page" dir={en ? "ltr" : "rtl"} id="main">
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / PUBLISHING</span>
        <h1>{en ? "Posts & Articles" : "المنشورات والمقالات"}</h1>
        <p>{en ? "Public writing, ideas, updates, and long-form articles." : "الكتابات والأفكار والتحديثات والمقالات المنشورة."}</p>
      </header>
      {posts.length ? (
        <section className="mghal-posts-grid" aria-label={en ? "Published posts" : "المنشورات المنشورة"}>
          {posts.map((post) => (
            <article className="mghal-post-card" key={post.id}>
              {post.coverImageUrl && (
                <Link className="mghal-post-card-cover" href={"/posts/" + post.slug} aria-label={post.title}>
                  <Image src={post.coverImageUrl} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized />
                </Link>
              )}
              <div className="mghal-post-card-copy">
                <time dateTime={post.publishedAt}>{new Intl.DateTimeFormat(en ? "en" : "ar", { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.publishedAt))}</time>
                <h2><Link href={"/posts/" + post.slug}>{post.title}</Link></h2>
                {post.excerpt && <p>{post.excerpt}</p>}
                <Link className="mghal-post-read-more" href={"/posts/" + post.slug}>{en ? "Read article" : "قراءة المقال"} ↗</Link>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="mghal-posts-empty" aria-live="polite">
          <h2>{en ? "No published posts yet" : "لا توجد منشورات منشورة حالياً"}</h2>
          <p>{en ? "New owner-authored articles will appear here after they are saved and published." : "ستظهر المقالات الجديدة هنا بعد حفظها ونشرها من مركز إدارة المنظومة."}</p>
        </section>
      )}
    </main>
  );
}
