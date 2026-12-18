-- M.GH.AL PostgreSQL migration 0014: unified bilingual public content catalog.
-- Additive only. Existing records, identifiers, assets and verification URLs are preserved.
BEGIN;

CREATE TABLE IF NOT EXISTS public.organizations (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  tagline_en TEXT,
  tagline_ar TEXT,
  description_en TEXT,
  description_ar TEXT,
  mission_en TEXT,
  mission_ar TEXT,
  github_url TEXT,
  website_url TEXT,
  logo_url TEXT,
  contact_email TEXT,
  focus_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  focus_ar JSONB NOT NULL DEFAULT '[]'::jsonb,
  public_repository_count INTEGER NOT NULL DEFAULT 0 CHECK (public_repository_count >= 0),
  project_count INTEGER NOT NULL DEFAULT 0 CHECK (project_count >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.organization_repositories (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  repository_owner TEXT NOT NULL,
  repository_name TEXT NOT NULL,
  product_name_en TEXT NOT NULL,
  product_name_ar TEXT NOT NULL,
  repository_url TEXT NOT NULL,
  readme_url TEXT,
  category_en TEXT,
  category_ar TEXT,
  description_en TEXT,
  description_ar TEXT,
  status_en TEXT,
  status_ar TEXT,
  note_en TEXT,
  note_ar TEXT,
  default_branch TEXT NOT NULL DEFAULT 'main',
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','private','internal')),
  archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0,1)),
  stack_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT,
  image_alt_en TEXT,
  linked_project_id TEXT REFERENCES public.projects(id) ON DELETE SET NULL,
  source_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(repository_owner, repository_name)
);
CREATE INDEX IF NOT EXISTS idx_org_repositories_org_sort
  ON public.organization_repositories(organization_id, is_published, sort_order);

CREATE TABLE IF NOT EXISTS public.institutions (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  kind TEXT NOT NULL CHECK (kind IN ('educational_institution','independent_initiative')),
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description_en TEXT,
  description_ar TEXT,
  location_en TEXT,
  location_ar TEXT,
  website_url TEXT,
  github_url TEXT,
  ror_identifier TEXT,
  logo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.institution_people (
  id TEXT PRIMARY KEY,
  institution_id TEXT NOT NULL REFERENCES public.institutions(id) ON DELETE CASCADE,
  person_name_en TEXT NOT NULL,
  person_name_ar TEXT NOT NULL,
  role_en TEXT NOT NULL,
  role_ar TEXT NOT NULL,
  relation_type TEXT NOT NULL CHECK (relation_type IN ('student','co_founder','founder','member','other')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1))
);

CREATE TABLE IF NOT EXISTS public.institution_repositories (
  id TEXT PRIMARY KEY,
  institution_id TEXT NOT NULL REFERENCES public.institutions(id) ON DELETE CASCADE,
  repository_owner TEXT NOT NULL,
  repository_name TEXT NOT NULL,
  product_name_en TEXT NOT NULL,
  product_name_ar TEXT NOT NULL,
  repository_url TEXT NOT NULL,
  readme_url TEXT,
  description_en TEXT,
  description_ar TEXT,
  stack_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  UNIQUE(repository_owner, repository_name)
);

CREATE TABLE IF NOT EXISTS public.resume_sections (
  id TEXT PRIMARY KEY,
  section_key TEXT NOT NULL,
  locale TEXT NOT NULL CHECK (locale IN ('ar','en')),
  title TEXT NOT NULL,
  subtitle TEXT,
  body TEXT,
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  source_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(section_key, locale)
);

CREATE TABLE IF NOT EXISTS public.profile_links (
  id TEXT PRIMARY KEY,
  platform TEXT NOT NULL,
  label_en TEXT NOT NULL,
  label_ar TEXT NOT NULL,
  url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  UNIQUE(platform)
);

CREATE TABLE IF NOT EXISTS public.credly_skill_wallet (
  id TEXT PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_kind TEXT NOT NULL DEFAULT 'credly-public-wallet',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  UNIQUE(name_en)
);

ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS readme_url TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS repository_owner TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS repository_name TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS category TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS category_ar TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS stack_json JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS division TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS evidence_level TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS ownership_type TEXT;

ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS title_ar TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS title_en TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS issuer_ar TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS issuer_en TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS description_ar TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS description_en TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS badge_image_url TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS source_file_url TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS preview_image_url TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS tags_ar JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS tags_en JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS badge_skills_ar JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS badge_skills_en JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS trainer TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS program TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS credential_kind TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS platform_date TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS team_name TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS project_name TEXT;

ALTER TABLE public.education ADD COLUMN IF NOT EXISTS institution_id TEXT REFERENCES public.institutions(id) ON DELETE SET NULL;
ALTER TABLE public.education ADD COLUMN IF NOT EXISTS institution_ar TEXT;
ALTER TABLE public.education ADD COLUMN IF NOT EXISTS degree_ar TEXT;
ALTER TABLE public.education ADD COLUMN IF NOT EXISTS field_of_study_ar TEXT;
ALTER TABLE public.education ADD COLUMN IF NOT EXISTS description_ar TEXT;

ALTER TABLE public.achievements ADD COLUMN IF NOT EXISTS title_ar TEXT;
ALTER TABLE public.achievements ADD COLUMN IF NOT EXISTS title_en TEXT;
ALTER TABLE public.achievements ADD COLUMN IF NOT EXISTS description_ar TEXT;
ALTER TABLE public.achievements ADD COLUMN IF NOT EXISTS description_en TEXT;

INSERT INTO public._mghal_migrations(id, checksum)
VALUES ('0014_public_catalog_normalization', 'postgres-public-catalog-normalization-v1-2026-12-18')
ON CONFLICT (id) DO NOTHING;

COMMIT;