import type { Metadata } from 'next';
import CvPageView, { generateCvMetadata } from '../../cv/CvPageView';
export const revalidate = 300;

export const metadata: Metadata = generateCvMetadata('ar');

export default function Page() {
  return <CvPageView locale="ar" />;
}
