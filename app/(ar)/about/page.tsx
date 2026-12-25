import type { Metadata } from 'next';
import AboutPageView, { generateAboutMetadata } from '../../about/AboutPageView';

export const metadata: Metadata = generateAboutMetadata('ar');

export default function AboutPage({ searchParams }: { searchParams?: Promise<{ track?: string }> }) {
  return <AboutPageView locale="ar" searchParams={searchParams} />;
}
