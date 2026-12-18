import {canonicalIdentity} from '../../lib/identity';
import SiteEditorialDepth from "../components/SiteEditorialDepth";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import DiariesExperience from "./DiariesExperience";
import StoryRail from "./StoryRail";
import { getDailyPosts } from "../../lib/mghal-api-runtime.mjs";
import { localizedAlternates, localizedSocialMetadata } from "../../lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? "Daily Diaries & Stories" : "اليوميات والقصص";
  const description = en
    ? `Personal updates, learning notes, and project milestones from ${canonicalIdentity.names.en}.`
    : `يوميات ${canonicalIdentity.names.arCommon}: تحديثات شخصية وملاحظات تعلّم ومحطات تطوير المشاريع.`;
  return {
    title, description,
    alternates: localizedAlternates("/diaries", en ? "en" : "ar"),
    ...localizedSocialMetadata("/diaries", en ? "en" : "ar", title, description),
    robots: { index: true, follow: true },
  };
}

export default async function DiariesPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const posts = await getDailyPosts(50);
  const params = await searchParams;
  const initialTab = params.view === "reels" ? "reels" : "diaries";
  return <main className="mghal-archive mghal-diaries-page" id="main">
    <StoryRail en={en} posts={posts}/>
    <header className="mghal-archive-hero">
      <span className="mghal-eyebrow">M.GH.AL / PERSONAL JOURNAL</span>
      <h1>{en ? "Daily Diaries" : "يومياتي"}</h1>
      <p>{en ? "A public journal of learning, building, and documenting meaningful milestones." : "مساحة عامة لتوثيق التعلّم والعمل ومحطات التطوير والمشاريع."}</p>
    </header>
    <DiariesExperience posts={posts} en={en} hideStories initialTab={initialTab}/>
  
    <SiteEditorialDepth section="diaries" locale={en?'en':'ar'}/>
</main>;
}
