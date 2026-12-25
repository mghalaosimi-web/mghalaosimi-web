import type { Metadata } from 'next';
import PhotosPageView, { generatePhotosMetadata } from '../../photos/PhotosPageView';

export const metadata: Metadata = generatePhotosMetadata('en');

export default function EnglishPage() {
  return <PhotosPageView locale="en" />;
}
