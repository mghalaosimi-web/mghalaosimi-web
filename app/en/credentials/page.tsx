import type { Metadata } from 'next';
import CredentialsPageView, { generateCredentialsMetadata } from '../../credentials/CredentialsPageView';

export const metadata: Metadata = generateCredentialsMetadata('en');

export default function EnglishPage() {
  return <CredentialsPageView locale="en" />;
}
