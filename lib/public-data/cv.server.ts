import "server-only";

import { unstable_cache } from "next/cache";
import { getCompiledPublicCvStrict } from "../mghal-api-runtime.mjs";
import {
  PUBLIC_DATA_CACHE_SECONDS,
  PUBLIC_TAGS,
  isDatabaseUnavailable,
  normalizePublicLocale,
} from "./policies";
import type { CompiledPublicCv } from "./types";

const ALLOWED_VARIANTS = new Set(["full", "technical", "academic", "concise"]);

export async function getCompiledPublicCv(
  locale: unknown = "ar",
  variant: unknown = "full",
): Promise<CompiledPublicCv | null> {
  const safeLocale = normalizePublicLocale(locale);
  const safeVariant = typeof variant === "string" && ALLOWED_VARIANTS.has(variant) ? variant : "full";

  const cachedRead = unstable_cache(
    () => getCompiledPublicCvStrict(safeLocale, safeVariant),
    ["mghal-public-data-v1", "cv", safeLocale, safeVariant],
    {
      revalidate: PUBLIC_DATA_CACHE_SECONDS,
      tags: [
        PUBLIC_TAGS.cv,
        PUBLIC_TAGS.catalogResource("identity"),
        PUBLIC_TAGS.catalogResource("resume_sections"),
        PUBLIC_TAGS.catalogResource("profile_links"),
        PUBLIC_TAGS.catalogResource("education"),
        PUBLIC_TAGS.catalogResource("skills"),
        PUBLIC_TAGS.catalogResource("certificates"),
        PUBLIC_TAGS.catalogResource("projects"),
      ],
    },
  );
  try {
    return await cachedRead() as CompiledPublicCv;
  } catch (error) {
    if (isDatabaseUnavailable(error)) return null;
    throw error;
  }
}
