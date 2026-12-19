-- M.GH.AL PostgreSQL migration 0022: reconcile portfolio ownership with the approved project registry.
-- Personal projects stay in the personal portfolio; organization projects remain in their respective divisions.
BEGIN;

WITH ownership_map(slug, division, ownership_type) AS (
  VALUES
    ('waynah', 'personal', 'personal'),
    ('debwan-live', 'personal', 'personal'),
    ('yemen-ai', 'personal', 'personal'),
    ('mghal-content-os', 'personal', 'personal'),
    ('humanity-system', 'personal', 'personal'),
    ('mghal-digital-os', 'personal', 'personal'),
    ('nasr-market-pro', 'personal', 'personal'),
    ('focusflow', 'personal', 'personal'),
    ('mghal-digital-automation', 'personal', 'upstream_based'),
    ('abdulmalik-erp', 'business-systems', 'organization'),
    ('abdulmalik-store-pro', 'business-systems', 'organization'),
    ('abdulmalik-store-management', 'business-systems', 'organization'),
    ('alnasr-supermarket-erp', 'business-systems', 'organization'),
    ('procurax-enterprise', 'business-systems', 'organization'),
    ('almanar-college-portal', 'education-technology', 'organization'),
    ('yemen-universities-student-system', 'education-technology', 'organization'),
    ('campusos', 'education-technology', 'shared'),
    ('ciphersphere', 'education-technology', 'organization'),
    ('academicos', 'education-technology', 'organization')
)
UPDATE public.projects AS project
SET division = ownership_map.division,
    ownership_type = ownership_map.ownership_type
FROM ownership_map
WHERE project.slug = ownership_map.slug;

INSERT INTO public._mghal_migrations(id, checksum)
VALUES ('0022_project_division_ownership_reconciliation', 'postgres-project-ownership-reconciliation-v1-2026-12-18')
ON CONFLICT(id) DO NOTHING;

COMMIT;
