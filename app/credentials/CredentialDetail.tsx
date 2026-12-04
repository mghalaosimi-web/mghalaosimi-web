import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCertificatePageEntry } from "../../lib/certificate-pages-data";

type Props = { slug: string; en: boolean; backHref?: string };

function assetUrl(value: string | null | undefined) {
  if (!value) return null;
  return value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `/assets/certificates/${value.startsWith("/") ? value.slice(1) : value}`;
}

export default function CredentialDetail({ slug, en, backHref = "/credentials" }: Props) {
  const entry = getCertificatePageEntry(slug);
  if (!entry) notFound();

  const title = en ? entry.nameEn : entry.name;
  const preview = assetUrl(entry.preview || entry.badgeImage);
  const file = assetUrl(entry.file);
  const issuer = entry.provider === "Cisco" ? "Cisco Networking Academy" : entry.provider === "Edraak" ? "Edraak" : entry.provider === "OpenJS" ? "OpenJS Foundation · The Linux Foundation" : "Master EMC · Shiraa 2026";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: title,
    credentialCategory: entry.provider,
    description: en ? entry.descriptionEn : entry.description,
    url: `https://mghalaosimi-web.vercel.app/certificates/${entry.slug}`,
    recognizedBy: { "@type": "Organization", name: issuer },
    ...(entry.referenceId ? { identifier: entry.referenceId } : {}),
    ...(entry.verification ? { sameAs: entry.verification } : {}),
  };
  const copy = {
    original: en ? "ORIGINAL DOCUMENT" : "الوثيقة الأصلية",
    preview: en ? "Certificate preview" : "معاينة الشهادة",
    quality: en ? "Original source quality" : "جودة الصورة الأصلية",
    openImage: en ? "Open full-size image" : "فتح الصورة بالحجم الكامل",
    openFile: en ? "Open original PDF" : "فتح ملف PDF الأصلي",
    verify: en ? `Verify certificate via ${entry.provider === "Cisco" ? "Credly" : issuer}` : `التحقق من الشهادة عبر ${entry.provider === "Cisco" ? "Credly" : issuer}`,
    back: en ? "Back to credentials center" : "العودة إلى مركز الشهادات",
    noPreview: en ? "The original certificate image is not available in the source record." : "صورة الشهادة الأصلية غير متاحة في سجل المصدر.",
    noFile: en ? "No original PDF file is recorded for this credential." : "لا يوجد ملف PDF أصلي مسجل لهذا الاعتماد.",
    noVerify: en ? "No individual verification link is recorded for this credential." : "لا يتوفر رابط تحقق فردي مسجل لهذا الاعتماد.",
  };

  return (
    <main className="content-page credential-detail-page" dir={en ? "ltr" : "rtl"} id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="credential-detail-layout">
        <section className="credential-detail-document" aria-labelledby="credential-document-title">
          <div className="credential-detail-section-heading">
            <div><span>{copy.original}</span><h1 id="credential-document-title">{copy.preview}</h1></div>
            <span>{copy.quality}</span>
          </div>
          {preview ? (
            <a className="credential-detail-image-link" href={preview} target="_blank" rel="noopener noreferrer" aria-label={copy.openImage}>
              <Image src={preview} alt={en ? `Full certificate image: ${title}` : `صورة الشهادة الكاملة: ${title}`} width={1800} height={1273} unoptimized={preview.startsWith("http")} priority />
              <span>{copy.openImage} ↗</span>
            </a>
          ) : <p className="credential-detail-unavailable">{copy.noPreview}</p>}
          <div className="credential-detail-document-actions">
            {file ? <a href={file} target="_blank" rel="noopener noreferrer">{copy.openFile} ↗</a> : <span className="credential-detail-unavailable">{copy.noFile}</span>}
            {entry.verification ? <a href={entry.verification} target="_blank" rel="noopener noreferrer">{copy.verify} ↗</a> : <span className="credential-detail-unavailable">{copy.noVerify}</span>}
          </div>
        </section>
      </div>
      <div className="credential-detail-back"><Link href={backHref}>{copy.back}</Link></div>
    </main>
  );
}
