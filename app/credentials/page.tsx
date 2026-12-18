import SiteEditorialDepth from "../components/SiteEditorialDepth";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { localizedAlternates } from "../../lib/seo";
import type { Credential } from "../../lib/credentials-data";
import { getPublicCatalogResource } from "../../lib/mghal-api-runtime.mjs";
import CredentialsCenter from "./CredentialsCenter";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const canonical = en ? "/en/credentials" : "/credentials";
  const title = en ? "Professional Credentials | Mohammed Ghaleb Alaosimi" : "مركز الشهادات والاعتمادات";
  const description = en
    ? "Explore professional and learning credentials from Cisco, Edraak, OpenJS and EMC Shiraa."
    : "مركز مهني للشهادات والاعتمادات من Cisco وEdraak وOpenJS وEMC شِراع، مع البحث والتصنيف والتفاصيل وروابط التحقق المتاحة.";
  return {
    title,
    description,
    alternates: localizedAlternates("/credentials", en ? "en" : "ar"),
    openGraph: { type: "website", url: canonical, siteName: "M.GH.AL", title, description },
    twitter: { card: 'summary_large_image', title, description, images: ['/assets/og-image.svg'] },
    robots: { index: true, follow: true },
  };
}

export default async function CredentialsPage() {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const [credentialRows, progressRows, walletRows] = await Promise.all([
    getPublicCatalogResource("certificates"),
    getPublicCatalogResource("learning-progress"),
    getPublicCatalogResource("credly-wallet"),
  ]);
  const initialCredentials: Credential[] = credentialRows.map((row: any) => ({
    id: row.source_key || row.slug,
    referenceId: row.credential_id || undefined,
    provider: row.provider_key || "Cisco",
    name: row.title_ar || row.title,
    nameEn: row.title_en || row.title,
    date: row.display_date_ar || row.issued_at || "",
    dateEn: row.display_date_en || row.issued_at || "",
    description: row.description_ar || row.description || "",
    descriptionEn: row.description_en || row.description || "",
    file: row.source_file_url || undefined,
    preview: row.preview_image_url || undefined,
    tags: Array.isArray(row.tags_ar) ? row.tags_ar : [],
    tagsEn: Array.isArray(row.tags_en) ? row.tags_en : [],
    verification: row.verification_url || undefined,
    badgeImage: row.badge_image_url || undefined,
    trainer: row.trainer || undefined,
    program: row.program || undefined,
    teamName: row.team_name || undefined,
    projectName: row.project_name || undefined,
    credentialKind: row.credential_kind || undefined,
    badgeSkills: Array.isArray(row.badge_skills_en) ? row.badge_skills_en : [],
    badgeSkillsAr: Array.isArray(row.badge_skills_ar) ? row.badge_skills_ar : [],
  }));
  const initialProgress = progressRows.map((row: any) => ({
    name: row.name_ar, nameEn: row.name_en, percent: Number(row.progress_percent || 0),
    duration: row.duration || "", difficulty: row.difficulty || "", url: row.course_url,
  }));
  const initialWallet = walletRows.map((row: any) => ({ nameEn: row.name_en, nameAr: row.name_ar }));
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: en ? "Digital credentials and certificates" : "الشهادات والاعتمادات الرقمية",
    numberOfItems: initialCredentials.length,
    itemListElement: initialCredentials.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "EducationalOccupationalCredential",
        name: en ? item.nameEn : item.name,
        description: en ? item.descriptionEn : item.description,
        credentialCategory: item.provider,
        ...(item.referenceId ? { identifier: item.referenceId } : {}),
        ...(item.verification ? { url: item.verification } : {}),
      },
    })),
  };
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} /><CredentialsCenter en={en} initialCredentials={initialCredentials} initialProgress={initialProgress} initialWallet={initialWallet}><SiteEditorialDepth section="credentials" locale={en?"en":"ar"}/></CredentialsCenter></>;
}
