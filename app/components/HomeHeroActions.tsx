"use client";

import { useState } from "react";
import {
  Contact,
  FileDown,
  Github,
  Share2,
  UserRound,
} from "lucide-react";

type HomeHeroActionsProps = {
  locale: "ar" | "en";
};

export default function HomeHeroActions({ locale }: HomeHeroActionsProps) {
  const en = locale === "en";
  const [shareStatus, setShareStatus] = useState("");

  async function handleShare() {
    const shareData = {
      title: "Mohammed Ghaleb Alaosimi | M.GH.AL",
      text: en
        ? "Software Engineer · Full-Stack Developer · Founder of M.GH.AL"
        : "مهندس برمجيات · مطوّر Full-Stack · مؤسس M.GH.AL",
      url: window.location.href,
    };

    try {
      if (typeof navigator.share === "function") {
        await navigator.share(shareData);
        setShareStatus(en ? "Profile shared." : "تمت مشاركة الملف.");
        return;
      }

      await navigator.clipboard.writeText(shareData.url);
      setShareStatus(en ? "Profile link copied." : "تم نسخ رابط الملف.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareStatus(
        en
          ? "Sharing is unavailable in this browser."
          : "المشاركة غير متاحة في هذا المتصفح."
      );
    }
  }

  const labels = en
    ? {
        interactive: "Interactive CV",
        contact: "Contact Card",
        pdf: "Download CV PDF",
        github: "GitHub",
        share: "Share Profile",
      }
    : {
        interactive: "السيرة الذاتية التفاعلية",
        contact: "بطاقة الاتصال",
        pdf: "تنزيل السيرة الذاتية PDF",
        github: "GitHub",
        share: "مشاركة الملف",
      };

  return (
    <div className="hv-action-grid" aria-label={en ? "Profile actions" : "إجراءات الملف الشخصي"}>
      <a
        className="hv-action hv-action-primary"
        href={en ? "/en/cv" : "/cv"}
      >
        <UserRound size={18} aria-hidden="true" />
        <span>{labels.interactive}</span>
      </a>

      <a className="hv-action hv-action-secondary" href="/mghal-contact.vcf" download>
        <Contact size={17} aria-hidden="true" />
        <span>{labels.contact}</span>
      </a>

      <a
        className="hv-action hv-action-secondary"
        href={en ? "/en/resume.html" : "/resume.html"}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FileDown size={17} aria-hidden="true" />
        <span>{labels.pdf}</span>
      </a>

      <a
        className="hv-action hv-action-glass"
        href="https://github.com/mghalaosimi-web"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Github size={17} aria-hidden="true" />
        <span>{labels.github}</span>
      </a>

      <button
        className="hv-action hv-action-glass"
        type="button"
        onClick={handleShare}
      >
        <Share2 size={17} aria-hidden="true" />
        <span>{labels.share}</span>
      </button>

      <span className="hv-share-status" role="status" aria-live="polite">
        {shareStatus}
      </span>
    </div>
  );
}
