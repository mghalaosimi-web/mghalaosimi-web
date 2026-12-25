import type { Metadata } from 'next';
import ResearchPageView, { generateResearchMetadata } from '../../research/ResearchPageView';
export const revalidate = 300;

export const metadata: Metadata = generateResearchMetadata('ar');

export default function Page() {
  return <ResearchPageView locale="ar" />;
}
