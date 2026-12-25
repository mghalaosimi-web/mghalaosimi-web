import type { Metadata } from 'next';
import HomePageEnglish from '../HomePageEnglish';
import { generateHomeMetadata } from '../HomePageArabic';

export const revalidate = 300;
export const metadata: Metadata = generateHomeMetadata('en');

export default function EnglishHomePage() {
  return <HomePageEnglish />;
}
