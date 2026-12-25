import type { Metadata } from 'next';
import PostsPageView, { generatePostsMetadata } from '../../posts/PostsPageView';

export const revalidate = 300;
export const metadata: Metadata = generatePostsMetadata('en');

export default function EnglishPostsPage() {
  return <PostsPageView locale="en" />;
}
