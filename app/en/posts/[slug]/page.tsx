import type { Metadata } from 'next';
import PostDetailView, { generatePostDetailMetadata } from '../../../posts/PostDetailView';

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  return generatePostDetailMetadata(props, 'en');
}
export default async function EnglishPostDetailPage(props: Props) {
  return PostDetailView({ ...props, locale: 'en' });
}
