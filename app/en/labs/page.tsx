import type { Metadata } from 'next';
import LabsPageView, { generateLabsMetadata } from '../../labs/LabsPageView';

export const metadata: Metadata = generateLabsMetadata('en');

export default function EnglishPage() {
  return <LabsPageView locale="en" />;
}
