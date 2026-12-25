import "server-only";

import { unstable_cache } from "next/cache";
import { getPublicCatalogResourceStrict } from "../mghal-api-runtime.mjs";
import {
  PUBLIC_DATA_CACHE_SECONDS,
  PUBLIC_TAGS,
  isDatabaseUnavailable,
  normalizePublicLocale,
} from "./policies";

const CATALOG_RESOURCES = new Set([
  "identity", "education", "skills", "technologies", "projects", "certificates",
  "achievements", "organizations", "organization_repositories", "institutions",
  "institution_people", "institution_repositories", "resume_sections",
  "profile_links", "learning_progress", "credly_skill_wallet",
]);

export async function getPublicCatalogResource(resource: string, locale: unknown = "ar") {
  if (!CATALOG_RESOURCES.has(resource)) return [];
  const safeLocale = normalizePublicLocale(locale);
  const cachedRead = unstable_cache(
    () => getPublicCatalogResourceStrict(resource, safeLocale),
    ["mghal-public-data-v1", "catalog", resource, safeLocale],
    {
      revalidate: PUBLIC_DATA_CACHE_SECONDS,
      tags: [PUBLIC_TAGS.catalog, PUBLIC_TAGS.catalogResource(resource)],
    },
  );
  try {
    return await cachedRead();
  } catch (error) {
    if (isDatabaseUnavailable(error)) return [];
    throw error;
  }
}

export const listPublicIdentityProfiles = (locale: unknown = "ar") => getPublicCatalogResource("identity", locale);
export const listPublicEducation = (locale: unknown = "ar") => getPublicCatalogResource("education", locale);
export const listPublicSkills = (locale: unknown = "ar") => getPublicCatalogResource("skills", locale);
export const listPublicTechnologies = (locale: unknown = "ar") => getPublicCatalogResource("technologies", locale);
export const listPublicProjects = (locale: unknown = "ar") => getPublicCatalogResource("projects", locale);
export const listPublicCertificates = (locale: unknown = "ar") => getPublicCatalogResource("certificates", locale);
export const listPublicAchievements = (locale: unknown = "ar") => getPublicCatalogResource("achievements", locale);
export const listPublicOrganizations = (locale: unknown = "ar") => getPublicCatalogResource("organizations", locale);
export const listPublicOrganizationRepositories = (locale: unknown = "ar") => getPublicCatalogResource("organization_repositories", locale);
export const listPublicInstitutions = (locale: unknown = "ar") => getPublicCatalogResource("institutions", locale);
export const listPublicInstitutionPeople = (locale: unknown = "ar") => getPublicCatalogResource("institution_people", locale);
export const listPublicInstitutionRepositories = (locale: unknown = "ar") => getPublicCatalogResource("institution_repositories", locale);
export const listPublicResumeSections = (locale: unknown = "ar") => getPublicCatalogResource("resume_sections", locale);
export const listPublicProfileLinks = (locale: unknown = "ar") => getPublicCatalogResource("profile_links", locale);
export const listPublicLearningProgress = (locale: unknown = "ar") => getPublicCatalogResource("learning_progress", locale);
export const listPublicCredlySkillWallet = (locale: unknown = "ar") => getPublicCatalogResource("credly_skill_wallet", locale);
