import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { certificatePageEntries, getCertificatePageEntry } from "../../../lib/certificate-pages-data";
import CopyCredentialId from "../CopyCredentialId";

const siteUrl = "https://mghalaosimi-web.vercel.app";
export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return certificatePageEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCertificatePageEntry(slug);
  if (!entry) return { title: "Certificate not found", robots: { index: false, follow: false } };
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const canonical = `/certificates/${entry.slug}`;
  return { title: `${title} | Certificate`, description, alternates: { canonical }, openGraph: { type: "article", url: canonical, title, description, siteName: "M.GH.AL" }, robots: { index: true, follow: true } };
}

function assetUrl(value: string | null | undefined) {
  if (!value) return null;
  return value.startsWith("http://") || value.startsWith("https://") ? value : `/assets/certificates/${value.startsWith("/") ? value.slice(1) : value}`;
}

export default async function CertificateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getCertificatePageEntry(slug);
  if (!entry) notFound();
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const issuer = entry.provider === "Cisco" ? "Cisco Networking Academy" : entry.provider === "Edraak" ? "Edraak" : entry.provider === "OpenJS" ? "OpenJS Foundation · The Linux Foundation" : "Master EMC · Shiraa 2026";
  const reference = entry.referenceId;
  const skills = en ? entry.tagsEn : entry.tags;
  const previewHref = assetUrl(entry.preview || entry.badgeImage);
  const badgeHref = assetUrl(entry.badgeImage);
  const fileHref = assetUrl(entry.file);
  const verificationHref = entry.verification;
  const t = {
    back: en ? "Back to credentials center" : "العودة إلى مركز الشهادات",
    original: en ? "ORIGINAL DOCUMENT" : "الوثيقة الأصلية",
    preview: en ? "Certificate document" : "معاينة الشهادة",
    quality: en ? "Original source image" : "الصورة الأصلية من سجل الشهادة",
    openImage: en ? "Open full-size image" : "فتح الصورة بالحجم الكامل",
    openFile: en ? "Open original PDF" : "فتح ملف PDF الأصلي",
    downloadFile: en ? "Download original PDF" : "تنزيل ملف PDF الأصلي",
    verify: en ? "Verify with issuing organization" : "التحقق من الشهادة لدى الجهة المانحة",
    details: en ? "CREDENTIAL DETAILS" : "تفاصيل الاعتماد",
    about: en ? "About this credential" : "نبذة عن الشهادة",
    issuer: en ? "Issuing organization" : "الجهة المانحة",
    issued: en ? "Issue date" : "تاريخ الإصدار",
    reference: en ? "Credential reference" : "مرجع الاعتماد",
    skills: en ? "Skills and competencies" : "المهارات والكفاءات",
    badge: en ? "Digital badge" : "الشارة الرقمية",
    noFile: en ? "No original PDF file is recorded for this credential." : "لا يوجد ملف PDF أصلي مسجل لهذا الاعتماد.",
    noVerification: en ? "An individual verification link is not available in the source record." : "لا يتوفر رابط تحقق فردي في سجل المصدر لهذا الاعتماد.",
    noPreview: en ? "The original certificate image is not available in the source record." : "صورة الشهادة الأصلية غير متاحة في سجل المصدر.",
  };
  const jsonLd = { "@context": "https://schema.org", "@type": "EducationalOccupationalCredential", name: title, credentialCategory: entry.provider, description, url: `${siteUrl}/certificates/${entry.slug}`, recognizedBy: { "@type": "Organization", name: issuer }, ...(reference ? { identifier: reference } : {}), ...(verificationHref ? { sameAs: verificationHref } : {}) };

  return (
    <main className="mghal-archive mghal-certificate-detail credential-reference-detail credential-document-page" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="credential-document-heading">
        <div className="credential-document-eyebrow">M.GH.AL / PROFESSIONAL CREDENTIAL</div>
        <h1>{title}</h1><p>{description}</p>
        <div className="credential-document-meta">
          <span><small>{t.issuer}</small><strong>{issuer}</strong></span>
          <span><small>{t.issued}</small><strong>{en ? entry.dateEn : entry.date}</strong></span>
          <span><small>{en ? "Credential type" : "نوع الاعتماد"}</small><strong>{entry.provider === "EMC" ? (en ? "Completed workshop" : "ورشة مكتملة") : (en ? "Professional credential" : "شهادة مهنية")}</strong></span>
        </div>
      </header>

      <section className="credential-document-viewer" aria-labelledby="credential-document-title">
        <div className="credential-document-viewer-heading">
          <div><span>{t.original}</span><h2 id="credential-document-title">{t.preview}</h2></div><span>{t.quality}</span>
        </div>
        {previewHref ? (
          <a className="credential-document-image-link" href={previewHref} target="_blank" rel="noopener noreferrer" aria-label={t.openImage}>
            <Image src={previewHref} alt={en ? `Original certificate document: ${title}` : `وثيقة الشهادة الأصلية: ${title}`} width={1600} height={1200} unoptimized={previewHref.startsWith("http")} className="credential-document-image" priority />
            <span>{t.openImage} ↗</span>
          </a>
        ) : <div className="credential-document-unavailable">{t.noPreview}</div>}
        <div className="credential-document-actions">
          {fileHref ? <><a className="is-primary" href={fileHref} target="_blank" rel="noopener noreferrer">{t.openFile} ↗</a><a href={fileHref} download>{t.downloadFile} ↓</a></> : <p className="credential-document-note">{t.noFile}</p>}
          {verificationHref && <a href={verificationHref} target="_blank" rel="noopener noreferrer">{t.verify} ↗</a>}
        </div>
        {!verificationHref && <p className="credential-document-note">{t.noVerification}</p>}
      </section>

      <section className="credential-document-details" aria-labelledby="credential-details-title">
        <div className="credential-document-viewer-heading"><div><span>{t.details}</span><h2 id="credential-details-title">{t.about}</h2></div></div>
        <p className="credential-document-description">{description}</p>
        <dl className="credential-document-facts">
          <div><dt>{t.issuer}</dt><dd>{issuer}</dd></div>
          <div><dt>{t.issued}</dt><dd>{en ? entry.dateEn : entry.date}</dd></div>
          {reference && <div><dt>{t.reference}</dt><dd><CopyCredentialId value={reference} en={en} /></dd></div>}
          <div><dt>{en ? "Record category" : "تصنيف السجل"}</dt><dd>{entry.provider}</dd></div>
        </dl>
        {skills.length > 0 && <div className="credential-document-skills"><h3>{t.skills}</h3><div>{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>}
        {badgeHref && <div className="credential-document-badge"><h3>{t.badge}</h3><a href={verificationHref || badgeHref} target="_blank" rel="noopener noreferrer"><Image src={badgeHref} alt={`${entry.provider} digital badge`} width={88} height={88} unoptimized /><span>{entry.provider}</span></a></div>}
      </section>
      <footer className="credential-document-footer"><Link href="/credentials">← {t.back}</Link></footer>
    </main>
  );
}
