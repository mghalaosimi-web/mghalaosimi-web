import type { Metadata } from 'next';
import CredentialDetailView, { generateCredentialDetailMetadata, getCredentialStaticParams } from '../../../credentials/CredentialDetailView';

export const dynamicParams = false;
export const revalidate = 86400;
export function generateStaticParams() {
  return getCredentialStaticParams();
}
export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return generateCredentialDetailMetadata(props, 'en', 'Certificate');
}
export default async function EnglishCertificateDetailPage(props: { params: Promise<{ slug: string }> }) {
  return CredentialDetailView({ ...props, locale: 'en', backHref: '/en/certificates' });
}
