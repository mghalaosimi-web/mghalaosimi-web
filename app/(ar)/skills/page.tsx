import type { Metadata } from 'next';
import SkillsPageView, { generateSkillsMetadata } from '../../skills/SkillsPageView';

export const metadata: Metadata = generateSkillsMetadata('ar');

export default function Page() {
  return <SkillsPageView locale="ar" />;
}
