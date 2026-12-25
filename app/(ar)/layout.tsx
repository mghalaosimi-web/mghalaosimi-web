import type { Metadata, Viewport } from 'next';
import PublicDocument, { buildRootMetadata } from '../components/PublicDocument';

export const metadata: Metadata = buildRootMetadata('ar');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1220',
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return <PublicDocument locale="ar">{children}</PublicDocument>;
}
