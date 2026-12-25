import type { Metadata } from 'next';
import TimelinePageView, { generateTimelineMetadata } from '../../timeline/TimelinePageView';
export const revalidate = 300;

export const metadata: Metadata = generateTimelineMetadata('en');

export default function EnglishPage() {
  return <TimelinePageView locale="en" />;
}
