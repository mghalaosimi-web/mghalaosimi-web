"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Award, Bookmark, ExternalLink, Heart, Layers3 } from "lucide-react";
import { certificatePageEntries } from "../../lib/certificate-pages-data";

type Provider = "Cisco" | "Edraak" | "OpenJS" | "EMC";
type Filter = "all" | Provider;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "Cisco", label: "Cisco" },
  { id: "Edraak", label: "Edraak" },
  { id: "OpenJS", label: "OpenJS" },
  { id: "EMC", label: "EMC Shiraa" },
];
const providerLabel: Record<Provider, string> = {
  Cisco: "Cisco Networking Academy",
  Edraak: "Edraak",
  OpenJS: "OpenJS Foundation",
  EMC: "EMC Shiraa",
};
const providerMark: Record<Provider, string> = {
  Cisco: "C",
  Edraak: "إ",
  OpenJS: "JS",
  EMC: "EMC",
};
const providerClass: Record<Provider, string> = {
  Cisco: "cisco",
  Edraak: "edraak",
  OpenJS: "openjs",
  EMC: "emc",
};
const storyProviders: Provider[] = ["Cisco", "Edraak", "OpenJS", "EMC"];
const fallbackVerify: Record<Provider, string> = {
  Cisco: "https://www.credly.com/users/mohammed-ghaleb-al-aosimi",
  Edraak: "https://programs.edraak.org/",
  OpenJS: "https://openjsf.org/",
  EMC: "https://forms.edumc.nl/",
};

export default function CertificateArchive() {
  const [filter, setFilter] = useState<Filter>("all");
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const visible = useMemo(
    () => certificatePageEntries.filter((entry) => filter === "all" || entry.provider === filter),
    [filter],
  );
  return (
    <main className="certificate-archive" id="main">
      <header className="certificate-archive-hero">
        <div className="certificate-archive-kicker"><Award size={15} /> M.GH.AL / CREDENTIAL ARCHIVE</div>
        <h1>الشهادات والاعتمادات</h1>
        <p>سجل موثق يضم 26 شهادة واعتماداً من الجهات التعليمية والمهنية، مع صفحات مستقلة لكل اعتماد وروابط المصدر المتاحة.</p>
        <div className="certificate-archive-count"><strong>26</strong><span>شهادة واعتماداً مسجلاً</span></div>
      </header>

      <section className="certificate-story-section" aria-label="عرض الشهادات كقصص">
        <div className="certificate-section-heading">
          <div><span>EXPLORE BY ISSUER</span><h2>عرض الشهادات كقصص</h2></div>
          <Layers3 size={19} aria-hidden="true" />
        </div>
        <div className="certificate-story-rail">
          {storyProviders.map((provider) => (
            <button className={`certificate-story-chip ${providerClass[provider]}`} key={provider}
              onClick={() => setFilter(provider)} aria-pressed={filter === provider}>
              <span className="certificate-story-ring"><span>{providerMark[provider]}</span></span>
              <b>{provider === "EMC" ? "EMC Shiraa" : provider}</b>
            </button>
          ))}
        </div>
      </section>

      <section className="certificate-list-section" aria-label="قائمة الشهادات">
        <div className="certificate-filter-row" role="group" aria-label="تصفية حسب الجهة">
          {filters.map((item) => (
            <button type="button" key={item.id} onClick={() => setFilter(item.id)}
              className={filter === item.id ? "is-active" : ""} aria-pressed={filter === item.id}>
              {item.label}
            </button>
          ))}
          <span className="certificate-result-count">{visible.length} / 26</span>
        </div>
        <div className="certificate-compact-grid">
          {visible.map((entry) => {
            const provider = entry.provider as Provider;
            const isLiked = liked.includes(entry.slug);
            const isSaved = saved.includes(entry.slug);
            return (
              <article className="certificate-compact-card" key={entry.slug}>
                <div className={`certificate-mini-badge ${providerClass[provider]}`} aria-label={`شارة ${provider}`}>
                  <span>{providerMark[provider]}</span><small>VERIFIED</small>
                </div>
                <div className="certificate-card-copy">
                  <h3 title={entry.name}>{entry.name}</h3>
                  <p>{providerLabel[provider]} <span>·</span> {entry.date}</p>
                  <div className="certificate-card-actions">
                    <Link className="certificate-detail-link" href={`/certificates/${entry.slug}`}>التفاصيل</Link>
                    <a className="certificate-verify-link" href={entry.verification || fallbackVerify[provider]}
                      target="_blank" rel="noopener noreferrer">تحقق <ExternalLink size={12} /></a>
                    <button type="button" className={isLiked ? "is-active" : ""} aria-label={isLiked ? "إزالة الإعجاب" : "إعجاب"}
                      aria-pressed={isLiked} onClick={() => setLiked((current) => isLiked ? current.filter((id) => id !== entry.slug) : [...current, entry.slug])}>
                      <Heart size={15} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                    <button type="button" className={isSaved ? "is-active" : ""} aria-label={isSaved ? "إزالة الحفظ" : "حفظ"}
                      aria-pressed={isSaved} onClick={() => setSaved((current) => isSaved ? current.filter((id) => id !== entry.slug) : [...current, entry.slug])}>
                      <Bookmark size={15} fill={isSaved ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
