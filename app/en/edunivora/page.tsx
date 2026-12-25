import type { Metadata } from 'next';
import EduNivoraPageView, { generateEduNivoraMetadata } from '../../edunivora/EduNivoraPageView';

export const metadata: Metadata = generateEduNivoraMetadata('en');

export default function EnglishPage() {
  return <EduNivoraPageView locale="en" />;
}
