-- M.GH.AL PostgreSQL migration 0012: project-scoped stories and follows.
-- Additive only. Existing posts remain valid and unassigned until edited.
ALTER TABLE public.daily_posts ADD COLUMN IF NOT EXISTS project_slug TEXT;
CREATE INDEX IF NOT EXISTS idx_daily_posts_project_stories ON public.daily_posts (project_slug, created_at DESC) WHERE is_story = TRUE;
CREATE INDEX IF NOT EXISTS idx_daily_posts_project_reels ON public.daily_posts (project_slug, created_at DESC) WHERE is_reel = TRUE;
CREATE TABLE IF NOT EXISTS public.follower_project_follows (
 follower_id TEXT NOT NULL REFERENCES public.followers(id) ON DELETE CASCADE,
 project_slug TEXT NOT NULL CHECK (project_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
 created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (follower_id, project_slug)
);
CREATE INDEX IF NOT EXISTS idx_follower_project_follows_project ON public.follower_project_follows (project_slug, created_at DESC);
INSERT INTO public._mghal_migrations(id, checksum) VALUES ('0012_project_stories_follows', 'postgres-project-stories-follows-v1-2026-12-05') ON CONFLICT (id) DO NOTHING;
