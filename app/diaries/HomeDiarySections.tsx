import { listPublicDiaries } from "../../lib/public-data/articles.server";
import DiariesExperience, { type DailyPost } from "./DiariesExperience";
import StoryRail from "./StoryRail";

type Locale = "ar" | "en";

export default async function HomeDiarySections({ locale }: { locale: Locale }) {
  const posts = (await listPublicDiaries(50)) as DailyPost[];
  const en = locale === "en";

  return (
    <>
      <StoryRail posts={posts} en={en} />
      <DiariesExperience posts={posts} compact en={en} hideStories />
    </>
  );
}

export function HomeDiarySectionsFallback({ locale }: { locale: Locale }) {
  return (
    <div className="home-dynamic-loading" role="status" aria-live="polite" aria-busy="true">
      {locale === "en" ? "Loading recent updates…" : "جارٍ تحميل آخر التحديثات…"}
    </div>
  );
}
