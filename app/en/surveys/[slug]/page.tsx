import type { Metadata } from 'next';
import SurveyDetailView, { generateSurveyDetailMetadata } from '../../../surveys/SurveyDetailView';

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata(props: Props): Promise<Metadata> {
  return generateSurveyDetailMetadata(props, 'en');
}
export default async function EnglishSurveyDetailPage(props: Props) {
  return SurveyDetailView({ ...props, locale: 'en' });
}
