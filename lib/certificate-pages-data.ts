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
  trainer?: string;
  score?: number;
  scoreMax?: number;
  platformDate?: string;
  platformDateEn?: string;
  credentialKind?: string;
  program?: string;
  teamName?: string;
  projectName?: string;
  projectId?: string;
  teamMembers?: string[];
  teamPoints?: number;
  teamRank?: number;
  projectRank?: number;
  projectTotal?: number;
  submissions?: string;
  assessmentNote?: string;
  badgeSkills?: string[];
  badgeSkillsAr?: string[];
  badgeSkillsSource?: "credly-badge-page" | "credly-profile-record";
  courseUrl?: string;
  learningOutcomesAr?: string[];
  learningOutcomesEn?: string[];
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
  trainer: item.trainer,
  score: item.score,
  scoreMax: item.scoreMax,
  platformDate: item.platformDate,
  platformDateEn: item.platformDateEn,
  credentialKind: item.credentialKind,
  program: item.program,
  teamName: item.teamName,
  projectName: item.projectName,
  projectId: item.projectId,
  teamMembers: item.teamMembers,
  teamPoints: item.teamPoints,
  teamRank: item.teamRank,
  projectRank: item.projectRank,
  projectTotal: item.projectTotal,
  submissions: item.submissions,
  assessmentNote: item.assessmentNote,
  badgeSkills: item.badgeSkills,
  badgeSkillsAr: item.badgeSkillsAr,
  badgeSkillsSource: item.badgeSkillsSource,
  courseUrl: item.courseUrl,
  learningOutcomesAr: item.learningOutcomesAr,
  learningOutcomesEn: item.learningOutcomesEn,
}));

export function getCertificatePageEntry(slug: string) {
  return certificatePageEntries.find((entry) => entry.slug === slug) ?? null;
}
