import type { Metadata } from 'next';
import HomePageArabic, { generateHomeMetadata } from '../HomePageArabic';

export const revalidate = 300;
export const metadata: Metadata = generateHomeMetadata('ar');

export default function HomePage() {
  return <HomePageArabic />;
}
