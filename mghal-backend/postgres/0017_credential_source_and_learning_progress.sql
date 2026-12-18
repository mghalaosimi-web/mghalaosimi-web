-- M.GH.AL PostgreSQL migration 0017: credential source identity and learning progress.
-- Additive only; retain original certificate IDs and stored verification evidence.
BEGIN;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS source_key TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS provider_key TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS display_date_ar TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS display_date_en TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_certificates_source_key_unique ON public.certificates(source_key) WHERE source_key IS NOT NULL;
CREATE TABLE IF NOT EXISTS public.learning_progress (
  id TEXT PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  progress_percent INTEGER NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  duration TEXT,
  difficulty TEXT,
  course_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0,1)),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0017_credential_source_and_learning_progress','postgres-credential-source-learning-progress-v1-2026-12-18')
ON CONFLICT(id) DO NOTHING;
COMMIT;