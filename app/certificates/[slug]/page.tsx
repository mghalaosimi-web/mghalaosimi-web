import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { certificatePageEntries, getCertificatePageEntry } from "../../../lib/certificate-pages-data";

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return certificatePageEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCertificatePageEntry(slug);
  if (!entry) return { title: "Certificate not found", robots: { index: false, follow: false } };
  return {
    title: entry.nameEn + " | Credential",
    description: entry.descriptionEn,
    alternates: { canonical: "/credentials/" + entry.slug },
    robots: { index: false, follow: true },
  };
}

export default async function CertificateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCertificatePageEntry(slug)) redirect("/credentials");
  redirect("/credentials/" + slug);
}
