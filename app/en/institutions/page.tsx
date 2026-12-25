import type { Metadata } from 'next';
import InstitutionsPageView, { generateInstitutionsMetadata } from '../../institutions/InstitutionsPageView';

export const metadata: Metadata = generateInstitutionsMetadata('en');

export default function EnglishPage() {
  return <InstitutionsPageView locale="en" />;
}
