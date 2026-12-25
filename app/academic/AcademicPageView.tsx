import type { Metadata } from 'next';
import AcademicExperience from './AcademicExperience';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateAcademicMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Academic Life & Contributions' : 'الحياة الأكاديمية والمساهمات';
  const description = en
    ? 'Verified academic terms, Information Technology coursework, and student contributions by Mohammed Ghaleb Alaosimi.'
    : 'الفصول والمقررات الدراسية في تقنية المعلومات والمساهمات الطلابية والأكاديمية الموثقة لمحمد غالب العصيمي.';
  return {
    title,
    description,
    alternates: localizedAlternates('/academic', locale),
    ...localizedSocialMetadata('/academic', locale, title, description),
  };
}

export default function AcademicPageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  return (
    <main className="mghal-archive" dir={en ? 'ltr' : 'rtl'} id="main">
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / ACADEMIC LIFE & CONTRIBUTIONS</span>
        <h1>{en ? 'Academic Life & Contributions' : 'الحياة الأكاديمية والمساهمات'}</h1>
        <p>
          {en
            ? 'Published academic records, coursework context, and documented student contributions at Al-Manar College for Science and Technology.'
            : 'السجلات الأكاديمية المنشورة، وسياق دراسة تقنية المعلومات، والمساهمات الطلابية الموثقة في كلية المنار للعلوم والتكنولوجيا.'}
        </p>
      </header>
      <AcademicExperience locale={locale} />
    </main>
  );
}
