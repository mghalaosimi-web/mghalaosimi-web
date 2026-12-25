import type { Metadata } from 'next';
import ProjectsPageView, { generateProjectsMetadata } from '../../projects/ProjectsPageView';

export const metadata: Metadata = generateProjectsMetadata('en');

export default function EnglishPage() {
  return <ProjectsPageView locale="en" />;
}
