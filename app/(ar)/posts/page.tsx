import type { Metadata } from 'next';
import PostsPageView, { generatePostsMetadata } from '../../posts/PostsPageView';

export const revalidate = 300;
export const metadata: Metadata = generatePostsMetadata('ar');

export default function PostsPage() {
  return <PostsPageView locale="ar" />;
}
