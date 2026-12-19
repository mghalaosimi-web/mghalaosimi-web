import Link from 'next/link';
import { getPublishedArticles } from '../../lib/mghal-api-runtime.mjs';

type Props = { locale: 'ar' | 'en' };
type PublishedArticle = {
  id: string;
  slug: string;
  title: string;
  publishedAt: string | Date;
  excerpt?: string | null;
};

export default async function PublishedResearch({ locale }: Props) {
  const articles = await getPublishedArticles(locale, 12) as PublishedArticle[];
  const isEn = locale === 'en';

  return (
    <section className="rs-published" aria-labelledby="rs-published-title">
      <div className="rs-published-heading">
        <span>{isEn ? 'PUBLICATIONS' : 'PUBLICATIONS / المنشورات'}</span>
        <h2 id="rs-published-title">{isEn ? 'Published articles' : 'الأبحاث والمقالات المنشورة'}</h2>
        <p>{isEn
          ? 'Only articles with published status and a publication date are listed here.'
          : 'تظهر هنا المقالات المنشورة فعلياً فقط، بعد اعتماد حالة النشر وتاريخ النشر في نظام المحتوى.'}</p>
      </div>
      {articles.length === 0 ? (
        <p className="rs-published-empty" role="status">
          {isEn ? 'No published articles are available in this language yet.' : 'لا توجد مقالات منشورة متاحة بهذه اللغة حالياً.'}
        </p>
      ) : (
        <div className="rs-published-grid">
          {articles.map((article) => (
            <article className="rs-published-card" key={article.id}>
              <time dateTime={new Date(article.publishedAt).toISOString()}>
                {new Intl.DateTimeFormat(isEn ? 'en' : 'ar', { dateStyle: 'medium' }).format(new Date(article.publishedAt))}
              </time>
              <h3>{article.title}</h3>
              {article.excerpt ? <p>{article.excerpt}</p> : null}
              <Link href={`/${isEn ? 'en/' : ''}article.html?slug=${encodeURIComponent(article.slug)}`}>
                {isEn ? 'Read article' : 'قراءة المقال'}
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
