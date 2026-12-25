import type { Metadata } from 'next';
import AcademicPageView, { generateAcademicMetadata } from '../../academic/AcademicPageView';
export const revalidate = 300;

export const metadata: Metadata = generateAcademicMetadata('ar');

export default function Page() {
  return <AcademicPageView locale="ar" />;
}
