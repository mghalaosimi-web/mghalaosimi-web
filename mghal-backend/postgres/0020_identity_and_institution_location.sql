-- M.GH.AL PostgreSQL migration 0020: final identity and institutional location normalization.
BEGIN;
ALTER TABLE public.education ADD COLUMN IF NOT EXISTS location_ar TEXT;
UPDATE public.education SET location_ar='حجة، اليمن' WHERE institution_id='al-manar-college';
UPDATE public.institutions SET github_url=NULL WHERE id='al-manar-college';
UPDATE public.identity_profiles SET location=CASE WHEN locale='ar' THEN 'اليمن' ELSE 'Yemen' END,avatar_url='/profile-gallery/mghal-official-portrait-2026.png',updated_at=CURRENT_TIMESTAMP;
INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0020_identity_and_institution_location','postgres-identity-institution-location-v1-2026-12-18')
ON CONFLICT(id) DO NOTHING;
COMMIT;