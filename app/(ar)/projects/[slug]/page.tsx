import type { Metadata } from 'next';
import ProjectDetailView, { generateProjectMetadata, getProjectStaticParams } from '../../../projects/[slug]/ProjectDetailView';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getProjectStaticParams();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  return generateProjectMetadata(props, 'ar');
}
export default async function ProjectDetailPage(props: Props) {
  return ProjectDetailView({ ...props, locale: 'ar' });
}
