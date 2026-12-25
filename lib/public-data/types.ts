export type PublicLocale = "ar" | "en";

export type PublicAdminRecord = {
  id: string;
  domain: string;
  record_type: string;
  slug: string | null;
  title_ar: string;
  title_en: string;
  summary_ar: string | null;
  summary_en: string | null;
  body_ar: string | null;
  body_en: string | null;
  published_at: string | null;
  starts_at: string | null;
  ends_at: string | null;
  sort_order: number;
  updated_at: string;
};

export type PublicTimelineItem = {
  id: string;
  source: string;
  domain: string;
  recordType: string;
  slug: string;
  locale: string;
  title: string;
  titleAr: string;
  titleEn: string;
  excerpt: string;
  canonicalPath: string;
  imageUrl: string | null;
  publishedAt: string;
  tags: string[];
};

export type PublicTimelineResponse = {
  data: PublicTimelineItem[];
  nextCursor: string | null;
  total: number;
};

export type CompiledPublicCv = {
  locale: PublicLocale;
  variant: "full" | "technical" | "academic" | "concise";
  generatedAt: string;
  sourceRevision: string;
  profile: Record<string, unknown> | null;
  links: Array<Record<string, unknown>>;
  sections: Array<Record<string, unknown>>;
  education: Array<Record<string, unknown>>;
  skills: Array<Record<string, unknown>>;
  projects: Array<Record<string, unknown>>;
  certificates: Array<Record<string, unknown>>;
};
