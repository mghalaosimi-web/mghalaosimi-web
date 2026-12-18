# M.GH.AL — Live PostgreSQL Schema Dictionary

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)
**Snapshot:** 2026-12-18
**Source:** Read-only PostgreSQL catalog queries against Neon PostgreSQL 17.

This file records schema metadata only. It contains no row data, credentials, connection strings or secret values. It is a point-in-time snapshot and must be regenerated after approved migrations. Column sensitivity and retention classifications are intentionally marked as a separate governance task; they are not inferred from names alone.

## Production — main

- Tables represented: 31
- Columns: 239
- Constraints: 100
- Indexes: 73

### `_mghal_migrations`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `checksum` | `text` | No | — |
| `applied_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `_mghal_migrations_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `_mghal_migrations_pkey`: `CREATE UNIQUE INDEX _mghal_migrations_pkey ON public._mghal_migrations USING btree (id)`

### `achievements`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `description` | `text` | Yes | — |
| `achieved_at` | `text` | Yes | — |
| `related_project_id` | `text` | Yes | — |
| `media_id` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `sort_order` | `integer (int4)` | No | `0` |

**Constraints**

- `achievements_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `achievements_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `achievements_related_project_id_fkey` (FOREIGN KEY): `FOREIGN KEY (related_project_id) REFERENCES projects(id) ON DELETE SET NULL`
- `achievements_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `achievements_pkey`: `CREATE UNIQUE INDEX achievements_pkey ON public.achievements USING btree (id)`
- `achievements_slug_key`: `CREATE UNIQUE INDEX achievements_slug_key ON public.achievements USING btree (slug)`

### `admin_sessions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `user_id` | `text` | No | — |
| `token_hash` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `revoked_at` | `text` | Yes | — |
| `ip_hash` | `text` | Yes | — |
| `user_agent` | `text` | Yes | — |

**Constraints**

- `admin_sessions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `admin_sessions_token_hash_key` (UNIQUE): `UNIQUE (token_hash)`
- `admin_sessions_user_id_fkey` (FOREIGN KEY): `FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE`

**Indexes**

- `admin_sessions_pkey`: `CREATE UNIQUE INDEX admin_sessions_pkey ON public.admin_sessions USING btree (id)`
- `admin_sessions_token_hash_key`: `CREATE UNIQUE INDEX admin_sessions_token_hash_key ON public.admin_sessions USING btree (token_hash)`
- `idx_sessions_user_expiry`: `CREATE INDEX idx_sessions_user_expiry ON public.admin_sessions USING btree (user_id, expires_at)`

### `admin_user_roles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `user_id` | `text` | No | — |
| `role_id` | `text` | No | — |

**Constraints**

- `admin_user_roles_pkey` (PRIMARY KEY): `PRIMARY KEY (user_id, role_id)`
- `admin_user_roles_role_id_fkey` (FOREIGN KEY): `FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE`
- `admin_user_roles_user_id_fkey` (FOREIGN KEY): `FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE`

**Indexes**

- `admin_user_roles_pkey`: `CREATE UNIQUE INDEX admin_user_roles_pkey ON public.admin_user_roles USING btree (user_id, role_id)`

### `admin_users`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `email` | `text` | No | — |
| `password_hash` | `text` | No | — |
| `display_name` | `text` | No | — |
| `status` | `text` | No | `'active'::text` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `last_login_at` | `text` | Yes | — |

**Constraints**

- `admin_users_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `admin_users_status_check` (CHECK): `CHECK (status = ANY (ARRAY['active'::text, 'disabled'::text, 'locked'::text]))`

**Indexes**

- `admin_users_pkey`: `CREATE UNIQUE INDEX admin_users_pkey ON public.admin_users USING btree (id)`
- `idx_admin_users_email_lower`: `CREATE UNIQUE INDEX idx_admin_users_email_lower ON public.admin_users USING btree (lower(email))`

### `analytics_events`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `event_type` | `text` | No | — |
| `path` | `text` | No | — |
| `target_type` | `text` | Yes | — |
| `target_id` | `text` | Yes | — |
| `referrer_host` | `text` | Yes | — |
| `session_hash` | `text` | Yes | — |
| `country_code` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `analytics_events_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `analytics_events_pkey`: `CREATE UNIQUE INDEX analytics_events_pkey ON public.analytics_events USING btree (id)`
- `idx_analytics_created`: `CREATE INDEX idx_analytics_created ON public.analytics_events USING btree (created_at DESC)`
- `idx_analytics_target`: `CREATE INDEX idx_analytics_target ON public.analytics_events USING btree (target_type, target_id, created_at DESC)`

### `article_categories`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `name_en` | `text` | No | — |

**Constraints**

- `article_categories_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `article_categories_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `article_categories_pkey`: `CREATE UNIQUE INDEX article_categories_pkey ON public.article_categories USING btree (id)`
- `article_categories_slug_key`: `CREATE UNIQUE INDEX article_categories_slug_key ON public.article_categories USING btree (slug)`

### `articles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `locale` | `text` | No | — |
| `title` | `text` | No | — |
| `excerpt` | `text` | Yes | — |
| `body` | `text` | No | — |
| `status` | `text` | No | `'Draft'::text` |
| `category_id` | `text` | Yes | — |
| `cover_media_id` | `text` | Yes | — |
| `seo_title` | `text` | Yes | — |
| `seo_description` | `text` | Yes | — |
| `canonical_url` | `text` | Yes | — |
| `scheduled_at` | `text` | Yes | — |
| `published_at` | `text` | Yes | — |
| `author_id` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `articles_author_id_fkey` (FOREIGN KEY): `FOREIGN KEY (author_id) REFERENCES admin_users(id) ON DELETE SET NULL`
- `articles_category_id_fkey` (FOREIGN KEY): `FOREIGN KEY (category_id) REFERENCES article_categories(id) ON DELETE SET NULL`
- `articles_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `articles_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `articles_slug_key` (UNIQUE): `UNIQUE (slug)`
- `articles_status_check` (CHECK): `CHECK (status = ANY (ARRAY['Draft'::text, 'Scheduled'::text, 'Published'::text, 'Archived'::text]))`

**Indexes**

- `articles_pkey`: `CREATE UNIQUE INDEX articles_pkey ON public.articles USING btree (id)`
- `articles_slug_key`: `CREATE UNIQUE INDEX articles_slug_key ON public.articles USING btree (slug)`
- `idx_articles_status_publish`: `CREATE INDEX idx_articles_status_publish ON public.articles USING btree (status, published_at DESC)`

### `audit_logs`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `actor_user_id` | `text` | Yes | — |
| `action` | `text` | No | — |
| `resource_type` | `text` | No | — |
| `resource_id` | `text` | Yes | — |
| `before_json` | `text` | Yes | — |
| `after_json` | `text` | Yes | — |
| `request_id` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `audit_logs_actor_user_id_fkey` (FOREIGN KEY): `FOREIGN KEY (actor_user_id) REFERENCES admin_users(id) ON DELETE SET NULL`
- `audit_logs_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `audit_logs_pkey`: `CREATE UNIQUE INDEX audit_logs_pkey ON public.audit_logs USING btree (id)`
- `idx_audit_created`: `CREATE INDEX idx_audit_created ON public.audit_logs USING btree (created_at DESC)`

### `certificates`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `issuer` | `text` | No | — |
| `category` | `text` | No | — |
| `credential_id` | `text` | Yes | — |
| `issued_at` | `text` | Yes | — |
| `expires_at` | `text` | Yes | — |
| `verification_url` | `text` | Yes | — |
| `image_media_id` | `text` | Yes | — |
| `pdf_media_id` | `text` | Yes | — |
| `qr_url` | `text` | Yes | — |
| `description` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `sort_order` | `integer (int4)` | No | `0` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `certificates_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `certificates_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `certificates_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `certificates_pkey`: `CREATE UNIQUE INDEX certificates_pkey ON public.certificates USING btree (id)`
- `certificates_slug_key`: `CREATE UNIQUE INDEX certificates_slug_key ON public.certificates USING btree (slug)`
- `idx_certificates_credential_id_unique`: `CREATE UNIQUE INDEX idx_certificates_credential_id_unique ON public.certificates USING btree (credential_id) WHERE (credential_id IS NOT NULL)`
- `idx_certificates_published_sort`: `CREATE INDEX idx_certificates_published_sort ON public.certificates USING btree (is_published, sort_order)`

### `comments`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `article_id` | `text` | No | — |
| `follower_id` | `text` | Yes | — |
| `body` | `text` | No | — |
| `status` | `text` | No | `'pending'::text` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `comments_article_id_fkey` (FOREIGN KEY): `FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE`
- `comments_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE SET NULL`
- `comments_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `comments_status_check` (CHECK): `CHECK (status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text, 'spam'::text]))`

**Indexes**

- `comments_pkey`: `CREATE UNIQUE INDEX comments_pkey ON public.comments USING btree (id)`

### `contact_messages`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `sender_name` | `text` | No | — |
| `sender_email` | `text` | No | — |
| `subject` | `text` | No | — |
| `message` | `text` | No | — |
| `locale` | `text` | No | — |
| `status` | `text` | No | `'new'::text` |
| `consent_at` | `text` | No | — |
| `admin_note` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `contact_messages_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `contact_messages_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `contact_messages_status_check` (CHECK): `CHECK (status = ANY (ARRAY['new'::text, 'read'::text, 'replied'::text, 'archived'::text]))`

**Indexes**

- `contact_messages_pkey`: `CREATE UNIQUE INDEX contact_messages_pkey ON public.contact_messages USING btree (id)`
- `idx_contact_messages_created`: `CREATE INDEX idx_contact_messages_created ON public.contact_messages USING btree (created_at DESC)`
- `idx_contact_messages_status_created`: `CREATE INDEX idx_contact_messages_status_created ON public.contact_messages USING btree (status, created_at DESC)`

### `daily_posts`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `body` | `text` | No | — |
| `tag` | `text` | No | — |
| `location` | `text` | Yes | — |
| `image_url` | `text` | Yes | — |
| `is_story` | `boolean (bool)` | No | `false` |
| `likes_count` | `integer (int4)` | No | `0` |
| `created_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |
| `media_type` | `text` | No | `'image'::text` |
| `is_reel` | `boolean (bool)` | No | `false` |
| `project_url` | `text` | Yes | — |
| `project_slug` | `text` | Yes | — |

**Constraints**

- `daily_posts_likes_count_check` (CHECK): `CHECK (likes_count >= 0)`
- `daily_posts_media_type_check` (CHECK): `CHECK (media_type = ANY (ARRAY['image'::text, 'video'::text]))`
- `daily_posts_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `daily_posts_slug_key` (UNIQUE): `UNIQUE (slug)`
- `daily_posts_tag_check` (CHECK): `CHECK (tag = ANY (ARRAY['يوميات'::text, 'تطوير'::text, 'مشاريع'::text]))`

**Indexes**

- `daily_posts_pkey`: `CREATE UNIQUE INDEX daily_posts_pkey ON public.daily_posts USING btree (id)`
- `daily_posts_slug_key`: `CREATE UNIQUE INDEX daily_posts_slug_key ON public.daily_posts USING btree (slug)`
- `idx_daily_posts_created_at`: `CREATE INDEX idx_daily_posts_created_at ON public.daily_posts USING btree (created_at DESC)`
- `idx_daily_posts_project_reels`: `CREATE INDEX idx_daily_posts_project_reels ON public.daily_posts USING btree (project_slug, created_at DESC) WHERE (is_reel = true)`
- `idx_daily_posts_project_stories`: `CREATE INDEX idx_daily_posts_project_stories ON public.daily_posts USING btree (project_slug, created_at DESC) WHERE (is_story = true)`
- `idx_daily_posts_reels_created`: `CREATE INDEX idx_daily_posts_reels_created ON public.daily_posts USING btree (created_at DESC) WHERE (is_reel = true)`
- `idx_daily_posts_tag_created`: `CREATE INDEX idx_daily_posts_tag_created ON public.daily_posts USING btree (tag, created_at DESC)`

### `education`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `institution` | `text` | No | — |
| `degree` | `text` | Yes | — |
| `field_of_study` | `text` | Yes | — |
| `location` | `text` | Yes | — |
| `start_date` | `text` | Yes | — |
| `end_date` | `text` | Yes | — |
| `status` | `text` | No | `'in_progress'::text` |
| `description` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |

**Constraints**

- `education_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `education_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `education_status_check` (CHECK): `CHECK (status = ANY (ARRAY['in_progress'::text, 'completed'::text, 'paused'::text]))`

**Indexes**

- `education_pkey`: `CREATE UNIQUE INDEX education_pkey ON public.education USING btree (id)`

### `follower_identities`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `provider` | `text` | No | — |
| `provider_subject` | `text` | No | — |
| `email` | `text` | No | — |
| `email_verified` | `integer (int4)` | No | `0` |
| `display_name` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `follower_identities_email_verified_check` (CHECK): `CHECK (email_verified = ANY (ARRAY[0, 1]))`
- `follower_identities_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_identities_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `follower_identities_provider_check` (CHECK): `CHECK (provider = 'google'::text)`
- `follower_identities_provider_email_key` (UNIQUE): `UNIQUE (provider, email)`
- `follower_identities_provider_provider_subject_key` (UNIQUE): `UNIQUE (provider, provider_subject)`

**Indexes**

- `follower_identities_pkey`: `CREATE UNIQUE INDEX follower_identities_pkey ON public.follower_identities USING btree (id)`
- `follower_identities_provider_email_key`: `CREATE UNIQUE INDEX follower_identities_provider_email_key ON public.follower_identities USING btree (provider, email)`
- `follower_identities_provider_provider_subject_key`: `CREATE UNIQUE INDEX follower_identities_provider_provider_subject_key ON public.follower_identities USING btree (provider, provider_subject)`
- `idx_follower_identities_follower`: `CREATE INDEX idx_follower_identities_follower ON public.follower_identities USING btree (follower_id)`

### `follower_identity_sessions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `visitor_hash` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `follower_identity_sessions_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_identity_sessions_pkey` (PRIMARY KEY): `PRIMARY KEY (visitor_hash)`

**Indexes**

- `follower_identity_sessions_pkey`: `CREATE UNIQUE INDEX follower_identity_sessions_pkey ON public.follower_identity_sessions USING btree (visitor_hash)`
- `idx_follower_identity_sessions_follower`: `CREATE INDEX idx_follower_identity_sessions_follower ON public.follower_identity_sessions USING btree (follower_id)`

### `follower_project_follows`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `follower_id` | `text` | No | — |
| `project_slug` | `text` | No | — |
| `created_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `follower_project_follows_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_project_follows_pkey` (PRIMARY KEY): `PRIMARY KEY (follower_id, project_slug)`
- `follower_project_follows_project_slug_check` (CHECK): `CHECK (project_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'::text)`

**Indexes**

- `follower_project_follows_pkey`: `CREATE UNIQUE INDEX follower_project_follows_pkey ON public.follower_project_follows USING btree (follower_id, project_slug)`
- `idx_follower_project_follows_project`: `CREATE INDEX idx_follower_project_follows_project ON public.follower_project_follows USING btree (project_slug, created_at DESC)`

### `follower_tokens`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `token_hash` | `text` | No | — |
| `purpose` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `used_at` | `text` | Yes | — |

**Constraints**

- `follower_tokens_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_tokens_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `follower_tokens_purpose_check` (CHECK): `CHECK (purpose = ANY (ARRAY['verify'::text, 'unsubscribe'::text]))`
- `follower_tokens_token_hash_key` (UNIQUE): `UNIQUE (token_hash)`

**Indexes**

- `follower_tokens_pkey`: `CREATE UNIQUE INDEX follower_tokens_pkey ON public.follower_tokens USING btree (id)`
- `follower_tokens_token_hash_key`: `CREATE UNIQUE INDEX follower_tokens_token_hash_key ON public.follower_tokens USING btree (token_hash)`
- `idx_follower_tokens_lookup`: `CREATE INDEX idx_follower_tokens_lookup ON public.follower_tokens USING btree (token_hash, expires_at)`

### `followers`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `email_hash` | `text` | Yes | — |
| `email_ciphertext` | `text` | Yes | — |
| `display_name` | `text` | Yes | — |
| `status` | `text` | No | `'active'::text` |
| `verified_at` | `text` | Yes | — |
| `consent_at` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `unsubscribed_at` | `text` | Yes | — |

**Constraints**

- `followers_email_hash_key` (UNIQUE): `UNIQUE (email_hash)`
- `followers_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `followers_status_check` (CHECK): `CHECK (status = ANY (ARRAY['active'::text, 'unverified'::text, 'unsubscribed'::text, 'blocked'::text]))`

**Indexes**

- `followers_email_hash_key`: `CREATE UNIQUE INDEX followers_email_hash_key ON public.followers USING btree (email_hash)`
- `followers_pkey`: `CREATE UNIQUE INDEX followers_pkey ON public.followers USING btree (id)`
- `idx_followers_status_created`: `CREATE INDEX idx_followers_status_created ON public.followers USING btree (status, created_at DESC)`

### `identity_profiles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `locale` | `text` | No | — |
| `full_name` | `text` | No | — |
| `professional_title` | `text` | No | — |
| `headline` | `text` | Yes | — |
| `biography` | `text` | Yes | — |
| `location` | `text` | Yes | — |
| `avatar_media_id` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `identity_profiles_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `identity_profiles_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `identity_profiles_locale_key` (UNIQUE): `UNIQUE (locale)`
- `identity_profiles_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `identity_profiles_locale_key`: `CREATE UNIQUE INDEX identity_profiles_locale_key ON public.identity_profiles USING btree (locale)`
- `identity_profiles_pkey`: `CREATE UNIQUE INDEX identity_profiles_pkey ON public.identity_profiles USING btree (id)`

### `media`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `storage_provider` | `text` | No | — |
| `storage_key` | `text` | No | — |
| `public_url` | `text` | Yes | — |
| `original_name` | `text` | No | — |
| `mime_type` | `text` | No | — |
| `size_bytes` | `integer (int4)` | No | — |
| `alt_ar` | `text` | Yes | — |
| `alt_en` | `text` | Yes | — |
| `uploaded_by` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `blob_data` | `bytea` | Yes | — |

**Constraints**

- `media_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `media_size_bytes_check` (CHECK): `CHECK (size_bytes >= 0)`
- `media_storage_provider_storage_key_key` (UNIQUE): `UNIQUE (storage_provider, storage_key)`
- `media_uploaded_by_fkey` (FOREIGN KEY): `FOREIGN KEY (uploaded_by) REFERENCES admin_users(id) ON DELETE SET NULL`

**Indexes**

- `media_pkey`: `CREATE UNIQUE INDEX media_pkey ON public.media USING btree (id)`
- `media_storage_provider_storage_key_key`: `CREATE UNIQUE INDEX media_storage_provider_storage_key_key ON public.media USING btree (storage_provider, storage_key)`

### `oauth_transactions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `state_hash` | `text` | No | — |
| `visitor_hash` | `text` | No | — |
| `code_verifier` | `text` | No | — |
| `return_path` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `oauth_transactions_pkey` (PRIMARY KEY): `PRIMARY KEY (state_hash)`

**Indexes**

- `idx_oauth_transactions_expiry`: `CREATE INDEX idx_oauth_transactions_expiry ON public.oauth_transactions USING btree (expires_at)`
- `oauth_transactions_pkey`: `CREATE UNIQUE INDEX oauth_transactions_pkey ON public.oauth_transactions USING btree (state_hash)`

### `permissions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `code` | `text` | No | — |
| `description` | `text` | Yes | — |

**Constraints**

- `permissions_code_key` (UNIQUE): `UNIQUE (code)`
- `permissions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `permissions_code_key`: `CREATE UNIQUE INDEX permissions_code_key ON public.permissions USING btree (code)`
- `permissions_pkey`: `CREATE UNIQUE INDEX permissions_pkey ON public.permissions USING btree (id)`

### `project_technologies`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `project_id` | `text` | No | — |
| `technology_id` | `text` | No | — |

**Constraints**

- `project_technologies_pkey` (PRIMARY KEY): `PRIMARY KEY (project_id, technology_id)`
- `project_technologies_project_id_fkey` (FOREIGN KEY): `FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE`
- `project_technologies_technology_id_fkey` (FOREIGN KEY): `FOREIGN KEY (technology_id) REFERENCES technologies(id) ON DELETE CASCADE`

**Indexes**

- `project_technologies_pkey`: `CREATE UNIQUE INDEX project_technologies_pkey ON public.project_technologies USING btree (project_id, technology_id)`

### `projects`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `name` | `text` | No | — |
| `locale` | `text` | No | `'en'::text` |
| `short_description` | `text` | Yes | — |
| `description` | `text` | Yes | — |
| `status` | `text` | No | — |
| `repository_url` | `text` | Yes | — |
| `live_url` | `text` | Yes | — |
| `cover_media_id` | `text` | Yes | — |
| `started_at` | `text` | Yes | — |
| `completed_at` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `name_ar` | `text` | Yes | — |
| `short_description_ar` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |

**Constraints**

- `projects_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `projects_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `projects_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `projects_slug_key` (UNIQUE): `UNIQUE (slug)`
- `projects_status_check` (CHECK): `CHECK (status = ANY (ARRAY['Completed'::text, 'In Progress'::text, 'Experimental'::text, 'Incomplete'::text, 'Paused'::text, 'Planned'::text, 'Archived'::text]))`

**Indexes**

- `idx_projects_published_sort`: `CREATE INDEX idx_projects_published_sort ON public.projects USING btree (is_published, status, sort_order)`
- `projects_pkey`: `CREATE UNIQUE INDEX projects_pkey ON public.projects USING btree (id)`
- `projects_slug_key`: `CREATE UNIQUE INDEX projects_slug_key ON public.projects USING btree (slug)`

### `reactions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `target_type` | `text` | No | — |
| `target_id` | `text` | No | — |
| `follower_id` | `text` | Yes | — |
| `reaction` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `reactions_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE SET NULL`
- `reactions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `reactions_reaction_check` (CHECK): `CHECK (reaction = ANY (ARRAY['like'::text, 'clap'::text]))`
- `reactions_target_type_check` (CHECK): `CHECK (target_type = ANY (ARRAY['article'::text, 'project'::text]))`
- `reactions_target_type_target_id_follower_id_reaction_key` (UNIQUE): `UNIQUE (target_type, target_id, follower_id, reaction)`

**Indexes**

- `reactions_pkey`: `CREATE UNIQUE INDEX reactions_pkey ON public.reactions USING btree (id)`
- `reactions_target_type_target_id_follower_id_reaction_key`: `CREATE UNIQUE INDEX reactions_target_type_target_id_follower_id_reaction_key ON public.reactions USING btree (target_type, target_id, follower_id, reaction)`

### `role_permissions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `role_id` | `text` | No | — |
| `permission_id` | `text` | No | — |

**Constraints**

- `role_permissions_permission_id_fkey` (FOREIGN KEY): `FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE`
- `role_permissions_pkey` (PRIMARY KEY): `PRIMARY KEY (role_id, permission_id)`
- `role_permissions_role_id_fkey` (FOREIGN KEY): `FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE`

**Indexes**

- `role_permissions_pkey`: `CREATE UNIQUE INDEX role_permissions_pkey ON public.role_permissions USING btree (role_id, permission_id)`

### `roles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `description` | `text` | Yes | — |

**Constraints**

- `roles_name_key` (UNIQUE): `UNIQUE (name)`
- `roles_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `roles_name_key`: `CREATE UNIQUE INDEX roles_name_key ON public.roles USING btree (name)`
- `roles_pkey`: `CREATE UNIQUE INDEX roles_pkey ON public.roles USING btree (id)`

### `site_settings`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `key` | `text` | No | — |
| `value_json` | `text` | No | — |
| `updated_by` | `text` | Yes | — |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `site_settings_pkey` (PRIMARY KEY): `PRIMARY KEY (key)`
- `site_settings_updated_by_fkey` (FOREIGN KEY): `FOREIGN KEY (updated_by) REFERENCES admin_users(id) ON DELETE SET NULL`

**Indexes**

- `idx_site_settings_rate_limit_expiry`: `CREATE INDEX idx_site_settings_rate_limit_expiry ON public.site_settings USING btree (updated_at) WHERE (key ~~ 'rl:%'::text)`
- `site_settings_pkey`: `CREATE UNIQUE INDEX site_settings_pkey ON public.site_settings USING btree (key)`

### `skills`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `locale` | `text` | No | `'en'::text` |
| `category` | `text` | No | — |
| `proficiency` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |

**Constraints**

- `skills_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `skills_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `skills_name_locale_key` (UNIQUE): `UNIQUE (name, locale)`
- `skills_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `skills_proficiency_check` (CHECK): `CHECK (proficiency = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text, 'not_specified'::text]))`

**Indexes**

- `skills_name_locale_key`: `CREATE UNIQUE INDEX skills_name_locale_key ON public.skills USING btree (name, locale)`
- `skills_pkey`: `CREATE UNIQUE INDEX skills_pkey ON public.skills USING btree (id)`

### `technologies`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `category` | `text` | Yes | — |
| `logo_url` | `text` | Yes | — |
| `website_url` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `archived` | `integer (int4)` | No | `0` |

**Constraints**

- `technologies_archived_check` (CHECK): `CHECK (archived = ANY (ARRAY[0, 1]))`
- `technologies_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `technologies_name_key` (UNIQUE): `UNIQUE (name)`
- `technologies_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `idx_technologies_public`: `CREATE INDEX idx_technologies_public ON public.technologies USING btree (is_published, archived, name)`
- `technologies_name_key`: `CREATE UNIQUE INDEX technologies_name_key ON public.technologies USING btree (name)`
- `technologies_pkey`: `CREATE UNIQUE INDEX technologies_pkey ON public.technologies USING btree (id)`


## Staging — mghal-content-catalog-staging-2026-12-18

- Tables represented: 40
- Columns: 416
- Constraints: 139
- Indexes: 92

### `_mghal_migrations`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `checksum` | `text` | No | — |
| `applied_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `_mghal_migrations_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `_mghal_migrations_pkey`: `CREATE UNIQUE INDEX _mghal_migrations_pkey ON public._mghal_migrations USING btree (id)`

### `achievements`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `description` | `text` | Yes | — |
| `achieved_at` | `text` | Yes | — |
| `related_project_id` | `text` | Yes | — |
| `media_id` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `sort_order` | `integer (int4)` | No | `0` |
| `title_ar` | `text` | Yes | — |
| `title_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `description_en` | `text` | Yes | — |

**Constraints**

- `achievements_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `achievements_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `achievements_related_project_id_fkey` (FOREIGN KEY): `FOREIGN KEY (related_project_id) REFERENCES projects(id) ON DELETE SET NULL`
- `achievements_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `achievements_pkey`: `CREATE UNIQUE INDEX achievements_pkey ON public.achievements USING btree (id)`
- `achievements_slug_key`: `CREATE UNIQUE INDEX achievements_slug_key ON public.achievements USING btree (slug)`

### `admin_sessions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `user_id` | `text` | No | — |
| `token_hash` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `revoked_at` | `text` | Yes | — |
| `ip_hash` | `text` | Yes | — |
| `user_agent` | `text` | Yes | — |

**Constraints**

- `admin_sessions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `admin_sessions_token_hash_key` (UNIQUE): `UNIQUE (token_hash)`
- `admin_sessions_user_id_fkey` (FOREIGN KEY): `FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE`

**Indexes**

- `admin_sessions_pkey`: `CREATE UNIQUE INDEX admin_sessions_pkey ON public.admin_sessions USING btree (id)`
- `admin_sessions_token_hash_key`: `CREATE UNIQUE INDEX admin_sessions_token_hash_key ON public.admin_sessions USING btree (token_hash)`
- `idx_sessions_user_expiry`: `CREATE INDEX idx_sessions_user_expiry ON public.admin_sessions USING btree (user_id, expires_at)`

### `admin_user_roles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `user_id` | `text` | No | — |
| `role_id` | `text` | No | — |

**Constraints**

- `admin_user_roles_pkey` (PRIMARY KEY): `PRIMARY KEY (user_id, role_id)`
- `admin_user_roles_role_id_fkey` (FOREIGN KEY): `FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE`
- `admin_user_roles_user_id_fkey` (FOREIGN KEY): `FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE`

**Indexes**

- `admin_user_roles_pkey`: `CREATE UNIQUE INDEX admin_user_roles_pkey ON public.admin_user_roles USING btree (user_id, role_id)`

### `admin_users`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `email` | `text` | No | — |
| `password_hash` | `text` | No | — |
| `display_name` | `text` | No | — |
| `status` | `text` | No | `'active'::text` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `last_login_at` | `text` | Yes | — |

**Constraints**

- `admin_users_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `admin_users_status_check` (CHECK): `CHECK (status = ANY (ARRAY['active'::text, 'disabled'::text, 'locked'::text]))`

**Indexes**

- `admin_users_pkey`: `CREATE UNIQUE INDEX admin_users_pkey ON public.admin_users USING btree (id)`
- `idx_admin_users_email_lower`: `CREATE UNIQUE INDEX idx_admin_users_email_lower ON public.admin_users USING btree (lower(email))`

### `analytics_events`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `event_type` | `text` | No | — |
| `path` | `text` | No | — |
| `target_type` | `text` | Yes | — |
| `target_id` | `text` | Yes | — |
| `referrer_host` | `text` | Yes | — |
| `session_hash` | `text` | Yes | — |
| `country_code` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `analytics_events_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `analytics_events_pkey`: `CREATE UNIQUE INDEX analytics_events_pkey ON public.analytics_events USING btree (id)`
- `idx_analytics_created`: `CREATE INDEX idx_analytics_created ON public.analytics_events USING btree (created_at DESC)`
- `idx_analytics_target`: `CREATE INDEX idx_analytics_target ON public.analytics_events USING btree (target_type, target_id, created_at DESC)`

### `article_categories`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `name_en` | `text` | No | — |

**Constraints**

- `article_categories_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `article_categories_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `article_categories_pkey`: `CREATE UNIQUE INDEX article_categories_pkey ON public.article_categories USING btree (id)`
- `article_categories_slug_key`: `CREATE UNIQUE INDEX article_categories_slug_key ON public.article_categories USING btree (slug)`

### `articles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `locale` | `text` | No | — |
| `title` | `text` | No | — |
| `excerpt` | `text` | Yes | — |
| `body` | `text` | No | — |
| `status` | `text` | No | `'Draft'::text` |
| `category_id` | `text` | Yes | — |
| `cover_media_id` | `text` | Yes | — |
| `seo_title` | `text` | Yes | — |
| `seo_description` | `text` | Yes | — |
| `canonical_url` | `text` | Yes | — |
| `scheduled_at` | `text` | Yes | — |
| `published_at` | `text` | Yes | — |
| `author_id` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `articles_author_id_fkey` (FOREIGN KEY): `FOREIGN KEY (author_id) REFERENCES admin_users(id) ON DELETE SET NULL`
- `articles_category_id_fkey` (FOREIGN KEY): `FOREIGN KEY (category_id) REFERENCES article_categories(id) ON DELETE SET NULL`
- `articles_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `articles_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `articles_slug_key` (UNIQUE): `UNIQUE (slug)`
- `articles_status_check` (CHECK): `CHECK (status = ANY (ARRAY['Draft'::text, 'Scheduled'::text, 'Published'::text, 'Archived'::text]))`

**Indexes**

- `articles_pkey`: `CREATE UNIQUE INDEX articles_pkey ON public.articles USING btree (id)`
- `articles_slug_key`: `CREATE UNIQUE INDEX articles_slug_key ON public.articles USING btree (slug)`
- `idx_articles_status_publish`: `CREATE INDEX idx_articles_status_publish ON public.articles USING btree (status, published_at DESC)`

### `audit_logs`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `actor_user_id` | `text` | Yes | — |
| `action` | `text` | No | — |
| `resource_type` | `text` | No | — |
| `resource_id` | `text` | Yes | — |
| `before_json` | `text` | Yes | — |
| `after_json` | `text` | Yes | — |
| `request_id` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `audit_logs_actor_user_id_fkey` (FOREIGN KEY): `FOREIGN KEY (actor_user_id) REFERENCES admin_users(id) ON DELETE SET NULL`
- `audit_logs_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `audit_logs_pkey`: `CREATE UNIQUE INDEX audit_logs_pkey ON public.audit_logs USING btree (id)`
- `idx_audit_created`: `CREATE INDEX idx_audit_created ON public.audit_logs USING btree (created_at DESC)`

### `certificates`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `issuer` | `text` | No | — |
| `category` | `text` | No | — |
| `credential_id` | `text` | Yes | — |
| `issued_at` | `text` | Yes | — |
| `expires_at` | `text` | Yes | — |
| `verification_url` | `text` | Yes | — |
| `image_media_id` | `text` | Yes | — |
| `pdf_media_id` | `text` | Yes | — |
| `qr_url` | `text` | Yes | — |
| `description` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `sort_order` | `integer (int4)` | No | `0` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `title_ar` | `text` | Yes | — |
| `title_en` | `text` | Yes | — |
| `issuer_ar` | `text` | Yes | — |
| `issuer_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `description_en` | `text` | Yes | — |
| `badge_image_url` | `text` | Yes | — |
| `source_file_url` | `text` | Yes | — |
| `preview_image_url` | `text` | Yes | — |
| `tags_ar` | `jsonb` | No | `'[]'::jsonb` |
| `tags_en` | `jsonb` | No | `'[]'::jsonb` |
| `badge_skills_ar` | `jsonb` | No | `'[]'::jsonb` |
| `badge_skills_en` | `jsonb` | No | `'[]'::jsonb` |
| `trainer` | `text` | Yes | — |
| `program` | `text` | Yes | — |
| `credential_kind` | `text` | Yes | — |
| `platform_date` | `text` | Yes | — |
| `team_name` | `text` | Yes | — |
| `project_name` | `text` | Yes | — |
| `source_key` | `text` | Yes | — |
| `provider_key` | `text` | Yes | — |
| `display_date_ar` | `text` | Yes | — |
| `display_date_en` | `text` | Yes | — |

**Constraints**

- `certificates_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `certificates_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `certificates_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `certificates_pkey`: `CREATE UNIQUE INDEX certificates_pkey ON public.certificates USING btree (id)`
- `certificates_slug_key`: `CREATE UNIQUE INDEX certificates_slug_key ON public.certificates USING btree (slug)`
- `idx_certificates_credential_id_unique`: `CREATE UNIQUE INDEX idx_certificates_credential_id_unique ON public.certificates USING btree (credential_id) WHERE (credential_id IS NOT NULL)`
- `idx_certificates_published_sort`: `CREATE INDEX idx_certificates_published_sort ON public.certificates USING btree (is_published, sort_order)`
- `idx_certificates_source_key_unique`: `CREATE UNIQUE INDEX idx_certificates_source_key_unique ON public.certificates USING btree (source_key) WHERE (source_key IS NOT NULL)`

### `comments`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `article_id` | `text` | No | — |
| `follower_id` | `text` | Yes | — |
| `body` | `text` | No | — |
| `status` | `text` | No | `'pending'::text` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `comments_article_id_fkey` (FOREIGN KEY): `FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE`
- `comments_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE SET NULL`
- `comments_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `comments_status_check` (CHECK): `CHECK (status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text, 'spam'::text]))`

**Indexes**

- `comments_pkey`: `CREATE UNIQUE INDEX comments_pkey ON public.comments USING btree (id)`

### `contact_messages`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `sender_name` | `text` | No | — |
| `sender_email` | `text` | No | — |
| `subject` | `text` | No | — |
| `message` | `text` | No | — |
| `locale` | `text` | No | — |
| `status` | `text` | No | `'new'::text` |
| `consent_at` | `text` | No | — |
| `admin_note` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `contact_messages_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `contact_messages_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `contact_messages_status_check` (CHECK): `CHECK (status = ANY (ARRAY['new'::text, 'read'::text, 'replied'::text, 'archived'::text]))`

**Indexes**

- `contact_messages_pkey`: `CREATE UNIQUE INDEX contact_messages_pkey ON public.contact_messages USING btree (id)`
- `idx_contact_messages_created`: `CREATE INDEX idx_contact_messages_created ON public.contact_messages USING btree (created_at DESC)`
- `idx_contact_messages_status_created`: `CREATE INDEX idx_contact_messages_status_created ON public.contact_messages USING btree (status, created_at DESC)`

### `credly_skill_wallet`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name_en` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `source_url` | `text` | No | — |
| `source_kind` | `text` | No | `'credly-public-wallet'::text` |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |

**Constraints**

- `credly_skill_wallet_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `credly_skill_wallet_name_en_key` (UNIQUE): `UNIQUE (name_en)`
- `credly_skill_wallet_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `credly_skill_wallet_name_en_key`: `CREATE UNIQUE INDEX credly_skill_wallet_name_en_key ON public.credly_skill_wallet USING btree (name_en)`
- `credly_skill_wallet_pkey`: `CREATE UNIQUE INDEX credly_skill_wallet_pkey ON public.credly_skill_wallet USING btree (id)`

### `daily_posts`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `body` | `text` | No | — |
| `tag` | `text` | No | — |
| `location` | `text` | Yes | — |
| `image_url` | `text` | Yes | — |
| `is_story` | `boolean (bool)` | No | `false` |
| `likes_count` | `integer (int4)` | No | `0` |
| `created_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |
| `media_type` | `text` | No | `'image'::text` |
| `is_reel` | `boolean (bool)` | No | `false` |
| `project_url` | `text` | Yes | — |
| `project_slug` | `text` | Yes | — |

**Constraints**

- `daily_posts_likes_count_check` (CHECK): `CHECK (likes_count >= 0)`
- `daily_posts_media_type_check` (CHECK): `CHECK (media_type = ANY (ARRAY['image'::text, 'video'::text]))`
- `daily_posts_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `daily_posts_slug_key` (UNIQUE): `UNIQUE (slug)`
- `daily_posts_tag_check` (CHECK): `CHECK (tag = ANY (ARRAY['يوميات'::text, 'تطوير'::text, 'مشاريع'::text]))`

**Indexes**

- `daily_posts_pkey`: `CREATE UNIQUE INDEX daily_posts_pkey ON public.daily_posts USING btree (id)`
- `daily_posts_slug_key`: `CREATE UNIQUE INDEX daily_posts_slug_key ON public.daily_posts USING btree (slug)`
- `idx_daily_posts_created_at`: `CREATE INDEX idx_daily_posts_created_at ON public.daily_posts USING btree (created_at DESC)`
- `idx_daily_posts_project_reels`: `CREATE INDEX idx_daily_posts_project_reels ON public.daily_posts USING btree (project_slug, created_at DESC) WHERE (is_reel = true)`
- `idx_daily_posts_project_stories`: `CREATE INDEX idx_daily_posts_project_stories ON public.daily_posts USING btree (project_slug, created_at DESC) WHERE (is_story = true)`
- `idx_daily_posts_reels_created`: `CREATE INDEX idx_daily_posts_reels_created ON public.daily_posts USING btree (created_at DESC) WHERE (is_reel = true)`
- `idx_daily_posts_tag_created`: `CREATE INDEX idx_daily_posts_tag_created ON public.daily_posts USING btree (tag, created_at DESC)`

### `education`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `institution` | `text` | No | — |
| `degree` | `text` | Yes | — |
| `field_of_study` | `text` | Yes | — |
| `location` | `text` | Yes | — |
| `start_date` | `text` | Yes | — |
| `end_date` | `text` | Yes | — |
| `status` | `text` | No | `'in_progress'::text` |
| `description` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `institution_id` | `text` | Yes | — |
| `institution_ar` | `text` | Yes | — |
| `degree_ar` | `text` | Yes | — |
| `field_of_study_ar` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `location_ar` | `text` | Yes | — |

**Constraints**

- `education_institution_id_fkey` (FOREIGN KEY): `FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL`
- `education_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `education_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `education_status_check` (CHECK): `CHECK (status = ANY (ARRAY['in_progress'::text, 'completed'::text, 'paused'::text]))`

**Indexes**

- `education_pkey`: `CREATE UNIQUE INDEX education_pkey ON public.education USING btree (id)`

### `follower_identities`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `provider` | `text` | No | — |
| `provider_subject` | `text` | No | — |
| `email` | `text` | No | — |
| `email_verified` | `integer (int4)` | No | `0` |
| `display_name` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `follower_identities_email_verified_check` (CHECK): `CHECK (email_verified = ANY (ARRAY[0, 1]))`
- `follower_identities_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_identities_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `follower_identities_provider_check` (CHECK): `CHECK (provider = 'google'::text)`
- `follower_identities_provider_email_key` (UNIQUE): `UNIQUE (provider, email)`
- `follower_identities_provider_provider_subject_key` (UNIQUE): `UNIQUE (provider, provider_subject)`

**Indexes**

- `follower_identities_pkey`: `CREATE UNIQUE INDEX follower_identities_pkey ON public.follower_identities USING btree (id)`
- `follower_identities_provider_email_key`: `CREATE UNIQUE INDEX follower_identities_provider_email_key ON public.follower_identities USING btree (provider, email)`
- `follower_identities_provider_provider_subject_key`: `CREATE UNIQUE INDEX follower_identities_provider_provider_subject_key ON public.follower_identities USING btree (provider, provider_subject)`
- `idx_follower_identities_follower`: `CREATE INDEX idx_follower_identities_follower ON public.follower_identities USING btree (follower_id)`

### `follower_identity_sessions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `visitor_hash` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `follower_identity_sessions_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_identity_sessions_pkey` (PRIMARY KEY): `PRIMARY KEY (visitor_hash)`

**Indexes**

- `follower_identity_sessions_pkey`: `CREATE UNIQUE INDEX follower_identity_sessions_pkey ON public.follower_identity_sessions USING btree (visitor_hash)`
- `idx_follower_identity_sessions_follower`: `CREATE INDEX idx_follower_identity_sessions_follower ON public.follower_identity_sessions USING btree (follower_id)`

### `follower_project_follows`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `follower_id` | `text` | No | — |
| `project_slug` | `text` | No | — |
| `created_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `follower_project_follows_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_project_follows_pkey` (PRIMARY KEY): `PRIMARY KEY (follower_id, project_slug)`
- `follower_project_follows_project_slug_check` (CHECK): `CHECK (project_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'::text)`

**Indexes**

- `follower_project_follows_pkey`: `CREATE UNIQUE INDEX follower_project_follows_pkey ON public.follower_project_follows USING btree (follower_id, project_slug)`
- `idx_follower_project_follows_project`: `CREATE INDEX idx_follower_project_follows_project ON public.follower_project_follows USING btree (project_slug, created_at DESC)`

### `follower_tokens`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `token_hash` | `text` | No | — |
| `purpose` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `used_at` | `text` | Yes | — |

**Constraints**

- `follower_tokens_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE CASCADE`
- `follower_tokens_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `follower_tokens_purpose_check` (CHECK): `CHECK (purpose = ANY (ARRAY['verify'::text, 'unsubscribe'::text]))`
- `follower_tokens_token_hash_key` (UNIQUE): `UNIQUE (token_hash)`

**Indexes**

- `follower_tokens_pkey`: `CREATE UNIQUE INDEX follower_tokens_pkey ON public.follower_tokens USING btree (id)`
- `follower_tokens_token_hash_key`: `CREATE UNIQUE INDEX follower_tokens_token_hash_key ON public.follower_tokens USING btree (token_hash)`
- `idx_follower_tokens_lookup`: `CREATE INDEX idx_follower_tokens_lookup ON public.follower_tokens USING btree (token_hash, expires_at)`

### `followers`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `email_hash` | `text` | Yes | — |
| `email_ciphertext` | `text` | Yes | — |
| `display_name` | `text` | Yes | — |
| `status` | `text` | No | `'active'::text` |
| `verified_at` | `text` | Yes | — |
| `consent_at` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `unsubscribed_at` | `text` | Yes | — |

**Constraints**

- `followers_email_hash_key` (UNIQUE): `UNIQUE (email_hash)`
- `followers_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `followers_status_check` (CHECK): `CHECK (status = ANY (ARRAY['active'::text, 'unverified'::text, 'unsubscribed'::text, 'blocked'::text]))`

**Indexes**

- `followers_email_hash_key`: `CREATE UNIQUE INDEX followers_email_hash_key ON public.followers USING btree (email_hash)`
- `followers_pkey`: `CREATE UNIQUE INDEX followers_pkey ON public.followers USING btree (id)`
- `idx_followers_status_created`: `CREATE INDEX idx_followers_status_created ON public.followers USING btree (status, created_at DESC)`

### `identity_profiles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `locale` | `text` | No | — |
| `full_name` | `text` | No | — |
| `professional_title` | `text` | No | — |
| `headline` | `text` | Yes | — |
| `biography` | `text` | Yes | — |
| `location` | `text` | Yes | — |
| `avatar_media_id` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `avatar_url` | `text` | Yes | — |
| `alternate_names` | `jsonb` | No | `'[]'::jsonb` |

**Constraints**

- `identity_profiles_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `identity_profiles_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `identity_profiles_locale_key` (UNIQUE): `UNIQUE (locale)`
- `identity_profiles_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `identity_profiles_locale_key`: `CREATE UNIQUE INDEX identity_profiles_locale_key ON public.identity_profiles USING btree (locale)`
- `identity_profiles_pkey`: `CREATE UNIQUE INDEX identity_profiles_pkey ON public.identity_profiles USING btree (id)`

### `institution_people`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `institution_id` | `text` | No | — |
| `person_name_en` | `text` | No | — |
| `person_name_ar` | `text` | No | — |
| `role_en` | `text` | No | — |
| `role_ar` | `text` | No | — |
| `relation_type` | `text` | No | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |

**Constraints**

- `institution_people_institution_id_fkey` (FOREIGN KEY): `FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE`
- `institution_people_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `institution_people_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `institution_people_relation_type_check` (CHECK): `CHECK (relation_type = ANY (ARRAY['student'::text, 'co_founder'::text, 'founder'::text, 'member'::text, 'other'::text]))`

**Indexes**

- `institution_people_pkey`: `CREATE UNIQUE INDEX institution_people_pkey ON public.institution_people USING btree (id)`

### `institution_repositories`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `institution_id` | `text` | No | — |
| `repository_owner` | `text` | No | — |
| `repository_name` | `text` | No | — |
| `product_name_en` | `text` | No | — |
| `product_name_ar` | `text` | No | — |
| `repository_url` | `text` | No | — |
| `readme_url` | `text` | Yes | — |
| `description_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `stack_json` | `jsonb` | No | `'[]'::jsonb` |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |

**Constraints**

- `institution_repositories_institution_id_fkey` (FOREIGN KEY): `FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE`
- `institution_repositories_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `institution_repositories_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `institution_repositories_repository_owner_repository_name_key` (UNIQUE): `UNIQUE (repository_owner, repository_name)`

**Indexes**

- `institution_repositories_pkey`: `CREATE UNIQUE INDEX institution_repositories_pkey ON public.institution_repositories USING btree (id)`
- `institution_repositories_repository_owner_repository_name_key`: `CREATE UNIQUE INDEX institution_repositories_repository_owner_repository_name_key ON public.institution_repositories USING btree (repository_owner, repository_name)`

### `institutions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `kind` | `text` | No | — |
| `name_en` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `description_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `location_en` | `text` | Yes | — |
| `location_ar` | `text` | Yes | — |
| `website_url` | `text` | Yes | — |
| `github_url` | `text` | Yes | — |
| `ror_identifier` | `text` | Yes | — |
| `logo_url` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `updated_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `institutions_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `institutions_kind_check` (CHECK): `CHECK (kind = ANY (ARRAY['educational_institution'::text, 'independent_initiative'::text]))`
- `institutions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `institutions_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `institutions_pkey`: `CREATE UNIQUE INDEX institutions_pkey ON public.institutions USING btree (id)`
- `institutions_slug_key`: `CREATE UNIQUE INDEX institutions_slug_key ON public.institutions USING btree (slug)`

### `learning_progress`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `name_en` | `text` | No | — |
| `progress_percent` | `integer (int4)` | No | `0` |
| `duration` | `text` | Yes | — |
| `difficulty` | `text` | Yes | — |
| `course_url` | `text` | No | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `updated_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `learning_progress_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `learning_progress_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `learning_progress_progress_percent_check` (CHECK): `CHECK (progress_percent >= 0 AND progress_percent <= 100)`

**Indexes**

- `learning_progress_pkey`: `CREATE UNIQUE INDEX learning_progress_pkey ON public.learning_progress USING btree (id)`

### `media`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `storage_provider` | `text` | No | — |
| `storage_key` | `text` | No | — |
| `public_url` | `text` | Yes | — |
| `original_name` | `text` | No | — |
| `mime_type` | `text` | No | — |
| `size_bytes` | `integer (int4)` | No | — |
| `alt_ar` | `text` | Yes | — |
| `alt_en` | `text` | Yes | — |
| `uploaded_by` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `blob_data` | `bytea` | Yes | — |

**Constraints**

- `media_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `media_size_bytes_check` (CHECK): `CHECK (size_bytes >= 0)`
- `media_storage_provider_storage_key_key` (UNIQUE): `UNIQUE (storage_provider, storage_key)`
- `media_uploaded_by_fkey` (FOREIGN KEY): `FOREIGN KEY (uploaded_by) REFERENCES admin_users(id) ON DELETE SET NULL`

**Indexes**

- `media_pkey`: `CREATE UNIQUE INDEX media_pkey ON public.media USING btree (id)`
- `media_storage_provider_storage_key_key`: `CREATE UNIQUE INDEX media_storage_provider_storage_key_key ON public.media USING btree (storage_provider, storage_key)`

### `oauth_transactions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `state_hash` | `text` | No | — |
| `visitor_hash` | `text` | No | — |
| `code_verifier` | `text` | No | — |
| `return_path` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `oauth_transactions_pkey` (PRIMARY KEY): `PRIMARY KEY (state_hash)`

**Indexes**

- `idx_oauth_transactions_expiry`: `CREATE INDEX idx_oauth_transactions_expiry ON public.oauth_transactions USING btree (expires_at)`
- `oauth_transactions_pkey`: `CREATE UNIQUE INDEX oauth_transactions_pkey ON public.oauth_transactions USING btree (state_hash)`

### `organization_repositories`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `organization_id` | `text` | No | — |
| `repository_owner` | `text` | No | — |
| `repository_name` | `text` | No | — |
| `product_name_en` | `text` | No | — |
| `product_name_ar` | `text` | No | — |
| `repository_url` | `text` | No | — |
| `readme_url` | `text` | Yes | — |
| `category_en` | `text` | Yes | — |
| `category_ar` | `text` | Yes | — |
| `description_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `status_en` | `text` | Yes | — |
| `status_ar` | `text` | Yes | — |
| `note_en` | `text` | Yes | — |
| `note_ar` | `text` | Yes | — |
| `default_branch` | `text` | No | `'main'::text` |
| `visibility` | `text` | No | `'public'::text` |
| `archived` | `integer (int4)` | No | `0` |
| `stack_json` | `jsonb` | No | `'[]'::jsonb` |
| `image_url` | `text` | Yes | — |
| `image_alt_en` | `text` | Yes | — |
| `linked_project_id` | `text` | Yes | — |
| `source_url` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `updated_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `organization_repositories_archived_check` (CHECK): `CHECK (archived = ANY (ARRAY[0, 1]))`
- `organization_repositories_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `organization_repositories_linked_project_id_fkey` (FOREIGN KEY): `FOREIGN KEY (linked_project_id) REFERENCES projects(id) ON DELETE SET NULL`
- `organization_repositories_organization_id_fkey` (FOREIGN KEY): `FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE RESTRICT`
- `organization_repositories_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `organization_repositories_repository_owner_repository_name_key` (UNIQUE): `UNIQUE (repository_owner, repository_name)`
- `organization_repositories_visibility_check` (CHECK): `CHECK (visibility = ANY (ARRAY['public'::text, 'private'::text, 'internal'::text]))`

**Indexes**

- `idx_org_repositories_org_sort`: `CREATE INDEX idx_org_repositories_org_sort ON public.organization_repositories USING btree (organization_id, is_published, sort_order)`
- `organization_repositories_pkey`: `CREATE UNIQUE INDEX organization_repositories_pkey ON public.organization_repositories USING btree (id)`
- `organization_repositories_repository_owner_repository_name_key`: `CREATE UNIQUE INDEX organization_repositories_repository_owner_repository_name_key ON public.organization_repositories USING btree (repository_owner, repository_name)`

### `organizations`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `name_en` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `tagline_en` | `text` | Yes | — |
| `tagline_ar` | `text` | Yes | — |
| `description_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `mission_en` | `text` | Yes | — |
| `mission_ar` | `text` | Yes | — |
| `github_url` | `text` | Yes | — |
| `website_url` | `text` | Yes | — |
| `logo_url` | `text` | Yes | — |
| `contact_email` | `text` | Yes | — |
| `focus_en` | `jsonb` | No | `'[]'::jsonb` |
| `focus_ar` | `jsonb` | No | `'[]'::jsonb` |
| `public_repository_count` | `integer (int4)` | No | `0` |
| `project_count` | `integer (int4)` | No | `0` |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `created_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |
| `updated_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `organizations_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `organizations_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `organizations_project_count_check` (CHECK): `CHECK (project_count >= 0)`
- `organizations_public_repository_count_check` (CHECK): `CHECK (public_repository_count >= 0)`
- `organizations_slug_key` (UNIQUE): `UNIQUE (slug)`

**Indexes**

- `organizations_pkey`: `CREATE UNIQUE INDEX organizations_pkey ON public.organizations USING btree (id)`
- `organizations_slug_key`: `CREATE UNIQUE INDEX organizations_slug_key ON public.organizations USING btree (slug)`

### `permissions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `code` | `text` | No | — |
| `description` | `text` | Yes | — |

**Constraints**

- `permissions_code_key` (UNIQUE): `UNIQUE (code)`
- `permissions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `permissions_code_key`: `CREATE UNIQUE INDEX permissions_code_key ON public.permissions USING btree (code)`
- `permissions_pkey`: `CREATE UNIQUE INDEX permissions_pkey ON public.permissions USING btree (id)`

### `profile_links`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `platform` | `text` | No | — |
| `label_en` | `text` | No | — |
| `label_ar` | `text` | No | — |
| `url` | `text` | No | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |

**Constraints**

- `profile_links_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `profile_links_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `profile_links_platform_key` (UNIQUE): `UNIQUE (platform)`

**Indexes**

- `profile_links_pkey`: `CREATE UNIQUE INDEX profile_links_pkey ON public.profile_links USING btree (id)`
- `profile_links_platform_key`: `CREATE UNIQUE INDEX profile_links_platform_key ON public.profile_links USING btree (platform)`

### `project_technologies`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `project_id` | `text` | No | — |
| `technology_id` | `text` | No | — |

**Constraints**

- `project_technologies_pkey` (PRIMARY KEY): `PRIMARY KEY (project_id, technology_id)`
- `project_technologies_project_id_fkey` (FOREIGN KEY): `FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE`
- `project_technologies_technology_id_fkey` (FOREIGN KEY): `FOREIGN KEY (technology_id) REFERENCES technologies(id) ON DELETE CASCADE`

**Indexes**

- `project_technologies_pkey`: `CREATE UNIQUE INDEX project_technologies_pkey ON public.project_technologies USING btree (project_id, technology_id)`

### `projects`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `name` | `text` | No | — |
| `locale` | `text` | No | `'en'::text` |
| `short_description` | `text` | Yes | — |
| `description` | `text` | Yes | — |
| `status` | `text` | No | — |
| `repository_url` | `text` | Yes | — |
| `live_url` | `text` | Yes | — |
| `cover_media_id` | `text` | Yes | — |
| `started_at` | `text` | Yes | — |
| `completed_at` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `name_ar` | `text` | Yes | — |
| `short_description_ar` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `readme_url` | `text` | Yes | — |
| `repository_owner` | `text` | Yes | — |
| `repository_name` | `text` | Yes | — |
| `category` | `text` | Yes | — |
| `category_ar` | `text` | Yes | — |
| `stack_json` | `jsonb` | No | `'[]'::jsonb` |
| `division` | `text` | Yes | — |
| `evidence_level` | `text` | Yes | — |
| `ownership_type` | `text` | Yes | — |
| `is_visible_in_portfolio` | `integer (int4)` | No | `0` |
| `label_ar` | `text` | Yes | — |
| `label_en` | `text` | Yes | — |
| `status_label_ar` | `text` | Yes | — |
| `status_label_en` | `text` | Yes | — |

**Constraints**

- `projects_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `projects_is_visible_in_portfolio_check` (CHECK): `CHECK (is_visible_in_portfolio = ANY (ARRAY[0, 1]))`
- `projects_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `projects_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `projects_slug_key` (UNIQUE): `UNIQUE (slug)`
- `projects_status_check` (CHECK): `CHECK (status = ANY (ARRAY['Completed'::text, 'In Progress'::text, 'Experimental'::text, 'Incomplete'::text, 'Paused'::text, 'Planned'::text, 'Archived'::text]))`

**Indexes**

- `idx_projects_portfolio_visible`: `CREATE INDEX idx_projects_portfolio_visible ON public.projects USING btree (is_visible_in_portfolio, is_published, sort_order)`
- `idx_projects_published_sort`: `CREATE INDEX idx_projects_published_sort ON public.projects USING btree (is_published, status, sort_order)`
- `projects_pkey`: `CREATE UNIQUE INDEX projects_pkey ON public.projects USING btree (id)`
- `projects_slug_key`: `CREATE UNIQUE INDEX projects_slug_key ON public.projects USING btree (slug)`

### `reactions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `target_type` | `text` | No | — |
| `target_id` | `text` | No | — |
| `follower_id` | `text` | Yes | — |
| `reaction` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `reactions_follower_id_fkey` (FOREIGN KEY): `FOREIGN KEY (follower_id) REFERENCES followers(id) ON DELETE SET NULL`
- `reactions_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `reactions_reaction_check` (CHECK): `CHECK (reaction = ANY (ARRAY['like'::text, 'clap'::text]))`
- `reactions_target_type_check` (CHECK): `CHECK (target_type = ANY (ARRAY['article'::text, 'project'::text]))`
- `reactions_target_type_target_id_follower_id_reaction_key` (UNIQUE): `UNIQUE (target_type, target_id, follower_id, reaction)`

**Indexes**

- `reactions_pkey`: `CREATE UNIQUE INDEX reactions_pkey ON public.reactions USING btree (id)`
- `reactions_target_type_target_id_follower_id_reaction_key`: `CREATE UNIQUE INDEX reactions_target_type_target_id_follower_id_reaction_key ON public.reactions USING btree (target_type, target_id, follower_id, reaction)`

### `resume_sections`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `section_key` | `text` | No | — |
| `locale` | `text` | No | — |
| `title` | `text` | No | — |
| `subtitle` | `text` | Yes | — |
| `body` | `text` | Yes | — |
| `content_json` | `jsonb` | No | `'{}'::jsonb` |
| `source_url` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `updated_at` | `timestamp with time zone (timestamptz)` | No | `CURRENT_TIMESTAMP` |

**Constraints**

- `resume_sections_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `resume_sections_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `resume_sections_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `resume_sections_section_key_locale_key` (UNIQUE): `UNIQUE (section_key, locale)`

**Indexes**

- `resume_sections_pkey`: `CREATE UNIQUE INDEX resume_sections_pkey ON public.resume_sections USING btree (id)`
- `resume_sections_section_key_locale_key`: `CREATE UNIQUE INDEX resume_sections_section_key_locale_key ON public.resume_sections USING btree (section_key, locale)`

### `role_permissions`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `role_id` | `text` | No | — |
| `permission_id` | `text` | No | — |

**Constraints**

- `role_permissions_permission_id_fkey` (FOREIGN KEY): `FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE`
- `role_permissions_pkey` (PRIMARY KEY): `PRIMARY KEY (role_id, permission_id)`
- `role_permissions_role_id_fkey` (FOREIGN KEY): `FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE`

**Indexes**

- `role_permissions_pkey`: `CREATE UNIQUE INDEX role_permissions_pkey ON public.role_permissions USING btree (role_id, permission_id)`

### `roles`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `description` | `text` | Yes | — |

**Constraints**

- `roles_name_key` (UNIQUE): `UNIQUE (name)`
- `roles_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `roles_name_key`: `CREATE UNIQUE INDEX roles_name_key ON public.roles USING btree (name)`
- `roles_pkey`: `CREATE UNIQUE INDEX roles_pkey ON public.roles USING btree (id)`

### `site_settings`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `key` | `text` | No | — |
| `value_json` | `text` | No | — |
| `updated_by` | `text` | Yes | — |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

- `site_settings_pkey` (PRIMARY KEY): `PRIMARY KEY (key)`
- `site_settings_updated_by_fkey` (FOREIGN KEY): `FOREIGN KEY (updated_by) REFERENCES admin_users(id) ON DELETE SET NULL`

**Indexes**

- `idx_site_settings_rate_limit_expiry`: `CREATE INDEX idx_site_settings_rate_limit_expiry ON public.site_settings USING btree (updated_at) WHERE (key ~~ 'rl:%'::text)`
- `site_settings_pkey`: `CREATE UNIQUE INDEX site_settings_pkey ON public.site_settings USING btree (key)`

### `skills`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `locale` | `text` | No | `'en'::text` |
| `category` | `text` | No | — |
| `proficiency` | `text` | Yes | — |
| `sort_order` | `integer (int4)` | No | `0` |
| `is_published` | `integer (int4)` | No | `1` |
| `name_ar` | `text` | Yes | — |
| `display_group` | `text` | Yes | — |
| `display_group_ar` | `text` | Yes | — |
| `display_group_en` | `text` | Yes | — |
| `evidence_type` | `text` | Yes | — |
| `source_note` | `text` | Yes | — |

**Constraints**

- `skills_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `skills_locale_check` (CHECK): `CHECK (locale = ANY (ARRAY['ar'::text, 'en'::text]))`
- `skills_name_locale_key` (UNIQUE): `UNIQUE (name, locale)`
- `skills_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`
- `skills_proficiency_check` (CHECK): `CHECK (proficiency = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text, 'not_specified'::text]))`

**Indexes**

- `skills_name_locale_key`: `CREATE UNIQUE INDEX skills_name_locale_key ON public.skills USING btree (name, locale)`
- `skills_pkey`: `CREATE UNIQUE INDEX skills_pkey ON public.skills USING btree (id)`

### `technologies`

| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `category` | `text` | Yes | — |
| `logo_url` | `text` | Yes | — |
| `website_url` | `text` | Yes | — |
| `is_published` | `integer (int4)` | No | `1` |
| `archived` | `integer (int4)` | No | `0` |

**Constraints**

- `technologies_archived_check` (CHECK): `CHECK (archived = ANY (ARRAY[0, 1]))`
- `technologies_is_published_check` (CHECK): `CHECK (is_published = ANY (ARRAY[0, 1]))`
- `technologies_name_key` (UNIQUE): `UNIQUE (name)`
- `technologies_pkey` (PRIMARY KEY): `PRIMARY KEY (id)`

**Indexes**

- `idx_technologies_public`: `CREATE INDEX idx_technologies_public ON public.technologies USING btree (is_published, archived, name)`
- `technologies_name_key`: `CREATE UNIQUE INDEX technologies_name_key ON public.technologies USING btree (name)`
- `technologies_pkey`: `CREATE UNIQUE INDEX technologies_pkey ON public.technologies USING btree (id)`




## 2026-12-18 Production/Staging schema comparison

A read-only schema diff was run with Staging compared to Production. Staging adds nine catalog tables: credly_skill_wallet, institution_people, institution_repositories, institutions, learning_progress, organization_repositories, organizations, profile_links and resume_sections. It also adds project visibility/ownership/repository fields, localized credential fields and source keys, localized achievements/education, identity alternate names/avatar URL, skill evidence/display metadata, new constraints, indexes, foreign keys and runtime grants.

This is material schema drift, not just a migration-ledger count difference. No schema writes were made. Staging was created from Production at 2026-12-18T16:16:50Z and is not protected. Production remains the default/primary branch. Promotion is blocked pending migration provenance, public catalog ownership/visibility review, and explicit database approval.
