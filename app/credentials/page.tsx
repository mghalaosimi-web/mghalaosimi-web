import SiteEditorialDepth from "../components/SiteEditorialDepth";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { localizedAlternates } from "../../lib/seo";
import { credentials } from "../../lib/credentials-data";
import CredentialsCenter from "./CredentialsCenter";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const canonical = en ? "/en/credentials" : "/credentials";
  const title = en ? "Professional Credentials | Mohammed Ghaleb Alaosimi" : "مركز الشهادات والاعتمادات";
  const description = en
    ? "Explore 26 professional and learning credentials from Cisco, Edraak, OpenJS and EMC Shiraa."
    : "مركز مهني يضم 26 شهادة واعتماداً من Cisco وEdraak وOpenJS وEMC شِراع، مع البحث والتصنيف والتفاصيل وروابط التحقق المتاحة.";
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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: en ? "Digital credentials and certificates" : "الشهادات والاعتمادات الرقمية",
    numberOfItems: credentials.length,
    itemListElement: credentials.map((item, index) => ({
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
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} /><CredentialsCenter en={en}><SiteEditorialDepth section="credentials" locale={en?"en":"ar"}/></CredentialsCenter></>;
}
