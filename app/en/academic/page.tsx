import type { Metadata } from 'next';
import AcademicPageView, { generateAcademicMetadata } from '../../academic/AcademicPageView';
export const revalidate = 300;

export const metadata: Metadata = generateAcademicMetadata('en');

export default function EnglishPage() {
  return <AcademicPageView locale="en" />;
}
