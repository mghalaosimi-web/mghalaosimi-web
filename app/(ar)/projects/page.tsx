import type { Metadata } from 'next';
import ProjectsPageView, { generateProjectsMetadata } from '../../projects/ProjectsPageView';

export const metadata: Metadata = generateProjectsMetadata('ar');

export default function Page() {
  return <ProjectsPageView locale="ar" />;
}
