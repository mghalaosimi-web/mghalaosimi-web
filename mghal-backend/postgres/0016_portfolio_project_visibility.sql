-- M.GH.AL PostgreSQL migration 0016: curate the public portfolio project set.
-- Additive and reversible by setting the visibility flag; no project rows are removed.
BEGIN;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS is_visible_in_portfolio INTEGER NOT NULL DEFAULT 0 CHECK (is_visible_in_portfolio IN (0,1));
CREATE INDEX IF NOT EXISTS idx_projects_portfolio_visible ON public.projects(is_visible_in_portfolio,is_published,sort_order);
UPDATE public.projects
SET is_visible_in_portfolio=1
WHERE slug IN ('waynah','debwan-live','yemen-ai','mghal-content-os','humanity-system','mghal-digital-os','nasr-market-pro','focusflow','mghal-digital-automation','abdulmalik-erp','abdulmalik-store-pro','abdulmalik-store-management','alnasr-supermarket-erp','procurax-enterprise','almanar-college-portal','yemen-universities-student-system','campusos','ciphersphere','academicos');
INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0016_portfolio_project_visibility','postgres-portfolio-project-visibility-v1-2026-12-18')
ON CONFLICT(id) DO NOTHING;
COMMIT;