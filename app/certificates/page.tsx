import type { Metadata } from "next";
import { cookies } from "next/headers";
import { localizedAlternates } from "../../lib/seo";
import CredentialsCenter from "../credentials/CredentialsCenter";

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  const title = en ? "Digital Credentials | Mohammed Ghaleb Alaosimi" : "الشهادات والاعتمادات";
  const description = en
    ? "Browse professional and learning credentials from Cisco, Edraak, OpenJS and EMC Shiraa."
    : "استعرض الشهادات والاعتمادات التعليمية والمهنية من Cisco وEdraak وOpenJS وEMC شِراع.";
  return {
    title,
    description,
    alternates: localizedAlternates("/certificates", en ? "en" : "ar"),
    openGraph: { type: "website", url: "/certificates", siteName: "M.GH.AL", title, description },
    robots: { index: true, follow: true },
  };
}

export default async function CertificatesArchivePage() {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  return <CredentialsCenter en={en} />;
}
