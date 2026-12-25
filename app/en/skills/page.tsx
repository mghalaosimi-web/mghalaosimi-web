import type { Metadata } from 'next';
import SkillsPageView, { generateSkillsMetadata } from '../../skills/SkillsPageView';

export const metadata: Metadata = generateSkillsMetadata('en');

export default function EnglishPage() {
  return <SkillsPageView locale="en" />;
}
