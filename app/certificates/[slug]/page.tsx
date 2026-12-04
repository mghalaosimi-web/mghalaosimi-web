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
  return {
    title: `${title} | Certificate`,
    description,
    alternates: { canonical },
    openGraph: { type: "article", url: canonical, title, description, siteName: "M.GH.AL" },
    robots: { index: true, follow: true },
  };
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
  const index = certificatePageEntries.findIndex((item) => item.slug === entry.slug);
  const previous = index > 0 ? certificatePageEntries[index - 1] : null;
  const next = index >= 0 && index < certificatePageEntries.length - 1 ? certificatePageEntries[index + 1] : null;
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const issuer = entry.provider === "Cisco" ? "Cisco Networking Academy" : entry.provider === "Edraak" ? "Edraak" : entry.provider === "OpenJS" ? "OpenJS Foundation · The Linux Foundation" : "Master EMC · Shiraa 2026";
  const isArchiveReference = entry.provider === "OpenJS";
  const reference = entry.referenceId;
  const skills = en ? entry.tagsEn : entry.tags;
  const previewHref = assetUrl(entry.preview || entry.badgeImage);
  const badgeHref = assetUrl(entry.badgeImage);
  const fileHref = assetUrl(entry.file);
  const verificationHref = entry.verification;
  const providerMark = entry.provider === "Cisco" ? "CISCO" : entry.provider === "Edraak" ? "EDRAAK" : entry.provider === "OpenJS" ? "OpenJS" : "EMC";
  const labels = {
    all: en ? "All credentials" : "جميع الشهادات",
    type: en ? (entry.provider === "EMC" ? "Completed workshop" : "Professional credential") : (entry.provider === "EMC" ? "ورشة مكتملة" : "شهادة واعتماد مهني"),
    verified: en ? "Individual verification available" : "رابط تحقق فردي متاح",
    notVerified: en ? "No individual verification URL is recorded for this credential." : "لا يوجد رابط تحقق فردي مسجل لهذا الاعتماد.",
    original: en ? "Original document" : "الوثيقة الأصلية",
    preview: en ? "Certificate preview" : "معاينة الشهادة",
    full: en ? "Open full-size image" : "فتح الصورة بالحجم الكامل",
    file: en ? "Open original certificate file" : "فتح ملف الشهادة الأصلي",
    verify: en ? "Verify credential with issuer" : "التحقق من الاعتماد لدى الجهة المانحة",
    about: en ? "About this credential" : "عن الشهادة والاعتماد",
    issuer: en ? "Issuing organization" : "الجهة المانحة",
    issued: en ? "Issue date" : "تاريخ الإصدار",
    reference: isArchiveReference ? (en ? "Archive reference" : "مرجع الأرشيف") : (en ? "Credential reference" : "مرجع الاعتماد"),
    expiry: en ? "Expiry date" : "تاريخ الانتهاء",
    notProvided: en ? "Not provided in the source record" : "غير مسجل في البيانات المصدرية",
    skills: en ? "Skills covered" : "المهارات المرتبطة بالشهادة",
    badge: en ? "Digital badge" : "الشارة الرقمية",
    previous: en ? "Previous credential" : "الشهادة السابقة",
    next: en ? "Next credential" : "الشهادة التالية",
    back: en ? "Back to credentials center" : "العودة إلى مركز الشهادات",
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: title,
    credentialCategory: entry.provider,
    description,
    url: `${siteUrl}/certificates/${entry.slug}`,
    recognizedBy: { "@type": "Organization", name: entry.provider },
    ...(reference ? { identifier: reference } : {}),
    ...(verificationHref ? { sameAs: verificationHref } : {}),
  };

  return (
    <main className="mghal-archive mghal-certificate-detail credential-reference-detail" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav className="credential-detail-breadcrumb" aria-label={en ? "Breadcrumb" : "مسار التنقل"}>
        <Link href="/credentials">{labels.all}</Link><span aria-hidden="true">/</span><span>{labels.type}</span>
      </nav>
      <header className="credential-reference-header">
        <div className="credential-reference-kicker"><span>M.GH.AL / PROFESSIONAL CREDENTIAL</span><span className={verificationHref ? "credential-reference-status is-verified" : "credential-reference-status"}>{verificationHref ? labels.verified : (en ? "Source record" : "سجل الاعتماد")}</span></div>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="credential-reference-meta">
          <span><small>{labels.issuer}</small><strong>{issuer}</strong></span>
          <span><small>{labels.issued}</small><strong>{en ? entry.dateEn : entry.date}</strong></span>
          <span><small>{labels.type}</small><strong>{entry.provider}</strong></span>
        </div>
      </header>

      <div className="credential-reference-layout">
        <section className="credential-reference-document" aria-labelledby="credential-document-title">
          <div className="credential-reference-section-heading"><div><span>{labels.original}</span><h2 id="credential-document-title">{labels.preview}</h2></div><span>{en ? "Original source artwork" : "الصورة الأصلية من سجل الشهادة"}</span></div>
          {previewHref ? (
            <a className="credential-reference-image" href={previewHref} target="_blank" rel="noopener noreferrer" aria-label={labels.full}>
              <Image src={previewHref} alt={en ? `Certificate: ${title}` : `صورة الشهادة: ${title}`} width={1200} height={900} unoptimized={previewHref.startsWith("http")} />
              <span>{labels.full} ↗</span>
            </a>
          ) : (
            <div className="credential-reference-art-fallback"><strong>{providerMark}</strong><span>M.GH.AL · CREDENTIAL</span></div>
          )}
          <div className="credential-reference-document-actions">
            {fileHref && <a href={fileHref} target="_blank" rel="noopener noreferrer">{labels.file} ↗</a>}
            {verificationHref && <a href={verificationHref} target="_blank" rel="noopener noreferrer">{labels.verify} ↗</a>}
          </div>
        </section>

        <aside className="credential-reference-side">
          <section className="credential-reference-panel">
            <span className="credential-reference-panel-kicker">{en ? "OVERVIEW" : "نبذة"}</span>
            <h2>{labels.about}</h2>
            <p>{description}</p>
            <dl className="credential-reference-facts">
              <div><dt>{labels.issuer}</dt><dd>{issuer}</dd></div>
              <div><dt>{labels.issued}</dt><dd>{en ? entry.dateEn : entry.date}</dd></div>
              <div><dt>{labels.reference}</dt><dd>{reference ? <CopyCredentialId value={reference} en={en} /> : labels.notProvided}</dd></div>
              <div><dt>{labels.expiry}</dt><dd>{labels.notProvided}</dd></div>
            </dl>
          </section>

          <section className="credential-reference-panel">
            <span className="credential-reference-panel-kicker">{en ? "COMPETENCIES" : "الكفاءات"}</span>
            <h2>{labels.skills}</h2>
            <div className="credential-reference-skills">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </section>

          <section className="credential-reference-panel credential-reference-verification">
            <span className="credential-reference-panel-kicker">{entry.provider.toUpperCase()} · DIGITAL CREDENTIAL</span>
            <h2>{labels.badge}</h2>
            {badgeHref && <a className="credential-reference-badge" href={verificationHref || badgeHref} target="_blank" rel="noopener noreferrer"><Image src={badgeHref} alt={`${entry.provider} badge`} width={120} height={120} unoptimized/><span>{entry.provider}</span></a>}
            {verificationHref ? <a className="credential-reference-primary-action" href={verificationHref} target="_blank" rel="noopener noreferrer">{labels.verify} ↗</a> : <p className="credential-reference-no-verification">{labels.notVerified}</p>}
          </section>
        </aside>
      </div>

      <nav className="credential-reference-pagination" aria-label={en ? "Browse credentials" : "تصفح الشهادات"}>
        {previous ? <Link rel="prev" href={`/certificates/${previous.slug}`}><small>{labels.previous}</small><strong>{en ? previous.nameEn : previous.name}</strong></Link> : <span />}
        {next ? <Link rel="next" href={`/certificates/${next.slug}`}><small>{labels.next}</small><strong>{en ? next.nameEn : next.name}</strong></Link> : <span />}
      </nav>
      <div className="credential-reference-back"><Link href="/credentials">{labels.back}</Link></div>
    </main>
  );
}
