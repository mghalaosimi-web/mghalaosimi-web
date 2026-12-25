import type { Metadata } from 'next';
import OrganizationsPageView, { generateOrganizationsMetadata } from '../../organizations/OrganizationsPageView';

export const metadata: Metadata = generateOrganizationsMetadata('en');

export default function EnglishPage() {
  return <OrganizationsPageView locale="en" />;
}
