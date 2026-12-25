import type { Metadata } from 'next';
import SurveysListClient from './SurveysListClient';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateSurveysMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Surveys & Polls' : 'الاستطلاعات والاستبانات';
  const description = en
    ? 'Public surveys and community polls published within the M.GH.AL platform, with anonymous participation options and privacy-preserving aggregate results.'
    : 'الاستطلاعات والاستبانات العامة ضمن منظومة M.GH.AL، مع خيار المشاركة المجهولة وعرض النتائج الإحصائية الإجمالية.';
  return {
    title,
    description,
    alternates: localizedAlternates('/surveys', locale),
    ...localizedSocialMetadata('/surveys', locale, title, description),
  };
}

export default function SurveysPageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  return (
    <main className="mghal-archive" dir={en ? 'ltr' : 'rtl'} id="main">
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / SURVEYS & POLLS</span>
        <h1>{en ? 'Surveys & Polls' : 'الاستطلاعات والاستبانات'}</h1>
        <p>
          {en
            ? 'Participate in published polls and technical surveys. Individual answers are never shared publicly; only threshold-guarded aggregates are displayed.'
            : 'شارك في الاستبانات والاستطلاعات العامة. لا تُعرض الإجابات الفردية علناً؛ وتُعرض النتائج الإجمالية فقط عند استيفاء حد الخصوصية.'}
        </p>
      </header>
      <SurveysListClient locale={locale} />
    </main>
  );
}
