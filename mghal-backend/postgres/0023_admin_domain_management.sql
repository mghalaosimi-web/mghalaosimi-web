-- M.GH.AL PostgreSQL migration 0023: unified administration domains and controlled media metadata.
-- Additive only. No existing rows or binary assets are deleted or rewritten.
BEGIN;

CREATE TABLE IF NOT EXISTS public.admin_records (
  id TEXT PRIMARY KEY,
  domain TEXT NOT NULL CHECK (domain IN (
    'academic','contributions','project_operations','events','teams',
    'surveys','research','calendar','goals','localization','operations'
  )),
  record_type TEXT NOT NULL,
  slug TEXT,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_ar TEXT,
  summary_en TEXT,
  body_ar TEXT,
  body_en TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','private','unlisted')),
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published','scheduled','archived')),
  scheduled_at TEXT,
  published_at TEXT,
  starts_at TEXT,
  ends_at TEXT,
  due_at TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  version INTEGER NOT NULL DEFAULT 1 CHECK (version > 0),
  created_by TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  updated_by TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  updated_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  archived_at TEXT,
  CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at >= starts_at),
  CHECK (status <> 'scheduled' OR scheduled_at IS NOT NULL)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_records_domain_type_slug
  ON public.admin_records(domain,record_type,slug) WHERE slug IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_admin_records_domain_status_updated
  ON public.admin_records(domain,status,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_records_visibility_published
  ON public.admin_records(visibility,published_at DESC) WHERE status='published';
CREATE INDEX IF NOT EXISTS idx_admin_records_due
  ON public.admin_records(due_at) WHERE due_at IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.admin_record_relations (
  id TEXT PRIMARY KEY,
  source_record_id TEXT NOT NULL REFERENCES public.admin_records(id) ON DELETE RESTRICT,
  target_record_id TEXT NOT NULL REFERENCES public.admin_records(id) ON DELETE RESTRICT,
  relation_type TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  CHECK (source_record_id <> target_record_id),
  UNIQUE(source_record_id,target_record_id,relation_type)
);
CREATE INDEX IF NOT EXISTS idx_admin_record_relations_target
  ON public.admin_record_relations(target_record_id,relation_type);

CREATE TABLE IF NOT EXISTS public.admin_record_revisions (
  id TEXT PRIMARY KEY,
  record_id TEXT NOT NULL REFERENCES public.admin_records(id) ON DELETE RESTRICT,
  version INTEGER NOT NULL,
  snapshot JSONB NOT NULL,
  actor_user_id TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  reason TEXT,
  created_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  UNIQUE(record_id,version)
);
CREATE INDEX IF NOT EXISTS idx_admin_record_revisions_record
  ON public.admin_record_revisions(record_id,version DESC);

CREATE TABLE IF NOT EXISTS public.admin_survey_responses (
  id TEXT PRIMARY KEY,
  survey_record_id TEXT NOT NULL REFERENCES public.admin_records(id) ON DELETE RESTRICT,
  respondent_hash TEXT,
  answers_json JSONB NOT NULL,
  consent_at TEXT,
  moderation_status TEXT NOT NULL DEFAULT 'pending' CHECK (moderation_status IN ('pending','approved','rejected')),
  retention_until TEXT,
  created_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
);
CREATE INDEX IF NOT EXISTS idx_admin_survey_responses_survey
  ON public.admin_survey_responses(survey_record_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_survey_responses_retention
  ON public.admin_survey_responses(retention_until) WHERE retention_until IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.admin_export_jobs (
  id TEXT PRIMARY KEY,
  requested_by TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  report_key TEXT NOT NULL,
  filters_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  output_format TEXT NOT NULL CHECK (output_format IN ('csv','json')),
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','running','completed','failed')),
  result_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_code TEXT,
  created_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  finished_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_admin_export_jobs_actor
  ON public.admin_export_jobs(requested_by,created_at DESC);

CREATE TABLE IF NOT EXISTS public.admin_localization_entries (
  id TEXT PRIMARY KEY,
  namespace TEXT NOT NULL,
  entry_key TEXT NOT NULL,
  locale TEXT NOT NULL CHECK (locale IN ('ar','en')),
  value TEXT NOT NULL,
  source TEXT,
  status TEXT NOT NULL DEFAULT 'complete' CHECK (status IN ('complete','needs_review','missing')),
  updated_by TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  updated_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  UNIQUE(namespace,entry_key,locale)
);
CREATE INDEX IF NOT EXISTS idx_admin_localization_status
  ON public.admin_localization_entries(status,namespace,entry_key);

CREATE TABLE IF NOT EXISTS public.media_admin_metadata (
  media_id TEXT PRIMARY KEY REFERENCES public.media(id) ON DELETE RESTRICT,
  sha256 TEXT,
  detected_mime_type TEXT,
  width INTEGER CHECK (width IS NULL OR width > 0),
  height INTEGER CHECK (height IS NULL OR height > 0),
  duration_ms BIGINT CHECK (duration_ms IS NULL OR duration_ms >= 0),
  source_url TEXT,
  creator TEXT,
  rights_holder TEXT,
  license TEXT,
  permission_reference TEXT,
  visibility TEXT NOT NULL DEFAULT 'private' CHECK (visibility IN ('public','private','unlisted')),
  lifecycle_state TEXT NOT NULL DEFAULT 'active' CHECK (lifecycle_state IN ('active','archived')),
  archived_at TEXT,
  updated_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
);

CREATE TABLE IF NOT EXISTS public.media_asset_revisions (
  id TEXT PRIMARY KEY,
  asset_group_id TEXT NOT NULL,
  media_id TEXT NOT NULL UNIQUE REFERENCES public.media(id) ON DELETE RESTRICT,
  revision_number INTEGER NOT NULL CHECK (revision_number > 0),
  replaces_media_id TEXT REFERENCES public.media(id) ON DELETE RESTRICT,
  checksum_sha256 TEXT,
  metadata_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
  UNIQUE(asset_group_id,revision_number)
);
CREATE INDEX IF NOT EXISTS idx_media_asset_revisions_group
  ON public.media_asset_revisions(asset_group_id,revision_number DESC);

INSERT INTO public.permissions(id,code,description) VALUES
('perm-records-read','records.read','Read structured administration records'),
('perm-records-write','records.write','Create and update structured administration records'),
('perm-records-archive','records.archive','Archive and restore structured administration records'),
('perm-records-publish','records.publish','Publish or schedule structured administration records'),
('perm-survey-responses-read','surveys.responses.read','Read private survey responses and privacy metadata'),
('perm-media-manage','media.manage','Manage media metadata, rights and revisions'),
('perm-reports-export','reports.export','Generate authorized data exports'),
('perm-localization-manage','localization.manage','Manage bilingual localization entries'),
('perm-integrations-manage','integrations.manage','Manage integration operations without exposing secrets')
ON CONFLICT(code) DO UPDATE SET description=EXCLUDED.description;

INSERT INTO public.role_permissions(role_id,permission_id)
SELECT r.id,p.id
FROM public.roles r CROSS JOIN public.permissions p
WHERE (r.name='owner' AND p.code IN (
  'records.read','records.write','records.archive','records.publish',
  'surveys.responses.read','media.manage','reports.export','localization.manage','integrations.manage'
)) OR (r.name='editor' AND p.code IN (
  'records.read','records.write','records.archive','records.publish','media.manage','localization.manage'
)) OR (r.name='analyst' AND p.code IN (
  'records.read','reports.export'
))
ON CONFLICT DO NOTHING;

INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0023_admin_domain_management','postgres-admin-domain-management-v1-2026-12-19')
ON CONFLICT(id) DO NOTHING;

COMMIT;
