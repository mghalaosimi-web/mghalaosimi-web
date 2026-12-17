import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** The credential archive has one canonical URL. Keep /certificates as a locale-aware legacy alias. */
export default async function CertificatesArchivePage() {
  const en = (await cookies()).get("portfolio-locale")?.value === "en";
  redirect(en ? "/en/credentials" : "/credentials");
}
