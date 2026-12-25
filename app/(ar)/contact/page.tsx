import type { Metadata } from 'next';
import ContactPageView, { generateContactMetadata } from '../../contact/ContactPageView';

export const metadata: Metadata = generateContactMetadata('ar');

export default function Page() {
  return <ContactPageView locale="ar" />;
}
