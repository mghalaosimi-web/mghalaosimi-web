import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import OrganizationsDirectory from './OrganizationsDirectory';
import { localizedAlternates } from '../../lib/seo';
import { getPublicCatalogResource } from '../../lib/mghal-api-runtime.mjs';

export async function generateMetadata(): Promise<Metadata> {
  const isEn = (await cookies()).get('portfolio-locale')?.value === 'en';
  const title = isEn ? 'Organizations | M.GH.AL Technology Ecosystem' : 'المنظمات | منظومة M.GH.AL التقنية';
  const description = isEn
    ? 'Explore the verified organizations, public repositories, and documented software projects in the M.GH.AL ecosystem.'
    : 'استكشف المنظمات والمستودعات العامة والمشاريع البرمجية الموثقة ضمن منظومة M.GH.AL.';
  return {
    title,
    description,
    alternates: localizedAlternates('/organizations', isEn ? 'en' : 'ar'),
    openGraph: { type: 'website', title, description, url: isEn ? '/en/organizations' : '/organizations', siteName: 'M.GH.AL', images: [{ url: '/assets/og-image.svg', alt: 'M.GH.AL organizations' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/assets/og-image.svg'] },
  };
}

export default async function OrganizationsPage() {
  const isEn = (await cookies()).get('portfolio-locale')?.value === 'en';
  const [initialOrganizations, initialRepositories] = await Promise.all([getPublicCatalogResource('organizations'), getPublicCatalogResource('organization-repositories')]);
  return <OrganizationsDirectory isEn={isEn} initialOrganizations={initialOrganizations} initialRepositories={initialRepositories} />;
}
