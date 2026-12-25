import './labs-explorer.css';
import type { Metadata } from 'next';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import LabsExplorer from './LabsExplorer';
import LabsExplorerEnglish from './LabsExplorerEnglish';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateLabsMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Applied Engineering Labs' : 'المعامل الهندسية التطبيقية';
  const description = en
    ? 'Explore structured engineering and learning labs. Security topics are presented as an additional area of interest and study, within isolated and authorized environments.'
    : 'معامل ومسارات تعلم تطبيقية لفهم الأنظمة واختبار الضوابط وتحليل السلوك وتوثيق النتائج. موضوعات الأمن السيبراني مجال اهتمام وتعلم إضافي، وليست التخصص الأكاديمي للدرجة.';
  return {
    title,
    description,
    alternates: localizedAlternates('/labs', locale),
    ...localizedSocialMetadata('/labs', locale, title, description),
  };
}

export default function LabsPageView({ locale }: { locale: 'ar' | 'en' }) {
  return locale === 'en' ? (
    <LabsExplorerEnglish>
      <SiteEditorialDepth section="labs" locale="en" />
    </LabsExplorerEnglish>
  ) : (
    <LabsExplorer>
      <SiteEditorialDepth section="labs" locale="ar" />
    </LabsExplorer>
  );
}
