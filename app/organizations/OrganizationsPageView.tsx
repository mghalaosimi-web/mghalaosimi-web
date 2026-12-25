import type { Metadata } from 'next';
import OrganizationsDirectory from './OrganizationsDirectory';
import { localizedAlternates } from '../../lib/seo';

export function generateOrganizationsMetadata(locale: 'ar' | 'en'): Metadata {
  const isEn = locale === 'en';
  const title = isEn ? 'Organizations | M.GH.AL Technology Ecosystem' : 'المنظمات | منظومة M.GH.AL التقنية';
  const description = isEn
    ? 'Explore the verified organizations, public repositories, and documented software projects in the M.GH.AL ecosystem.'
    : 'استكشف المنظمات والمستودعات العامة والمشاريع البرمجية الموثقة ضمن منظومة M.GH.AL.';
  return {
    title,
    description,
    alternates: localizedAlternates('/organizations', locale),
    openGraph: {
      type: 'website',
      title,
      description,
      url: isEn ? '/en/organizations' : '/organizations',
      siteName: 'M.GH.AL',
      images: [{ url: '/assets/og-image.svg', alt: 'M.GH.AL organizations' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/assets/og-image.svg'] },
  };
}

export default function OrganizationsPageView({ locale }: { locale: 'ar' | 'en' }) {
  return <OrganizationsDirectory isEn={locale === 'en'} />;
}
