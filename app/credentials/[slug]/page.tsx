import type { Metadata } from "next";
import { cookies } from "next/headers";
import CredentialDetail from "../CredentialDetail";
import { certificatePageEntries, getCertificatePageEntry } from "../../../lib/certificate-pages-data";
import { localizedAlternates } from "../../../lib/seo";

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return certificatePageEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCertificatePageEntry(slug);
  if (!entry) return { title: "Credential not found", robots: { index: false, follow: false } };
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const canonical = en ? `/en/credentials/${entry.slug}` : `/credentials/${entry.slug}`;
  return { title: `${title} | Credential`, description, alternates: localizedAlternates(`/credentials/${entry.slug}`, en ? "en" : "ar"), openGraph: { type: "article", url: `https://mghalaosimi-web.vercel.app${canonical}`, title, description, siteName: "M.GH.AL" }, robots: { index: true, follow: true } };
}

export default async function CredentialDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  return <CredentialDetail slug={slug} en={en} />;
}
