-- M.GH.AL PostgreSQL migration 0024: reversible archive snapshots for legacy admin resources.
-- Existing resource rows remain in place; archive/restore operations are auditable.
BEGIN;

CREATE TABLE IF NOT EXISTS public.admin_resource_archive_snapshots (
  id TEXT PRIMARY KEY,
  resource_table TEXT NOT NULL CHECK (resource_table IN (
    'projects','certificates','articles','skills','education','achievements','identity_profiles',
    'technologies','organizations','organization_repositories','institutions','institution_people',
    'institution_repositories','resume_sections','profile_links','learning_progress','credly_skill_wallet'
  )),
  resource_id TEXT NOT NULL,
  snapshot JSONB NOT NULL,
  actor_user_id TEXT REFERENCES public.admin_users(id) ON DELETE SET NULL,
  reason TEXT,
  archived_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  restored_at TIMESTAMPTZ
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_resource_archive_active
  ON public.admin_resource_archive_snapshots(resource_table,resource_id)
  WHERE restored_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_admin_resource_archive_history
  ON public.admin_resource_archive_snapshots(resource_table,resource_id,archived_at DESC);

INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0024_admin_resource_archive_snapshots','postgres-admin-resource-archive-v1-2026-12-19')
ON CONFLICT(id) DO NOTHING;

COMMIT;
