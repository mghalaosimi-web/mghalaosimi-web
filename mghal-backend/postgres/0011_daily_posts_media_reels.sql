-- M.GH.AL PostgreSQL migration 0011: diary media and reels support.
-- Additive and rerunnable: existing rows remain valid and default to image/non-reel.
ALTER TABLE public.daily_posts
  ADD COLUMN IF NOT EXISTS media_type TEXT NOT NULL DEFAULT 'image'
  CHECK (media_type IN ('image', 'video'));

ALTER TABLE public.daily_posts
  ADD COLUMN IF NOT EXISTS is_reel BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE public.daily_posts
  ADD COLUMN IF NOT EXISTS project_url TEXT;

CREATE INDEX IF NOT EXISTS idx_daily_posts_reels_created
  ON public.daily_posts (created_at DESC)
  WHERE is_reel = TRUE;

INSERT INTO public._mghal_migrations(id, checksum)
VALUES ('0011_daily_posts_media_reels', 'postgres-daily-posts-media-reels-v1-2026-12-04')
ON CONFLICT (id) DO NOTHING;
