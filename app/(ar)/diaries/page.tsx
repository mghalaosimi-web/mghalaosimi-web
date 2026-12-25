import type { Metadata } from 'next';
import DiariesPageView, { generateDiariesMetadata } from '../../diaries/DiariesPageView';

export const revalidate = 300;
export const metadata: Metadata = generateDiariesMetadata('ar');

export default function DiariesPage({ searchParams }: { searchParams?: Promise<{ view?: string }> }) {
  return <DiariesPageView locale="ar" searchParams={searchParams} />;
}
