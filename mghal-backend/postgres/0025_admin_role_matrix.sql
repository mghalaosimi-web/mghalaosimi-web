-- M.GH.AL PostgreSQL migration 0025: complete least-privilege administration role matrix.
-- Additive only. Existing owner/editor/analyst assignments remain unchanged.
BEGIN;

INSERT INTO public.roles(id,name,description) VALUES
  ('role-administrator','administrator','Operational administrator; owner-only role changes and ownership controls remain protected.'),
  ('role-reviewer','reviewer','Reviews structured records and moderates comments without content creation or publishing.'),
  ('role-read-only','read_only','Read-only access to content, structured records and aggregate analytics.')
ON CONFLICT(name) DO UPDATE SET description=EXCLUDED.description;

INSERT INTO public.role_permissions(role_id,permission_id)
SELECT r.id,p.id
FROM public.roles r
CROSS JOIN public.permissions p
WHERE
  (r.name='administrator') OR
  (r.name='reviewer' AND p.code IN (
    'content.read','records.read','comments.read','comments.moderate'
  )) OR
  (r.name='read_only' AND p.code IN (
    'content.read','records.read','analytics.read'
  ))
ON CONFLICT DO NOTHING;

INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0025_admin_role_matrix','postgres-admin-role-matrix-v1-2026-12-19')
ON CONFLICT(id) DO NOTHING;

COMMIT;
