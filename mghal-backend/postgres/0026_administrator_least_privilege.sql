-- M.GH.AL PostgreSQL migration 0026: restrict administrator role to operational permissions.
-- Forward-only correction for the validation branch role matrix; no user assignments are changed.
BEGIN;

DELETE FROM public.role_permissions rp
USING public.roles r, public.permissions p
WHERE rp.role_id=r.id
  AND rp.permission_id=p.id
  AND r.name='administrator'
  AND p.code IN (
    'users.manage',
    'settings.manage',
    'integrations.manage',
    'surveys.responses.read',
    'content.delete',
    'followers.manage'
  );

UPDATE public.roles
SET description='Operational administrator for content, structured records, media, comments, reports and analytics. Owner-only account, settings, integration-secret, private survey-response and destructive content controls remain protected.'
WHERE name='administrator';

INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0026_administrator_least_privilege','postgres-administrator-least-privilege-v1-2026-12-19')
ON CONFLICT(id) DO NOTHING;

COMMIT;
