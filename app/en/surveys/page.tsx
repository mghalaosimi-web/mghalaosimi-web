import type { Metadata } from 'next';
import SurveysPageView, { generateSurveysMetadata } from '../../surveys/SurveysPageView';
export const revalidate = 300;

export const metadata: Metadata = generateSurveysMetadata('en');

export default function EnglishPage() {
  return <SurveysPageView locale="en" />;
}
