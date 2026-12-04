import { notFound } from "next/navigation";
import { getCertificatePageEntry } from "../../lib/certificate-pages-data";
import CredentialDetailClient from "./CredentialDetailClient";

type Props = { slug: string; en: boolean; backHref?: string };

export default function CredentialDetail({ slug, en, backHref = "/credentials" }: Props) {
  const entry = getCertificatePageEntry(slug);
  if (!entry) notFound();
  return <CredentialDetailClient entry={entry} en={en} backHref={backHref}/>;
}
