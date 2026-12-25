import type { Metadata } from 'next';
import TimelinePageView, { generateTimelineMetadata } from '../../timeline/TimelinePageView';
export const revalidate = 300;

export const metadata: Metadata = generateTimelineMetadata('ar');

export default function Page() {
  return <TimelinePageView locale="ar" />;
}
