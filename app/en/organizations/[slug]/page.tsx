import type { Metadata } from 'next';
import OrganizationDetailView, { generateOrganizationDetailMetadata, getOrganizationStaticParams } from '../../../organizations/[slug]/OrganizationDetailView';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getOrganizationStaticParams();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  return generateOrganizationDetailMetadata(props, 'en');
}
export default async function EnglishOrganizationDetailPage(props: Props) {
  return OrganizationDetailView({ ...props, locale: 'en' });
}
