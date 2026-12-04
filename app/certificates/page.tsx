import type { Metadata } from "next";
import { cookies } from "next/headers";
import { localizedAlternates } from "../../lib/seo";
import CertificateArchive from "./CertificateArchive";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? "Digital Credentials | Mohammed Ghaleb Alaosimi" : "الشهادات والاعتمادات";
  const description = en
    ? "Browse 26 professional and learning credentials from Cisco, Edraak, OpenJS and EMC Shiraa."
    : "استعرض 26 شهادة واعتماداً من Cisco وEdraak وOpenJS وEMC شِراع، مع صفحات تفصيلية وروابط المصادر المتاحة.";
  return {
    title,
    description,
    alternates: localizedAlternates("/certificates", en ? "en" : "ar"),
    openGraph: { type: "website", url: "/certificates", siteName: "M.GH.AL", title, description },
    robots: { index: true, follow: true },
  };
}

export default function CertificatesArchivePage() {
  return <CertificateArchive />;
}
