import { OFFICIAL_PORTRAIT_SRC } from '../../lib/profile-portrait';
import type { Metadata } from 'next';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import AboutTabs from './AboutTabs';
import AboutTabsEnglish from './AboutTabsEnglish';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateAboutMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'About Mohammed Ghaleb Alaosimi' : 'محمد غالب ناصر العصيمي — النبذة الرسمية';
  const description = en
    ? 'Mohammed Ghaleb Alaosimi: software engineer, Full-Stack developer, and founder of the M.GH.AL Technology Ecosystem, building enterprise systems, ERP solutions, academic platforms, and digital products.'
    : 'محمد غالب ناصر العصيمي، مهندس برمجيات ومطوّر Full-Stack ومؤسس منظومة M.GH.AL التقنية؛ أعمل على هندسة الأنظمة المؤسسية وERP والمنصات الأكاديمية والمنتجات الرقمية والذكاء الاصطناعي.';
  return {
    title,
    description,
    alternates: localizedAlternates('/about', locale),
    ...localizedSocialMetadata(
      '/about',
      locale,
      title,
      description,
      OFFICIAL_PORTRAIT_SRC,
      en ? 'Mohammed Ghaleb Alaosimi' : 'محمد غالب ناصر العصيمي',
    ),
  };
}

export default async function AboutPageView({
  locale,
  searchParams,
}: {
  locale: 'ar' | 'en';
  searchParams?: Promise<{ track?: string }>;
}) {
  const params = await (searchParams ?? Promise.resolve({} as { track?: string }));
  const initialTrack = params.track === 'journey' ? 'personal' : 'professional';
  return locale === 'en' ? (
    <AboutTabsEnglish initialTrack={initialTrack}>
      <SiteEditorialDepth section="about" locale="en" />
    </AboutTabsEnglish>
  ) : (
    <AboutTabs initialTrack={initialTrack}>
      <SiteEditorialDepth section="about" locale="ar" />
    </AboutTabs>
  );
}
