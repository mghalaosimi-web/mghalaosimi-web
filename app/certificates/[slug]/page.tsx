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

export default async function CertificateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getCertificatePageEntry(slug);
  if (!entry) notFound();
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const fileHref = entry.file?.startsWith("http") ? entry.file : entry.file ? `/assets/certificates/${entry.file}` : null;
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const providerMark = entry.provider === "Cisco" ? "CISCO" : entry.provider === "Edraak" ? "إدراك" : entry.provider === "OpenJS" ? "OpenJS" : "EMC";
  const reference = entry.referenceId || entry.slug;
  const skills = en ? entry.tagsEn : entry.tags;
  const preview = entry.preview || entry.badgeImage;
  const previewHref = preview?.startsWith("http") ? preview : preview ? `/assets/certificates/${preview}` : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: title,
    credentialCategory: entry.provider,
    description,
    url: `${siteUrl}/certificates/${entry.slug}`,
    recognizedBy: { "@type": "Organization", name: entry.provider },
  };
  return (
    <main className="mghal-archive mghal-certificate-detail" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="mghal-archive-hero">
        <span className="mghal-eyebrow">M.GH.AL / {en ? "VERIFIED CREDENTIAL" : "اعتماد موثق"}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <section className="certificate-detail-showcase" aria-label={en ? "Credential artwork and skills" : "صورة الشهادة والمهارات"}>
        <div className="certificate-detail-art">
          {previewHref ? <Image src={previewHref} alt={title} width={1000} height={760} unoptimized={previewHref.startsWith("http")} className="certificate-detail-original-image" /> : <div className="certificate-detail-art-mark"><strong>{providerMark}</strong><span>{entry.provider.toUpperCase()} · CREDENTIAL</span></div>}
        </div>
        <div className="certificate-detail-copy">
          <h2>{en ? "Credential overview" : "ملخص الاعتماد"}</h2>
          <p>{description}</p>
          <div className="certificate-detail-skills">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          <div style={{ marginTop: 15 }}><CopyCredentialId value={reference} en={en} /></div>
        </div>
      </section>
      <section aria-label={en ? "Credential details" : "تفاصيل الاعتماد"}>
        <dl>
          <div><dt>{en ? "Issuer" : "الجهة المصدرة"}</dt><dd>{entry.provider}</dd></div>
          <div><dt>{en ? "Date" : "التاريخ"}</dt><dd>{en ? entry.dateEn : entry.date}</dd></div>
          <div><dt>{en ? "Reference" : "المعرّف"}</dt><dd>{reference}</dd></div>
          <div><dt>{en ? "Expiry date" : "تاريخ الانتهاء"}</dt><dd>{en ? "Not provided" : "غير مسجل في البيانات الحالية"}</dd></div>
        </dl>
        <div className="mghal-archive-actions">
          {fileHref && <a href={fileHref} target="_blank" rel="noopener noreferrer">{en ? "View certificate file" : "عرض ملف الشهادة"}</a>}
          {entry.verification && <a href={entry.verification} target="_blank" rel="noopener noreferrer">{en ? "Verify credential" : "التحقق من الاعتماد"}</a>}
          <Link href="/credentials">{en ? "All credentials" : "العودة إلى مركز الشهادات"}</Link>
        </div>
      </section>
    </main>
  );
}
