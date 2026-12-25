import type { Metadata } from 'next';
import ProjectDetailView, { generateProjectMetadata, getProjectStaticParams } from '../../../projects/[slug]/ProjectDetailView';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getProjectStaticParams();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  return generateProjectMetadata(props, 'en');
}
export default async function EnglishProjectDetailPage(props: Props) {
  return ProjectDetailView({ ...props, locale: 'en' });
}
