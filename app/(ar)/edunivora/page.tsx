import type { Metadata } from 'next';
import EduNivoraPageView, { generateEduNivoraMetadata } from '../../edunivora/EduNivoraPageView';

export const metadata: Metadata = generateEduNivoraMetadata('ar');

export default function Page() {
  return <EduNivoraPageView locale="ar" />;
}
