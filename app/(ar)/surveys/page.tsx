import type { Metadata } from 'next';
import SurveysPageView, { generateSurveysMetadata } from '../../surveys/SurveysPageView';
export const revalidate = 300;

export const metadata: Metadata = generateSurveysMetadata('ar');

export default function Page() {
  return <SurveysPageView locale="ar" />;
}
