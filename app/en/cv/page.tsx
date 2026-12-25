import type { Metadata } from 'next';
import CvPageView, { generateCvMetadata } from '../../cv/CvPageView';
export const revalidate = 300;

export const metadata: Metadata = generateCvMetadata('en');

export default function EnglishPage() {
  return <CvPageView locale="en" />;
}
