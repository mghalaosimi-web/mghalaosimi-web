import type { Metadata } from 'next';
import CredentialDetail from './CredentialDetail';
import { certificatePageEntries, getCertificatePageEntry } from '../../lib/certificate-pages-data';
import { localizedAlternates } from '../../lib/seo';

const siteUrl = 'https://mghalaosimi-web.vercel.app';

export function getCredentialStaticParams() {
  return certificatePageEntries.map(({ slug }) => ({ slug }));
}

export async function generateCredentialDetailMetadata(
  { params }: { params: Promise<{ slug: string }> },
  locale: 'ar' | 'en',
  suffix: 'Credential' | 'Certificate' = 'Credential',
): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCertificatePageEntry(slug);
  if (!entry) return { title: `${suffix} not found`, robots: { index: false, follow: false } };
  const en = locale === 'en';
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const canonicalPath = `/credentials/${entry.slug}`;
  const canonical = en ? `/en${canonicalPath}` : canonicalPath;
  return {
    title: `${title} | ${suffix}`,
    description,
    alternates: localizedAlternates(canonicalPath, locale),
    openGraph: { type: 'article', url: `${siteUrl}${canonical}`, title, description, siteName: 'M.GH.AL' },
    robots: { index: true, follow: true },
  };
}

export default async function CredentialDetailView({
  params,
  locale,
  backHref,
}: {
  params: Promise<{ slug: string }>;
  locale: 'ar' | 'en';
  backHref?: string;
}) {
  const { slug } = await params;
  const en = locale === 'en';
  const resolvedBackHref = backHref ?? (en ? '/en/credentials' : '/credentials');
  return <CredentialDetail slug={slug} en={en} backHref={resolvedBackHref} />;
}
