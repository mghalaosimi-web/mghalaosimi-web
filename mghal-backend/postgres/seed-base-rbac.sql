-- Idempotent base RBAC seed for isolated/fresh PostgreSQL test databases.
-- Does not alter existing roles, permissions, or user role assignments on populated databases.

INSERT INTO public.roles(id, name, description) VALUES
  ('role_owner', 'owner', 'Full platform owner control'),
  ('role_editor', 'editor', 'Content and moderation editor'),
  ('role_analyst', 'analyst', 'Read-only analytics and reporting')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.permissions(id, code, description) VALUES
  ('perm_content_read', 'content.read', 'Read content records'),
  ('perm_content_write', 'content.write', 'Create and update content records'),
  ('perm_content_delete', 'content.delete', 'Archive content records'),
  ('perm_followers_read', 'followers.read', 'Read follower records without exposing contact secrets'),
  ('perm_followers_manage', 'followers.manage', 'Change follower status or block abusive accounts'),
  ('perm_comments_read', 'comments.read', 'Read comments submitted for moderation'),
  ('perm_comments_moderate', 'comments.moderate', 'Approve, reject or mark comments as spam'),
  ('perm_analytics_read', 'analytics.read', 'Read aggregate analytics'),
  ('perm_users_manage', 'users.manage', 'Manage administrative users and audit access'),
  ('perm_settings_manage', 'settings.manage', 'Manage site settings')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.role_permissions(role_id, permission_id)
SELECT r.id, p.id
FROM public.roles r
CROSS JOIN public.permissions p
WHERE
  (r.name = 'owner') OR
  (r.name = 'editor' AND p.code IN ('content.read', 'content.write', 'followers.read', 'followers.manage', 'comments.read', 'comments.moderate')) OR
  (r.name = 'analyst' AND p.code IN ('content.read', 'followers.read', 'comments.read', 'analytics.read'))
ON CONFLICT (role_id, permission_id) DO NOTHING;
