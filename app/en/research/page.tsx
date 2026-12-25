import type { Metadata } from 'next';
import ResearchPageView, { generateResearchMetadata } from '../../research/ResearchPageView';
export const revalidate = 300;

export const metadata: Metadata = generateResearchMetadata('en');

export default function EnglishPage() {
  return <ResearchPageView locale="en" />;
}
