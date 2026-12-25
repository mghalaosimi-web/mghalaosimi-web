import type { Metadata, Viewport } from 'next';
import PublicDocument, { buildRootMetadata } from '../components/PublicDocument';

export const metadata: Metadata = buildRootMetadata('en');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1220',
};

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <PublicDocument locale="en">{children}</PublicDocument>;
}
