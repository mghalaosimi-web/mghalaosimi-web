import type { Metadata } from "next";
import { cookies } from "next/headers";
import TimelineExperience, { type TimelineItem } from "./TimelineExperience";
import { getUnifiedFeed } from "../../lib/mghal-api-runtime.mjs";
import { localizedAlternates, localizedSocialMetadata } from "../../lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const title = en ? "Unified Timeline" : "الموجز الزمني الموحد";
  const description = en
    ? "A chronological archive of published personal, project, academic, and professional records."
    : "أرشيف زمني يجمع السجلات الشخصية والمشاريع والإنجازات والشهادات المنشورة.";
  return {
    title: `${title} | M.GH.AL`,
    description,
    alternates: localizedAlternates("/timeline", locale),
    ...localizedSocialMetadata("/timeline", locale, title, description),
  };
}

export default async function TimelinePage() {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const locale = en ? "en" : "ar";
  const items = await getUnifiedFeed(locale, 100) as TimelineItem[];

  return (
    <main className="mghal-archive mghal-timeline-page" dir={en ? "ltr" : "rtl"} id="main">
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / UNIFIED ARCHIVE</span>
        <h1>{en ? "Unified Timeline" : "الموجز الزمني الموحد"}</h1>
        <p>{en ? "One chronological view of real records from across the platform. Every item links to its original archive or detail page." : "عرض زمني واحد للسجلات الحقيقية من مختلف أقسام المنظومة، مع رابط إلى الأرشيف أو الصفحة الأصلية لكل سجل."}</p>
      </header>
      <TimelineExperience items={items} en={en} />
    </main>
  );
}
