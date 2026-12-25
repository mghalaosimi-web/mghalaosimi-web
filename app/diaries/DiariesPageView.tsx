import type { Metadata } from 'next';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import DiariesExperience from './DiariesExperience';
import StoryRail from './StoryRail';
import { listPublicDiaries } from '../../lib/public-data/articles.server';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';

export function generateDiariesMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Daily Diaries & Stories' : 'اليوميات والقصص';
  const description = en
    ? 'Personal updates, learning notes, and project milestones from Mohammed Ghaleb Alaosimi.'
    : 'يوميات محمد غالب العصيمي: تحديثات شخصية وملاحظات تعلّم ومحطات تطوير المشاريع.';
  return {
    title,
    description,
    alternates: localizedAlternates('/diaries', locale),
    ...localizedSocialMetadata('/diaries', locale, title, description),
    robots: { index: true, follow: true },
  };
}

export default async function DiariesPageView({
  locale,
  searchParams,
}: {
  locale: 'ar' | 'en';
  searchParams?: Promise<{ view?: string }>;
}) {
  const en = locale === 'en';
  const [posts, params] = await Promise.all([
    listPublicDiaries(50),
    searchParams ?? Promise.resolve({} as { view?: string }),
  ]);
  const initialTab = params.view === 'reels' ? 'reels' : 'diaries';

  return (
    <main className="mghal-archive mghal-diaries-page" id="main" dir={en ? 'ltr' : 'rtl'}>
      <StoryRail en={en} posts={posts} />
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / PERSONAL JOURNAL</span>
        <h1>{en ? 'Daily Diaries' : 'يومياتي'}</h1>
        <p>
          {en
            ? 'A public journal of learning, building, and documenting meaningful milestones.'
            : 'مساحة عامة لتوثيق التعلّم والعمل ومحطات التطوير والمشاريع.'}
        </p>
      </header>
      <DiariesExperience posts={posts} en={en} hideStories initialTab={initialTab} />
      <SiteEditorialDepth section="diaries" locale={locale} />
    </main>
  );
}
