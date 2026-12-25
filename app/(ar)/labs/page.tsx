import type { Metadata } from 'next';
import LabsPageView, { generateLabsMetadata } from '../../labs/LabsPageView';

export const metadata: Metadata = generateLabsMetadata('ar');

export default function Page() {
  return <LabsPageView locale="ar" />;
}
