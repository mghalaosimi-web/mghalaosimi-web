import type { Metadata } from 'next';
import TimelineExperience from './TimelineExperience';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateTimelineMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Unified Timeline' : 'الموجز الزمني الموحد';
  const description = en
    ? 'A chronological archive of published personal, project, academic, and professional records.'
    : 'أرشيف زمني يجمع السجلات الشخصية والمشاريع والأكاديمية والشهادات المنشورة.';
  return {
    title,
    description,
    alternates: localizedAlternates('/timeline', locale),
    ...localizedSocialMetadata('/timeline', locale, title, description),
  };
}

export default function TimelinePageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  return (
    <main className="mghal-archive mghal-timeline-page" dir={en ? 'ltr' : 'rtl'} id="main">
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / UNIFIED ARCHIVE</span>
        <h1>{en ? 'Unified Timeline' : 'الموجز الزمني الموحد'}</h1>
        <p>
          {en
            ? 'One chronological view of real records from across the platform. Every item links to its original archive or detail page.'
            : 'عرض زمني واحد للسجلات الحقيقية من مختلف أقسام المنظومة، مع رابط إلى الأرشيف أو الصفحة الأصلية لكل سجل.'}
        </p>
      </header>
      <TimelineExperience locale={locale} />
    </main>
  );
}
