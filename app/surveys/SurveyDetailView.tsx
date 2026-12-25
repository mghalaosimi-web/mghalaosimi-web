import type { Metadata } from 'next';
import SurveyDetailClient from './SurveyDetailClient';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export async function generateSurveyDetailMetadata(
  { params }: { params: Promise<{ slug: string }> },
  locale: 'ar' | 'en',
): Promise<Metadata> {
  const { slug } = await params;
  const en = locale === 'en';
  const title = en ? `Survey: ${slug}` : `استطلاع: ${slug}`;
  const description = en
    ? 'Public survey and privacy-preserving aggregate results on M.GH.AL.'
    : 'استطلاع عام ضمن منظومة M.GH.AL مع حماية الخصوصية وعرض النتائج الإجمالية.';
  const path = `/surveys/${slug}`;
  return {
    title,
    description,
    alternates: localizedAlternates(path, locale),
    ...localizedSocialMetadata(path, locale, title, description),
  };
}

export default async function SurveyDetailView({
  params,
  locale,
}: {
  params: Promise<{ slug: string }>;
  locale: 'ar' | 'en';
}) {
  const { slug } = await params;
  const en = locale === 'en';
  return (
    <main className="mghal-archive" dir={en ? 'ltr' : 'rtl'} id="main">
      <SurveyDetailClient slug={slug} locale={locale} />
    </main>
  );
}
