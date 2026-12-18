import { notFound } from "next/navigation";
import type { CertificatePageEntry } from "../../lib/certificate-pages-data";
import CredentialDetailClient from "./CredentialDetailClient";

type Props = { slug: string; en: boolean; initialEntry?: CertificatePageEntry | null; backHref?: string };

export default function CredentialDetail({ slug, en, initialEntry, backHref = "/credentials" }: Props) {
  const entry = initialEntry;
  if (!entry) notFound();
  return <CredentialDetailClient entry={entry} en={en} backHref={backHref}/>;
}
