import type { Metadata } from 'next';
import CvExperience from './CvExperience';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateCvMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Curriculum Vitae (CV)' : 'السيرة الذاتية (CV)';
  const description = en
    ? 'Dynamic bilingual CV of Mohammed Ghaleb Alaosimi compiled from verified identity, education, skills, projects, and credentials records.'
    : 'السيرة الذاتية الثنائية اللغة لمحمد غالب العصيمي، مبنية على السجلات الموثقة للهوية والتعليم والمهارات والمشاريع والشهادات.';
  return {
    title,
    description,
    alternates: localizedAlternates('/cv', locale),
    ...localizedSocialMetadata('/cv', locale, title, description),
  };
}

export default function CvPageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  return (
    <main className="mghal-archive mghal-cv-page" dir={en ? 'ltr' : 'rtl'} id="main">
      <CvExperience locale={locale} />
    </main>
  );
}
