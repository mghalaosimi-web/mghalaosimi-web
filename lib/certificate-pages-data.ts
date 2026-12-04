import { credentials } from "./credentials-data";

export type CertificatePageEntry = {
  slug: string;
  provider: "Cisco" | "Edraak" | "OpenJS" | "EMC";
  name: string;
  nameEn: string;
  date: string;
  dateEn: string;
  description: string;
  descriptionEn: string;
  file: string | null;
  verification: string | null;
  preview: string | null;
  badgeImage: string | null;
  referenceId: string | null;
  tags: string[];
  tagsEn: string[];
};

/** Detail pages are derived from the canonical credential catalogue to prevent duplicate records. */
export const certificatePageEntries: CertificatePageEntry[] = credentials.map((item) => ({
  slug: item.id,
  provider: item.provider,
  name: item.name,
  nameEn: item.nameEn,
  date: item.date,
  dateEn: item.dateEn,
  description: item.description,
  descriptionEn: item.descriptionEn,
  file: item.file ?? null,
  verification: item.verification ?? null,
  preview: item.preview ?? null,
  badgeImage: item.badgeImage ?? null,
  referenceId: item.referenceId ?? null,
  tags: item.tags,
  tagsEn: item.tagsEn,
}));

export function getCertificatePageEntry(slug: string) {
  return certificatePageEntries.find((entry) => entry.slug === slug) ?? null;
}
