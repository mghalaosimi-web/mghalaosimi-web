"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Award, BadgeCheck, BookOpen, CalendarDays, Check, Copy, ExternalLink,
  FileBadge, FileDown, Globe2, GraduationCap, IdCard, QrCode,
  ShieldCheck, Sparkles, ZoomIn, X
} from "lucide-react";
import type { CertificatePageEntry } from "../../lib/certificate-pages-data";

type Props = { entry: CertificatePageEntry; en: boolean; backHref: string };

const ISSUERS = {
  Cisco: { ar: "Cisco Networking Academy", en: "Cisco Networking Academy", site: "https://www.netacad.com/", mark: "C" },
  Edraak: { ar: "إدراك", en: "Edraak", site: "https://www.edraak.org/", mark: "إ" },
  OpenJS: { ar: "OpenJS Foundation · The Linux Foundation", en: "OpenJS Foundation · The Linux Foundation", site: "https://openjsf.org/", mark: "JS" },
  EMC: { ar: "Master EMC · برنامج شِراع 2026", en: "Master EMC · Shiraa 2026", site: null, mark: "EMC" },
} as const;

function categoryForTag(tag: string, en: boolean) {
  const value = tag.toLowerCase();
  if (/security|cyber|threat|endpoint|access|defense/.test(value)) return en ? "Security" : "الأمن والحماية";
  if (/network|ip address|protocol|connectivity/.test(value)) return en ? "Networking" : "الشبكات";
  if (/cloud/.test(value)) return en ? "Cloud" : "الحوسبة السحابية";
  if (/python|program|javascript|node|software|data science/.test(value)) return en ? "Programming & Data" : "البرمجة والبيانات";
  if (/design|ux|ui|user|interaction|research|visual/.test(value)) return en ? "Design & UX" : "التصميم وتجربة المستخدم";
  if (/support|hardware|operating system|troubleshoot|upgrade/.test(value)) return en ? "IT Operations" : "تشغيل تقنية المعلومات";
  if (/artificial intelligence|ai agent|automation|machine learning/.test(value)) return en ? "Artificial Intelligence" : "الذكاء الاصطناعي";
  if (/communication|english|customer/.test(value)) return en ? "Professional Skills" : "المهارات المهنية";
  if (/risk|entrepreneur/.test(value)) return en ? "Project & Business" : "المشاريع والأعمال";
  return en ? "Related domain" : "مجال مرتبط";
}

function assetUrl(value: string | null | undefined) {
  if (!value) return null;
  if (/^https?:\/\//i.test(value) || value.startsWith("/")) return value;
  return "/assets/certificates/" + value.replace(/^\/+/, "");
}

function Field({ label, value, dir }: { label: string; value?: string | null; dir?: "ltr" | "rtl" }) {
  if (!value) return null;
  return <div className="cd-field"><dt>{label}</dt><dd dir={dir}>{value}</dd></div>;
}

export default function CredentialDetailClient({ entry, en, backHref }: Props) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copied, setCopied] = useState<"id" | "url" | null>(null);
  const zoomTriggerRef = useRef<HTMLButtonElement>(null);
  const zoomCloseRef = useRef<HTMLButtonElement>(null);
  const text = (ar: string, english: string) => en ? english : ar;
  const issuer = ISSUERS[entry.provider];
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const preview = assetUrl(entry.preview);
  const file = assetUrl(entry.file);
  const badge = assetUrl(entry.badgeImage);
  const tags = en ? entry.tagsEn : entry.tags;
  const badgeSkills = en ? entry.badgeSkills : (entry.badgeSkillsAr ?? entry.badgeSkills);
  const officialId = entry.provider === "OpenJS" ? null : entry.referenceId;
  const isArchiveReference = entry.provider === "OpenJS" && Boolean(entry.referenceId);
  const verificationUrl = entry.verification || null;
  const credentialUrl = `https://mghalaosimi-web.vercel.app${en ? "/en" : ""}/credentials/${entry.slug}`;
  const credentialType = entry.provider === "EMC"
    ? text("ورشة تدريبية", "Training workshop")
    : entry.name.toLowerCase().includes("career path")
      ? text("مسار تعلّم مهني", "Career learning path")
      : entry.provider === "OpenJS"
        ? text("اعتماد مهني", "Professional credential")
        : text("شهادة إتمام تعليمية", "Learning completion certificate");
  const status = text("صادرة", "Issued");
  const verificationStatus = verificationUrl
    ? text("رابط تحقق رسمي مسجل — لم يُعرض كتوثيق مؤكد تلقائيًا", "Official verification URL recorded — not automatically marked as verified")
    : text("لا يتوفر رابط تحقق فردي في سجل المصدر", "No individual verification URL in the source record");
  useEffect(() => {
    if (!zoomOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    zoomCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      zoomTriggerRef.current?.focus();
    };
  }, [zoomOpen]);

  const copyValue = async (kind: "id" | "url", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };
  const copyIdLabel = copied === "id" ? text("تم النسخ", "Copied") : text("نسخ معرّف الاعتماد", "Copy credential ID");
  const copyUrlLabel = copied === "url" ? text("تم النسخ", "Copied") : text("نسخ رابط التحقق", "Copy verification URL");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: title,
    description,
    credentialCategory: entry.provider,
    recognizedBy: { "@type": "Organization", name: en ? issuer.en : issuer.ar },
    url: credentialUrl,
    ...(entry.referenceId ? { identifier: entry.referenceId } : {}),
    ...(verificationUrl ? { sameAs: verificationUrl } : {}),
  };

  return (
    <main className="content-page credential-detail-page cd-page" dir={en ? "ltr" : "rtl"} id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

      <header className="cd-header">
        <div className="cd-header-copy">
          <div className="cd-eyebrow"><FileBadge size={15}/> M.GH.AL / {text("ملف الاعتماد", "CREDENTIAL PROFILE")}</div>
          <div className="cd-title-row"><h1>{title}</h1><span className="cd-status"><BadgeCheck size={14}/>{status}</span></div>
          <p>{description}</p>
          <div className="cd-issuer-line">
            <span className={"cd-issuer-logo cd-issuer-" + entry.provider.toLowerCase()} aria-hidden="true">{issuer.mark}</span>
            {badge && <Image src={badge} alt={text("شارة الاعتماد الرقمية", "Digital credential badge")} width={48} height={48} unoptimized className="cd-badge-logo"/>}
            <div><span>{text("الجهة المانحة", "ISSUING ORGANIZATION")}</span><strong>{en ? issuer.en : issuer.ar}</strong>{badge && <small className="cd-badge-caption">{text("شارة رقمية منفصلة", "Separate digital badge")}</small>}</div>
          </div>
          <div className="cd-header-meta">
            <span><CalendarDays size={14}/>{en ? entry.dateEn : entry.date}</span>
            <span><FileBadge size={14}/>{credentialType}</span>
            <span className={verificationUrl ? "is-available" : ""}><ShieldCheck size={14}/>{verificationUrl ? text("رابط تحقق متاح", "Verification link available") : text("لا يوجد تحقق فردي", "No individual verification")}</span>
          </div>
        </div>
      </header>

      <div className="cd-main-grid">
        <div className="cd-primary-column">
          <section className="cd-panel cd-showcase" aria-labelledby="cd-showcase-title">
            <div className="cd-section-head"><div><span>01 / ORIGINAL</span><h2 id="cd-showcase-title">{text("الوثيقة الأصلية", "Original certificate")}</h2></div><span>{text("عرض مستقل دون دمج", "Individual document view")}</span></div>
            {preview ? <button ref={zoomTriggerRef} type="button" className="cd-document-frame" onClick={() => setZoomOpen(true)} aria-label={text("تكبير صورة الشهادة", "Enlarge certificate image")}>
              <Image src={preview} alt={text("صورة الشهادة الأصلية", "Original certificate image")} width={1800} height={1273} unoptimized={preview.startsWith("http")} priority/>
              <span className="cd-zoom-hint"><ZoomIn size={15}/>{text("تكبير وعرض موسع", "Zoom and expand")}</span>
            </button> : <div className="cd-empty-document"><FileBadge size={34}/><p>{text("لا توجد صورة أصلية مسجلة لهذا الاعتماد.", "No original certificate image is recorded for this credential.")}</p></div>}
            <div className="cd-actions">
              {preview && <a className="cd-action-primary" href={preview} target="_blank" rel="noopener noreferrer"><ZoomIn size={16}/>{text("عرض الشهادة الأصلية", "View original certificate")}<ExternalLink size={13}/></a>}
              {file && <a href={file} target="_blank" rel="noopener noreferrer"><FileDown size={16}/>{text("فتح / تنزيل ملف الشهادة", "Open / download certificate")}<ExternalLink size={13}/></a>}
              {verificationUrl && <a href={verificationUrl} target="_blank" rel="noopener noreferrer"><ShieldCheck size={16}/>{text("التحقق من الاعتماد", "Verify credential")}<ExternalLink size={13}/></a>}
              {entry.courseUrl && <a href={entry.courseUrl} target="_blank" rel="noopener noreferrer"><BookOpen size={16}/>{text("فتح صفحة الدورة", "Open course page")}<ExternalLink size={13}/></a>}
              {issuer.site && <a href={issuer.site} target="_blank" rel="noopener noreferrer"><Globe2 size={16}/>{text("زيارة الجهة المانحة", "Visit issuer")}<ExternalLink size={13}/></a>}
            </div>
          </section>

          <section className="cd-panel" aria-labelledby="cd-info-title">
            <div className="cd-section-head"><div><span>02 / CREDENTIAL DATA</span><h2 id="cd-info-title">{text("بيانات الاعتماد", "Credential information")}</h2></div><IdCard size={20}/></div>
            <dl className="cd-fields">
              <Field label={text("اسم الشهادة", "Certificate name")} value={title}/>
              <Field label={text("اسم المستفيد", "Recipient name")} value={text("محمد غالب العصيمي", "Mohammed Ghaleb Alaosimi")}/>
              <Field label={text("الجهة المانحة", "Issuing organization")} value={en ? issuer.en : issuer.ar}/>
              <Field label={text("نوع الاعتماد", "Credential type")} value={credentialType}/>
              <Field label={text("تاريخ الإصدار", "Issue date")} value={en ? entry.dateEn : entry.date}/>
              <Field label={text("حالة الاعتماد", "Credential status")} value={status}/>
              {officialId && <Field label={text("معرّف الشهادة", "Credential ID")} value={officialId} dir="ltr"/>}
              {isArchiveReference && <Field label={text("مرجع الأرشيف (ليس رقم شهادة رسميًا)", "Archive reference (not an official credential ID)")} value={entry.referenceId} dir="ltr"/>}
              <Field label={text("رابط صفحة الاعتماد", "Credential page URL")} value={credentialUrl} dir="ltr"/>
              <Field label={text("رابط التحقق الرسمي", "Official verification URL")} value={verificationUrl} dir="ltr"/>
            </dl>
            <div className="cd-copy-actions">
              {officialId && <button type="button" onClick={() => copyValue("id", officialId)}><Copy size={15}/>{copyIdLabel}</button>}
              {verificationUrl && <button type="button" onClick={() => copyValue("url", verificationUrl)}><Copy size={15}/>{copyUrlLabel}</button>}
            </div>
            <p className="cd-integrity-note"><ShieldCheck size={15}/>{verificationStatus}</p>
          </section>

          {verificationUrl && <section className="cd-panel cd-qr-panel" aria-labelledby="cd-qr-title">
            <div className="cd-section-head"><div><span>03 / VERIFICATION</span><h2 id="cd-qr-title">{text("رمز الاستجابة السريعة", "QR verification")}</h2></div><QrCode size={20}/></div>
            <div className="cd-qr-content">
              <a className="cd-qr-image" href={verificationUrl} target="_blank" rel="noopener noreferrer" aria-label={text("فتح رابط التحقق الرسمي", "Open official verification URL")}>
                <img src={"https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=" + encodeURIComponent(verificationUrl)} alt={text("رمز QR لرابط التحقق الرسمي", "QR code for the official verification URL")} width="176" height="176" loading="lazy"/>
              </a>
              <div><strong>{text("يمثل الرمز رابط التحقق المسجل في المصدر", "This code encodes the verification URL recorded in the source")}</strong><a className="cd-verify-url" href={verificationUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{verificationUrl}</a><button type="button" onClick={() => copyValue("url", verificationUrl)}><Copy size={14}/>{copyUrlLabel}</button></div>
            </div>
            <p className="cd-integrity-note">{text("الرمز لا ينشئ اعتمادًا جديدًا؛ بل يفتح رابط التحقق الرسمي كما هو محفوظ في سجل الشهادة.", "The QR does not create a new credential; it points to the official verification URL stored in this record.")}</p>
          </section>}

          <section className="cd-panel" aria-labelledby="cd-coverage-title">
            <div className="cd-section-head"><div><span>04 / COVERAGE</span><h2 id="cd-coverage-title">{text("نطاق التغطية ومخرجات التعلّم", "Coverage & learning outcomes")}</h2></div><BookOpen size={20}/></div>
            <p className="cd-section-intro">{description}</p>
            <div className="cd-topic-list">{tags.map((tag) => <span key={tag}><Check size={13}/>{tag}</span>)}</div>
            {(en ? entry.learningOutcomesEn : entry.learningOutcomesAr)?.length ? <div className="cd-learning-outcomes"><h3>{text("المعارف والمهارات التعليمية المرتبطة بالورشة", "Workshop learning outcomes and skills")}</h3><ul>{(en ? entry.learningOutcomesEn : entry.learningOutcomesAr)?.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}
            {badgeSkills?.length ? <div className="cd-badge-skills"><h3>{entry.badgeSkillsSource === "credly-badge-page" ? text("المهارات المدرجة في صفحة الشارة على Credly", "Skills listed on the public Credly badge page") : text("المهارات المرتبطة بالشارة في سجل Credly", "Skills associated with this badge in the Credly profile record")}</h3><div className="cd-topic-list">{badgeSkills.map((skill) => <span key={skill}><Check size={13}/>{skill}</span>)}</div><p className="cd-subtle-note">{entry.badgeSkillsSource === "credly-badge-page" ? text("نُقلت هذه القائمة من قسم Skills الظاهر في صفحة الشارة العامة، وتُعرض منفصلة عن محفظة المهارات ذات الـ84 عنصرًا.", "These skills are transcribed from the Skills section visible on the public badge page and remain separate from the 84-item Skills Wallet.") : text("نُقلت هذه القائمة من سجل الشارات في Credly بتاريخ 17 ديسمبر 2026؛ ولم تظهر قائمة Skills مستقلة في صفحة الشارة العامة. وتبقى منفصلة عن محفظة المهارات ذات الـ84 عنصرًا.", "These skills are transcribed from the Credly badge profile record dated 17 Dec 2026; a separate Skills list was not visible on the public badge page. They remain separate from the 84-item Skills Wallet.")}</p></div> : null}
            <p className="cd-subtle-note">{text("المحاور أعلاه مستمدة من وصف الشهادة وتصنيفات سجلها، ولا تمثل قائمة تفصيلية بمنهج لم يُرفق مصدره.", "Topics above are derived from the credential description and its recorded tags; they are not presented as a detailed syllabus when no syllabus source is attached.")}</p>
          </section>
        </div>

        <aside className="cd-side-column">
          <section className="cd-panel cd-side-panel" aria-labelledby="cd-competencies-title">
            <div className="cd-section-head"><div><span>05 / COMPETENCIES</span><h2 id="cd-competencies-title">{text("الكفاءات المرتبطة", "Related competencies")}</h2></div><Sparkles size={19}/></div>
            <p className="cd-section-intro">{text("المعرفة والمفاهيم التي يشير إليها محتوى الاعتماد، دون تحويلها إلى ادعاء بخبرة عملية.", "Knowledge areas and concepts indicated by this credential, without implying proven hands-on experience.")}</p>
            <div className="cd-competency-list">
              {tags.map((tag) => <article key={tag}><span><BookOpen size={15}/></span><div><strong>{tag}</strong><small>{text("محور معرفي ضمن المجال المسجل", "Knowledge area within the recorded subject domain")}</small></div></article>)}
            </div>
          </section>

          <section className="cd-panel cd-side-panel" aria-labelledby="cd-skills-title">
            <div className="cd-section-head"><div><span>06 / SKILLS & DOMAINS</span><h2 id="cd-skills-title">{text("المهارات والمجالات", "Skills & domains")}</h2></div><GraduationCap size={20}/></div>
            <div className="cd-skill-list">{tags.map((tag) => <article key={tag}><strong>{tag}</strong><span>{categoryForTag(tag, en)}</span></article>)}</div>
            <p className="cd-subtle-note">{text("هذه وسوم مهارية مرتبطة بمحتوى الشهادة، وليست تقييمًا لمستوى الإتقان أو إثباتًا لممارسة مهنية.", "These are subject-related skill tags, not a proficiency rating or evidence of professional practice.")}</p>
          </section>

          <section className="cd-panel cd-side-panel" aria-labelledby="cd-additional-title">
            <div className="cd-section-head"><div><span>07 / ADDITIONAL</span><h2 id="cd-additional-title">{text("معلومات إضافية", "Additional information")}</h2></div><Award size={20}/></div>
            <dl className="cd-additional-fields">
              {entry.provider === "EMC" && <Field label={text("البرنامج التدريبي", "Training program")} value={entry.program || (en ? "Shiraa 2026" : "شِراع 2026")}/>}
              <Field label={text("المدرب", "Trainer")} value={entry.trainer || null}/>
              <Field label={text("درجة الورشة", "Workshop score")} value={entry.score !== undefined ? `${entry.score}/${entry.scoreMax ?? 20}` : null} dir="ltr"/>
              <Field label={text("تاريخ العرض في المنصة", "Platform display date")} value={en ? entry.platformDateEn : entry.platformDate}/>
              <Field label={text("الفريق", "Team")} value={entry.teamName || null}/>
              <Field label={text("المشروع", "Project")} value={entry.projectName || null}/>
              <Field label={text("رقم المشروع", "Project number")} value={entry.projectId || null} dir="ltr"/>
              <Field label={text("نقاط الفريق", "Team points")} value={entry.teamPoints?.toString() || null} dir="ltr"/>
              <Field label={text("ترتيب الفريق داخل المساحة", "Team space rank")} value={entry.teamRank?.toString() || null} dir="ltr"/>
              <Field label={text("ترتيب المشروع العام", "Project overall rank")} value={entry.projectRank && entry.projectTotal ? `${entry.projectRank}/${entry.projectTotal}` : null} dir="ltr"/>
              <Field label={text("التسليمات", "Submissions")} value={entry.submissions || null} dir="ltr"/>
              <Field label={text("صفحة الدورة", "Course page")} value={entry.courseUrl || null} dir="ltr"/>
              <Field label={text("مرجع المصدر", "Source reference")} value={entry.referenceId || null} dir="ltr"/>
            </dl>
            <p className="cd-subtle-note">{entry.assessmentNote || text("لم تُضف مدة تدريب أو ساعات تعلم أو مستوى أو تاريخ انتهاء لعدم توفرها في سجل المصدر.", "Training duration, learning hours, level and expiry date are omitted because they are not available in the source record.")}</p>{entry.teamMembers?.length ? <ul className="cd-team-members">{entry.teamMembers.map((member) => <li key={member}>{member}</li>)}</ul> : null}
          </section>
        </aside>
      </div>

      <footer className="cd-footer"><a href={backHref}>{text("العودة إلى مركز الشهادات", "Back to credentials center")}</a><span>M.GH.AL · {text("سجل الاعتمادات", "Credential archive")}</span></footer>

      {zoomOpen && preview && <div className="cd-lightbox" role="dialog" aria-modal="true" aria-label={text("عرض الشهادة بالحجم الموسع", "Expanded certificate view")} onClick={() => setZoomOpen(false)}>
        <button ref={zoomCloseRef} type="button" className="cd-lightbox-close" onClick={() => setZoomOpen(false)} aria-label={text("إغلاق", "Close")}><X size={22}/></button>
        <div className="cd-lightbox-image" onClick={(event) => event.stopPropagation()}><Image src={preview} alt={title} width={2200} height={1600} unoptimized priority/></div>
      </div>}
    </main>
  );
}
