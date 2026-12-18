"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export type TimelineItem = {
  id: string;
  sourceId: string;
  slug: string | null;
  type: "diary" | "article" | "project" | "achievement" | "credential" | "education";
  domain: "personal" | "publishing" | "projects" | "achievements" | "credentials" | "academic";
  title: string;
  excerpt: string;
  imageUrl: string | null;
  publishedAt: string;
  url: string;
  status: string | null;
};

type Props = { items: TimelineItem[]; en?: boolean };

const domainOrder = ["all", "personal", "publishing", "projects", "achievements", "credentials", "academic"] as const;

export default function TimelineExperience({ items, en = false }: Props) {
  const [domain, setDomain] = useState<(typeof domainOrder)[number]>("all");
  const [year, setYear] = useState("all");

  const years = useMemo(() => {
    const values = new Set(items.map((item) => new Date(item.publishedAt).getFullYear()).filter(Number.isFinite));
    return [...values].sort((a, b) => b - a).map(String);
  }, [items]);

  const visible = useMemo(() => items.filter((item) => {
    const itemYear = String(new Date(item.publishedAt).getFullYear());
    return (domain === "all" || item.domain === domain) && (year === "all" || itemYear === year);
  }), [items, domain, year]);

  const label = (value: string) => {
    const labels: Record<string, [string, string]> = {
      all: ["الكل", "All"],
      personal: ["الحياة الشخصية", "Personal"],
      publishing: ["المنشورات", "Publishing"],
      projects: ["المشاريع", "Projects"],
      achievements: ["الإنجازات", "Achievements"],
      credentials: ["الشهادات", "Credentials"],
      academic: ["الأكاديمي", "Academic"],
      diary: ["يومية", "Diary"],
      article: ["مقال", "Article"],
      project: ["مشروع", "Project"],
      achievement: ["إنجاز", "Achievement"],
      credential: ["شهادة", "Credential"],
      education: ["تعليم", "Education"],
    };
    return labels[value]?.[en ? 1 : 0] || value;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(en ? "en" : "ar", { dateStyle: "medium", timeZone: "UTC" }).format(date);
  };

  return (
    <section className="mghal-timeline-experience" aria-label={en ? "Unified timeline" : "الموجز الزمني الموحد"}>
      <div className="mghal-timeline-filters" role="group" aria-label={en ? "Filter timeline by domain" : "تصفية الموجز حسب المجال"}>
        {domainOrder.map((value) => (
          <button key={value} type="button" onClick={() => setDomain(value)} aria-pressed={domain === value}>
            {label(value)}
          </button>
        ))}
        <label className="mghal-timeline-year">
          <span>{en ? "Year" : "السنة"}</span>
          <select value={year} onChange={(event) => setYear(event.target.value)}>
            <option value="all">{en ? "All years" : "كل السنوات"}</option>
            {years.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      </div>

      {visible.length ? (
        <div className="mghal-timeline-list">
          {visible.map((item) => (
            <article className="mghal-timeline-card" key={item.id}>
              <div className="mghal-timeline-card-copy">
                <div className="mghal-timeline-meta">
                  <span>{label(item.type)}</span>
                  <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
                  {item.status && <span>{item.status}</span>}
                </div>
                <h2 dir="auto"><Link href={item.url}>{item.title}</Link></h2>
                {item.excerpt && <p dir="auto">{item.excerpt.slice(0, 280)}{item.excerpt.length > 280 ? "…" : ""}</p>}
                <Link className="mghal-timeline-open" href={item.url}>{en ? "Open record" : "فتح السجل"} ↗</Link>
              </div>
              {item.imageUrl && (
                <Link className="mghal-timeline-media" href={item.url} aria-label={item.title}>
                  <Image src={item.imageUrl} alt="" fill sizes="(max-width: 700px) 100vw, 280px" unoptimized />
                </Link>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="mghal-timeline-empty" aria-live="polite">
          <h2>{en ? "No records match these filters" : "لا توجد سجلات تطابق عوامل التصفية"}</h2>
          <p>{en ? "The timeline shows only records saved in the platform." : "يعرض الموجز السجلات المحفوظة فعلياً في المنظومة فقط."}</p>
          {(domain !== "all" || year !== "all") && (
            <button type="button" onClick={() => { setDomain("all"); setYear("all"); }}>
              {en ? "Clear filters" : "مسح التصفية"}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
