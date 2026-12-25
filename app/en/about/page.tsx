import type { Metadata } from 'next';
import AboutPageView, { generateAboutMetadata } from '../../about/AboutPageView';

export const metadata: Metadata = generateAboutMetadata('en');

export default function EnglishAboutPage({ searchParams }: { searchParams?: Promise<{ track?: string }> }) {
  return <AboutPageView locale="en" searchParams={searchParams} />;
}
