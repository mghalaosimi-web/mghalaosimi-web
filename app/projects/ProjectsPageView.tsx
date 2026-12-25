import type { Metadata } from 'next';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import ProjectsPageArabic from './ProjectsPageArabic';
import ProjectsExplorerEnglish from './ProjectsExplorerEnglish';
import { localizedAlternates } from '../../lib/seo';

export function generateProjectsMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'M.GH.AL Engineering Projects' : 'مشاريع M.GH.AL الهندسية والتقنية';
  const description = en
    ? 'Selected software engineering, enterprise systems, academic, and experimental projects by Mohammed Ghaleb Alaosimi.'
    : 'أعمال محمد غالب العصيمي في تطوير البرمجيات والأنظمة المؤسسية والذكاء الاصطناعي والمشاريع الأكاديمية والتجريبية.';
  const canonical = en ? '/en/projects' : '/projects';
  return {
    title,
    description,
    alternates: localizedAlternates('/projects', locale),
    openGraph: {
      type: 'website',
      locale: en ? 'en_US' : 'ar_YE',
      url: canonical,
      siteName: 'M.GH.AL',
      title,
      description,
      images: [{ url: '/assets/og-image.svg', alt: 'M.GH.AL — Mohammed Ghaleb Alaosimi' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/assets/og-image.svg'],
    },
  };
}

export default function ProjectsPageView({ locale }: { locale: 'ar' | 'en' }) {
  return locale === 'en' ? (
    <ProjectsExplorerEnglish>
      <SiteEditorialDepth section="projects" locale="en" />
    </ProjectsExplorerEnglish>
  ) : (
    <ProjectsPageArabic>
      <SiteEditorialDepth section="projects" locale="ar" />
    </ProjectsPageArabic>
  );
}
