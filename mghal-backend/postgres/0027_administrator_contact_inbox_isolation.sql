-- M.GH.AL PostgreSQL migration 0027: restrict private contact inbox permissions to owner only.
-- Forward-only correction for 0025/0026; no user role assignments are modified.
BEGIN;

DELETE FROM public.role_permissions rp
USING public.roles r, public.permissions p
WHERE rp.role_id = r.id
  AND rp.permission_id = p.id
  AND r.name = 'administrator'
  AND p.code IN ('contact_messages.read', 'contact_messages.manage');

INSERT INTO public._mghal_migrations(id, checksum)
VALUES ('0027_administrator_contact_inbox_isolation', 'postgres-administrator-contact-inbox-isolation-v1-2026-12-25')
ON CONFLICT (id) DO NOTHING;

COMMIT;
