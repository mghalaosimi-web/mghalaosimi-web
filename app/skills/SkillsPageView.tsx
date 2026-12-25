import type { Metadata } from 'next';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import SkillsExplorer from './SkillsExplorer';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateSkillsMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Skills & Capabilities' : 'المهارات والقدرات';
  const description = en
    ? 'Mohammed Ghaleb Alaosimi’s skills in software development, systems engineering, data and application platforms.'
    : 'المهارات التقنية لمحمد غالب العصيمي في تطوير البرمجيات وهندسة الأنظمة والبيانات.';
  return {
    title,
    description,
    alternates: localizedAlternates('/skills', locale),
    ...localizedSocialMetadata('/skills', locale, title, description),
  };
}

export default function SkillsPageView({ locale }: { locale: 'ar' | 'en' }) {
  return (
    <SkillsExplorer locale={locale}>
      <SiteEditorialDepth section="skills" locale={locale} />
    </SkillsExplorer>
  );
}
