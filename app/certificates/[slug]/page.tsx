import type { Metadata } from "next";
import { cookies } from "next/headers";
import CredentialDetail from "../../credentials/CredentialDetail";
import { certificatePageEntries, getCertificatePageEntry } from "../../../lib/certificate-pages-data";
import { localizedAlternates } from "../../../lib/seo";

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
  const path = `/certificates/${entry.slug}`;
  const alternates = localizedAlternates(path, en ? "en" : "ar");
  const canonical = alternates?.canonical || path;
  return { title: `${title} | Certificate`, description, alternates, openGraph: { type: "article", url: `${siteUrl}${canonical}`, title, description, siteName: "M.GH.AL" }, robots: { index: true, follow: true } };
}

export default async function CertificateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  return <CredentialDetail slug={slug} en={en} backHref={en ? "/en/credentials" : "/credentials"} />;
}
