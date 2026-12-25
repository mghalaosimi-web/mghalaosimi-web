import type { Metadata } from 'next';
import PhotosPageView, { generatePhotosMetadata } from '../../photos/PhotosPageView';

export const metadata: Metadata = generatePhotosMetadata('ar');

export default function Page() {
  return <PhotosPageView locale="ar" />;
}
