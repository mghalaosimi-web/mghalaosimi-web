import type { Metadata } from 'next';
import OrganizationsPageView, { generateOrganizationsMetadata } from '../../organizations/OrganizationsPageView';

export const metadata: Metadata = generateOrganizationsMetadata('ar');

export default function Page() {
  return <OrganizationsPageView locale="ar" />;
}
