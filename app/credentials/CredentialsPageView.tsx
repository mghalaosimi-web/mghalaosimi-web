import type { Metadata } from 'next';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import { localizedAlternates } from '../../lib/seo';
import { credentials } from '../../lib/credentials-data';
import CredentialsCenter from './CredentialsCenter';

export function generateCredentialsMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const canonical = en ? '/en/credentials' : '/credentials';
  const title = en ? 'Professional Credentials | Mohammed Ghaleb Alaosimi' : 'مركز الشهادات والاعتمادات';
  const description = en
    ? 'Explore professional and learning credentials from Cisco, Edraak, OpenJS and EMC Shiraa.'
    : 'مركز مهني للشهادات والاعتمادات من Cisco وEdraak وOpenJS وEMC شِراع، مع البحث والتصنيف والتفاصيل وروابط التحقق المتاحة.';
  return {
    title,
    description,
    alternates: localizedAlternates('/credentials', locale),
    openGraph: { type: 'website', url: canonical, siteName: 'M.GH.AL', title, description },
    twitter: { card: 'summary_large_image', title, description, images: ['/assets/og-image.svg'] },
    robots: { index: true, follow: true },
  };
}

export default function CredentialsPageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: en ? 'Digital credentials and certificates' : 'الشهادات والاعتمادات الرقمية',
    numberOfItems: credentials.length,
    itemListElement: credentials.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'EducationalOccupationalCredential',
        name: en ? item.nameEn : item.name,
        description: en ? item.descriptionEn : item.description,
        credentialCategory: item.provider,
        ...(item.referenceId ? { identifier: item.referenceId } : {}),
        ...(item.verification ? { url: item.verification } : {}),
      },
    })),
  };
  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <CredentialsCenter en={en}>
        <SiteEditorialDepth section="credentials" locale={locale} />
      </CredentialsCenter>
    </>
  );
}
