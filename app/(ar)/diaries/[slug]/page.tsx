import type { Metadata } from 'next';
import DiaryDetail, { generateDiaryMetadata, type DiaryDetailProps } from '../../../diaries/DiaryDetail';

export const revalidate = 300;
export async function generateMetadata(props: DiaryDetailProps): Promise<Metadata> {
  return generateDiaryMetadata(props, 'ar');
}
export default async function DiaryDetailRoute(props: DiaryDetailProps) {
  return DiaryDetail({ ...props, localeOverride: 'ar' });
}
