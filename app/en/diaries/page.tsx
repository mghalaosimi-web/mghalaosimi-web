import type { Metadata } from 'next';
import DiariesPageView, { generateDiariesMetadata } from '../../diaries/DiariesPageView';

export const revalidate = 300;
export const metadata: Metadata = generateDiariesMetadata('en');

export default function EnglishDiariesPage({ searchParams }: { searchParams?: Promise<{ view?: string }> }) {
  return <DiariesPageView locale="en" searchParams={searchParams} />;
}
