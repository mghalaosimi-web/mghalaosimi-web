"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, Heart, Share2 } from "lucide-react";
import StoryViewer, { type StoryViewerItem } from "../components/StoryViewer";

export type DailyPost = {
  id: string; slug: string; title: string; body: string;
  tag: "يوميات" | "تطوير" | "مشاريع"; location: string | null;
  imageUrl: string | null; isStory: boolean; likesCount: number; createdAt: string;
};
type Props = { posts: DailyPost[]; en?: boolean; compact?: boolean };
const fallbackDiaryImage = "/profile-gallery/mghal-reading-portrait-2026.jpg";
const savedKey = "mghal:diary-saves:v1";
const likedKey = "mghal:diary-likes:v1";

function readSet(key: string): Set<string> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []);
  } catch { return new Set(); }
}
function writeSet(key: string, values: Set<string>) {
  try { localStorage.setItem(key, JSON.stringify([...values])); } catch { /* Storage can be unavailable. */ }
}
function formatDate(value: string, en: boolean) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(en ? "en" : "ar", { dateStyle: "medium" }).format(date);
}

export default function DiariesExperience({ posts, en = false, compact = false }: Props) {
  const [filter, setFilter] = useState<"all" | DailyPost["tag"]>("all");
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyOpen, setStoryOpen] = useState(false);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  useEffect(() => { setLiked(readSet(likedKey)); setSaved(readSet(savedKey)); }, []);

  const visiblePosts = useMemo(() => filter === "all" ? posts : posts.filter((post) => post.tag === filter), [filter, posts]);
  const diaryStories: StoryViewerItem[] = posts.filter((post) => post.isStory).map((post) => ({
    id: \`diary-\${post.id}\`, src: post.imageUrl || fallbackDiaryImage,
    titleAr: post.title, titleEn: post.title, altAr: post.body.slice(0, 180), altEn: post.body.slice(0, 180),
  }));
  const storyItems: StoryViewerItem[] = [
    ...(diaryStories.length ? diaryStories : [{
      id: "story-diaries", src: fallbackDiaryImage, titleAr: "يومياتي", titleEn: "My diaries",
      altAr: "مساحة اليوميات والتحديثات الشخصية لمحمد غالب العصيمي.",
      altEn: "Personal diary updates by Mohammed Ghaleb Alaosimi.",
    }]),
    { id: "story-credentials", src: "/profile-gallery/mghal-professional-poster-01.png", titleAr: "الشهادات", titleEn: "Credentials", altAr: "أرشيف الشهادات والاعتمادات المهنية.", altEn: "Professional credentials and certificates archive." },
    { id: "story-photos", src: "/profile-gallery/mghal-cultural-portrait-2026.png", titleAr: "الصور", titleEn: "Photos", altAr: "معرض الصور الشخصية والهوية البصرية.", altEn: "Personal photos and visual identity gallery." },
    { id: "story-waynah", src: "/assets/projects/waynah.svg", titleAr: "وَيْنَه؟", titleEn: "WAYNAH?", altAr: "مشروع وَيْنَه؟ للدليل المحلي والاكتشاف داخل اليمن.", altEn: "WAYNAH? local discovery and guide project for Yemen." },
  ];
  const credentialsStart = Math.max(1, diaryStories.length);
  const storyCategories = [
    { id: "diaries", label: en ? "My diaries" : "يومياتي", src: diaryStories[0]?.src || fallbackDiaryImage, index: 0 },
    { id: "credentials", label: en ? "Credentials" : "الشهادات", src: "/profile-gallery/mghal-professional-poster-01.png", index: credentialsStart },
    { id: "photos", label: en ? "Photos" : "الصور", src: "/profile-gallery/mghal-cultural-portrait-2026.png", index: credentialsStart + 1 },
    { id: "waynah", label: "وَيْنَه؟", src: "/assets/projects/waynah.svg", index: credentialsStart + 2 },
  ];

  async function likePost(post: DailyPost) {
    if (liked.has(post.id)) return;
    const next = new Set(liked); next.add(post.id); setLiked(next); writeSet(likedKey, next);
    setFeedback((current) => ({ ...current, [post.id]: "" }));
    try {
      const response = await fetch(\`/api/diaries/\${encodeURIComponent(post.id)}/like\`, { method: "POST", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success !== true) throw new Error(data.error?.message || "تعذر تسجيل الإعجاب");
      setCounts((current) => ({ ...current, [post.id]: Number(data.likesCount) }));
    } catch (error) {
      const rollback = new Set(next); rollback.delete(post.id); setLiked(rollback); writeSet(likedKey, rollback);
      setFeedback((current) => ({ ...current, [post.id]: error instanceof Error ? error.message : "تعذر تسجيل الإعجاب" }));
    }
  }
  function toggleSave(id: string) {
    const next = new Set(saved); next.has(id) ? next.delete(id) : next.add(id); setSaved(next); writeSet(savedKey, next);
  }
  async function sharePost(post: DailyPost) {
    const url = \`\${window.location.origin}/diaries#\${encodeURIComponent(post.slug)}\`;
    try {
      if (navigator.share) await navigator.share({ title: post.title, text: post.body.slice(0, 180), url });
      else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
      else throw new Error(en ? "Sharing is unavailable" : "المشاركة غير متاحة");
      setFeedback((current) => ({ ...current, [post.id]: en ? "Link ready to share." : "تم تجهيز رابط المشاركة." }));
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setFeedback((current) => ({ ...current, [post.id]: error instanceof Error ? error.message : (en ? "Could not share." : "تعذرت المشاركة.") }));
    }
  }

  return (
    <section className={\`mghal-diaries \${compact ? "mghal-diaries-compact" : ""}\`} aria-label={en ? "Daily posts and stories" : "اليوميات والقصص"}>
      <div className="mghal-diaries-heading">
        <div><span className="mghal-diaries-kicker">M.GH.AL / DAILY JOURNAL</span>
          <h2>{en ? "Notes from the journey" : "من يومياتي ومسيرتي"}</h2>
          <p>{en ? "Short updates, learning notes, and project milestones." : "تحديثات قصيرة، وملاحظات تعلّم، ومحطات من تطوير المشاريع."}</p>
        </div>
        {compact && <a href="/diaries">{en ? "All diaries ↗" : "كل اليوميات ←"}</a>}
      </div>
      <div className="mghal-diary-stories" aria-label={en ? "Story categories" : "تصنيفات القصص"}>
        {storyCategories.map((story) => <button type="button" className="mghal-diary-story" key={story.id} onClick={() => { setStoryIndex(story.index); setStoryOpen(true); }}>
          <span className="mghal-diary-story-ring"><Image src={story.src} alt="" width={68} height={68} unoptimized/></span><span>{story.label}</span>
        </button>)}
      </div>
      {!compact && <div className="mghal-diary-filters" role="group" aria-label={en ? "Filter diaries" : "تصفية اليوميات"}>
        {[
          { value: "all" as const, ar: "الكل", en: "All" },
          { value: "يوميات" as const, ar: "يوميات", en: "Diaries" },
          { value: "تطوير" as const, ar: "تطوير", en: "Development" },
          { value: "مشاريع" as const, ar: "مشاريع", en: "Projects" },
        ].map((item) => <button type="button" key={item.value} className={filter === item.value ? "is-active" : ""} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{en ? item.en : item.ar}</button>)}
      </div>}
      {visiblePosts.length ? <div className="mghal-diary-grid">
        {visiblePosts.map((post) => {
          const isLiked = liked.has(post.id), isSaved = saved.has(post.id);
          return <article className="mghal-diary-card" id={post.slug} key={post.id}>
            {post.imageUrl && <div className="mghal-diary-card-image"><Image src={post.imageUrl} alt={post.title} fill sizes={compact ? "(max-width:640px) 90vw, 33vw" : "(max-width:640px) 90vw, 50vw"} unoptimized/></div>}
            <div className="mghal-diary-card-meta"><span>{post.tag}</span>{post.location && <span>{post.location}</span>}<time dateTime={post.createdAt}>{formatDate(post.createdAt, en)}</time></div>
            <h3>{post.title}</h3><p className="mghal-diary-body">{post.body}</p>
            <div className="mghal-diary-card-actions">
              <button type="button" onClick={() => likePost(post)} aria-pressed={isLiked} disabled={isLiked}><Heart size={16} fill={isLiked ? "currentColor" : "none"}/> {en ? "Like" : "إعجاب"} <strong>{counts[post.id] ?? post.likesCount}</strong></button>
              <button type="button" onClick={() => toggleSave(post.id)} aria-pressed={isSaved}><Bookmark size={16} fill={isSaved ? "currentColor" : "none"}/> {en ? (isSaved ? "Saved" : "Save") : (isSaved ? "محفوظة" : "حفظ")}</button>
              <button type="button" onClick={() => sharePost(post)}><Share2 size={16}/>{en ? "Share" : "مشاركة"}</button>
            </div>
            {feedback[post.id] && <small className="mghal-diary-feedback" role="status">{feedback[post.id]}</small>}
          </article>;
        })}
      </div> : <div className="mghal-diary-empty">{en ? "No diary posts have been published yet." : "لم تُنشر يوميات بعد. ستظهر التحديثات هنا عند نشرها."}</div>}
      {storyOpen && <StoryViewer items={storyItems} startIndex={storyIndex} onClose={() => setStoryOpen(false)} en={en}/>}
    </section>
  );
}
