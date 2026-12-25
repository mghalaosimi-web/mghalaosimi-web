import type { Metadata } from 'next';
import InstitutionsPageView, { generateInstitutionsMetadata } from '../../institutions/InstitutionsPageView';

export const metadata: Metadata = generateInstitutionsMetadata('ar');

export default function Page() {
  return <InstitutionsPageView locale="ar" />;
}
