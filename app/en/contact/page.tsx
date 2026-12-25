import type { Metadata } from 'next';
import ContactPageView, { generateContactMetadata } from '../../contact/ContactPageView';

export const metadata: Metadata = generateContactMetadata('en');

export default function EnglishPage() {
  return <ContactPageView locale="en" />;
}
