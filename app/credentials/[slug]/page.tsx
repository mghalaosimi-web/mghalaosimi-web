import type { Metadata } from "next";
import { cookies } from "next/headers";
import CredentialDetail from "../CredentialDetail";
import { certificatePageEntries, getCertificatePageEntry, type CertificatePageEntry } from "../../../lib/certificate-pages-data";
import { getPublicCatalogResource } from "../../../lib/mghal-api-runtime.mjs";
import { localizedAlternates } from "../../../lib/seo";

const siteUrl = "https://mghalaosimi-web.vercel.app";
export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  const rows = await getPublicCatalogResource("certificates");
  return (rows.length ? rows : certificatePageEntries).map((row: any) => ({ slug: row.source_key || row.slug }));
}

function toEntry(row: any): CertificatePageEntry {
  return { slug: row.source_key || row.slug, provider: row.provider_key || "Cisco", name: row.title_ar || row.title, nameEn: row.title_en || row.title,
    date: row.display_date_ar || row.issued_at || "", dateEn: row.display_date_en || row.issued_at || "",
    description: row.description_ar || row.description || "", descriptionEn: row.description_en || row.description || "",
    file: row.source_file_url || null, verification: row.verification_url || null, preview: row.preview_image_url || null,
    badgeImage: row.badge_image_url || null, referenceId: row.credential_id || null,
    tags: Array.isArray(row.tags_ar) ? row.tags_ar : [], tagsEn: Array.isArray(row.tags_en) ? row.tags_en : [],
    trainer: row.trainer || undefined, program: row.program || undefined, teamName: row.team_name || undefined,
    projectName: row.project_name || undefined, credentialKind: row.credential_kind || undefined,
    badgeSkills: Array.isArray(row.badge_skills_en) ? row.badge_skills_en : [], badgeSkillsAr: Array.isArray(row.badge_skills_ar) ? row.badge_skills_ar : [],
    platformDate: row.platform_date || undefined };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const rows = await getPublicCatalogResource("certificates");
  const dbRow = rows.find((row: any) => (row.source_key || row.slug) === slug);
  const entry = dbRow ? toEntry(dbRow) : getCertificatePageEntry(slug);
  if (!entry) return { title: "Credential not found", robots: { index: false, follow: false } };
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? entry.nameEn : entry.name;
  const description = en ? entry.descriptionEn : entry.description;
  const canonicalPath = `/credentials/${entry.slug}`;
  const canonical = en ? `/en${canonicalPath}` : canonicalPath;
  return { title: `${title} | Credential`, description, alternates: localizedAlternates(canonicalPath, en ? "en" : "ar"), openGraph: { type: "article", url: `${siteUrl}${canonical}`, title, description, siteName: "M.GH.AL" }, robots: { index: true, follow: true } };
}

export default async function CredentialDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const rows = await getPublicCatalogResource("certificates");
  const dbRow = rows.find((row: any) => (row.source_key || row.slug) === slug);
  const initialEntry = dbRow ? toEntry(dbRow) : getCertificatePageEntry(slug);
  return <CredentialDetail slug={slug} en={en} initialEntry={initialEntry} />;
}
