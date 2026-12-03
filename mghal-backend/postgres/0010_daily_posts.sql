-- M.GH.AL PostgreSQL migration 0010: daily diary posts.
-- Additive only. This migration creates one new table and its indexes;
-- it does not alter, drop, rename, or rewrite any existing application object.

CREATE TABLE IF NOT EXISTS public.daily_posts (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  tag TEXT NOT NULL CHECK (tag IN ('يوميات', 'تطوير', 'مشاريع')),
  location TEXT,
  image_url TEXT,
  is_story BOOLEAN NOT NULL DEFAULT FALSE,
  likes_count INTEGER NOT NULL DEFAULT 0 CHECK (likes_count >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_daily_posts_created_at
  ON public.daily_posts (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_daily_posts_tag_created
  ON public.daily_posts (tag, created_at DESC);

DO $migration$
DECLARE
  existing_checksum TEXT;
BEGIN
  SELECT checksum INTO existing_checksum
  FROM public._mghal_migrations
  WHERE id = '0010_daily_posts';

  IF existing_checksum IS NOT NULL
     AND existing_checksum <> 'postgres-daily-posts-v1-2026-12-03' THEN
    RAISE EXCEPTION 'Migration 0010_daily_posts checksum mismatch';
  END IF;

  IF existing_checksum IS NULL THEN
    INSERT INTO public._mghal_migrations(id, checksum)
    VALUES ('0010_daily_posts', 'postgres-daily-posts-v1-2026-12-03');
  END IF;
END
$migration$;
