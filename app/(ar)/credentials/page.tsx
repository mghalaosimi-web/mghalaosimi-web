import type { Metadata } from 'next';
import CredentialsPageView, { generateCredentialsMetadata } from '../../credentials/CredentialsPageView';

export const metadata: Metadata = generateCredentialsMetadata('ar');

export default function Page() {
  return <CredentialsPageView locale="ar" />;
}
