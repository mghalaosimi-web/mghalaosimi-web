# M.GH.AL Production PostgreSQL Data Dictionary

**Snapshot:** 2026-12-20 (Asia/Aden)  
**Neon project:** `mghal-portfolio-db` (`billowing-snow-49569906`)  
**Database:** `mghal_portfolio`  
**Production branch:** `main` (`br-morning-cherry-b9l25msz`)  
**PostgreSQL:** 17  
**Source:** Read-only catalog queries against the live production branch.

## Snapshot summary

| Metric | Observed |
|---|---:|
| Public base tables | 49 |
| Columns | 514 |
| Constraints (PK/FK/UNIQUE/CHECK, excluding generated NOT NULL checks) | 187 |
| Indexes | 119 |
| Migration ledger rows | 26 (through `0026_administrator_least_privilege`) |

Production and the validation branch were separately checked: both have 49 public base tables and 26 migration ledger rows; every migration ID and checksum matches, and the Neon schema comparison returned no differences. This confirms schema/ledger parity only; it does not assert that all application data values are identical.

No row data, credentials, tokens, or personal content values are included in this dictionary. No database writes or migrations were performed to produce it.

## Table inventory


### `_mghal_migrations`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `checksum` | `text` | No | — |
| `applied_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `_mghal_migrations_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `_mghal_migrations_pkey` | `CREATE UNIQUE INDEX _mghal_migrations_pkey ON public._mghal_migrations USING btree (id)` |

### `achievements`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `description` | `text` | Yes | — |
| `achieved_at` | `text` | Yes | — |
| `related_project_id` | `text` | Yes | — |
| `media_id` | `text` | Yes | — |
| `is_published` | `integer` | No | `1` |
| `sort_order` | `integer` | No | `0` |
| `title_ar` | `text` | Yes | — |
| `title_en` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `description_en` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `achievements_is_published_check` | CHECK | — | — |
| `achievements_pkey` | PRIMARY KEY | `id` | — |
| `achievements_related_project_id_fkey` | FOREIGN KEY | `related_project_id` | — |
| `achievements_slug_key` | UNIQUE | `slug` | — |

**Indexes**

| Name | Definition |
|---|---|
| `achievements_pkey` | `CREATE UNIQUE INDEX achievements_pkey ON public.achievements USING btree (id)` |
| `achievements_slug_key` | `CREATE UNIQUE INDEX achievements_slug_key ON public.achievements USING btree (slug)` |

### `admin_export_jobs`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `requested_by` | `text` | Yes | — |
| `report_key` | `text` | No | — |
| `filters_json` | `jsonb` | No | `'{}'::jsonb` |
| `output_format` | `text` | No | — |
| `status` | `text` | No | `'queued'::text` |
| `result_metadata` | `jsonb` | No | `'{}'::jsonb` |
| `error_code` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `finished_at` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_export_jobs_output_format_check` | CHECK | — | — |
| `admin_export_jobs_pkey` | PRIMARY KEY | `id` | — |
| `admin_export_jobs_requested_by_fkey` | FOREIGN KEY | `requested_by` | — |
| `admin_export_jobs_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_export_jobs_pkey` | `CREATE UNIQUE INDEX admin_export_jobs_pkey ON public.admin_export_jobs USING btree (id)` |
| `idx_admin_export_jobs_actor` | `CREATE INDEX idx_admin_export_jobs_actor ON public.admin_export_jobs USING btree (requested_by, created_at DESC)` |

### `admin_localization_entries`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `namespace` | `text` | No | — |
| `entry_key` | `text` | No | — |
| `locale` | `text` | No | — |
| `value` | `text` | No | — |
| `source` | `text` | Yes | — |
| `status` | `text` | No | `'complete'::text` |
| `updated_by` | `text` | Yes | — |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_localization_entries_locale_check` | CHECK | — | — |
| `admin_localization_entries_namespace_entry_key_locale_key` | UNIQUE | `namespace`, `entry_key`, `locale` | — |
| `admin_localization_entries_pkey` | PRIMARY KEY | `id` | — |
| `admin_localization_entries_status_check` | CHECK | — | — |
| `admin_localization_entries_updated_by_fkey` | FOREIGN KEY | `updated_by` | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_localization_entries_namespace_entry_key_locale_key` | `CREATE UNIQUE INDEX admin_localization_entries_namespace_entry_key_locale_key ON public.admin_localization_entries USING btree (namespace, entry_key, locale)` |
| `admin_localization_entries_pkey` | `CREATE UNIQUE INDEX admin_localization_entries_pkey ON public.admin_localization_entries USING btree (id)` |
| `idx_admin_localization_status` | `CREATE INDEX idx_admin_localization_status ON public.admin_localization_entries USING btree (status, namespace, entry_key)` |

### `admin_record_relations`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `source_record_id` | `text` | No | — |
| `target_record_id` | `text` | No | — |
| `relation_type` | `text` | No | — |
| `metadata` | `jsonb` | No | `'{}'::jsonb` |
| `created_by` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_record_relations_check` | CHECK | — | — |
| `admin_record_relations_created_by_fkey` | FOREIGN KEY | `created_by` | — |
| `admin_record_relations_pkey` | PRIMARY KEY | `id` | — |
| `admin_record_relations_source_record_id_fkey` | FOREIGN KEY | `source_record_id` | — |
| `admin_record_relations_source_record_id_target_record_id_re_key` | UNIQUE | `source_record_id`, `target_record_id`, `relation_type` | — |
| `admin_record_relations_target_record_id_fkey` | FOREIGN KEY | `target_record_id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_record_relations_pkey` | `CREATE UNIQUE INDEX admin_record_relations_pkey ON public.admin_record_relations USING btree (id)` |
| `admin_record_relations_source_record_id_target_record_id_re_key` | `CREATE UNIQUE INDEX admin_record_relations_source_record_id_target_record_id_re_key ON public.admin_record_relations USING btree (source_record_id, target_record_id, relation_type)` |
| `idx_admin_record_relations_target` | `CREATE INDEX idx_admin_record_relations_target ON public.admin_record_relations USING btree (target_record_id, relation_type)` |

### `admin_record_revisions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `record_id` | `text` | No | — |
| `version` | `integer` | No | — |
| `snapshot` | `jsonb` | No | — |
| `actor_user_id` | `text` | Yes | — |
| `reason` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_record_revisions_actor_user_id_fkey` | FOREIGN KEY | `actor_user_id` | — |
| `admin_record_revisions_pkey` | PRIMARY KEY | `id` | — |
| `admin_record_revisions_record_id_fkey` | FOREIGN KEY | `record_id` | — |
| `admin_record_revisions_record_id_version_key` | UNIQUE | `record_id`, `version` | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_record_revisions_pkey` | `CREATE UNIQUE INDEX admin_record_revisions_pkey ON public.admin_record_revisions USING btree (id)` |
| `admin_record_revisions_record_id_version_key` | `CREATE UNIQUE INDEX admin_record_revisions_record_id_version_key ON public.admin_record_revisions USING btree (record_id, version)` |
| `idx_admin_record_revisions_record` | `CREATE INDEX idx_admin_record_revisions_record ON public.admin_record_revisions USING btree (record_id, version DESC)` |

### `admin_records`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `domain` | `text` | No | — |
| `record_type` | `text` | No | — |
| `slug` | `text` | Yes | — |
| `title_ar` | `text` | No | — |
| `title_en` | `text` | No | — |
| `summary_ar` | `text` | Yes | — |
| `summary_en` | `text` | Yes | — |
| `body_ar` | `text` | Yes | — |
| `body_en` | `text` | Yes | — |
| `payload` | `jsonb` | No | `'{}'::jsonb` |
| `visibility` | `text` | No | `'public'::text` |
| `status` | `text` | No | `'published'::text` |
| `scheduled_at` | `text` | Yes | — |
| `published_at` | `text` | Yes | — |
| `starts_at` | `text` | Yes | — |
| `ends_at` | `text` | Yes | — |
| `due_at` | `text` | Yes | — |
| `sort_order` | `integer` | No | `0` |
| `version` | `integer` | No | `1` |
| `created_by` | `text` | Yes | — |
| `updated_by` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `archived_at` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_records_check` | CHECK | — | — |
| `admin_records_check1` | CHECK | — | — |
| `admin_records_created_by_fkey` | FOREIGN KEY | `created_by` | — |
| `admin_records_domain_check` | CHECK | — | — |
| `admin_records_pkey` | PRIMARY KEY | `id` | — |
| `admin_records_status_check` | CHECK | — | — |
| `admin_records_updated_by_fkey` | FOREIGN KEY | `updated_by` | — |
| `admin_records_version_check` | CHECK | — | — |
| `admin_records_visibility_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_records_pkey` | `CREATE UNIQUE INDEX admin_records_pkey ON public.admin_records USING btree (id)` |
| `idx_admin_records_domain_status_updated` | `CREATE INDEX idx_admin_records_domain_status_updated ON public.admin_records USING btree (domain, status, updated_at DESC)` |
| `idx_admin_records_domain_type_slug` | `CREATE UNIQUE INDEX idx_admin_records_domain_type_slug ON public.admin_records USING btree (domain, record_type, slug) WHERE (slug IS NOT NULL)` |
| `idx_admin_records_due` | `CREATE INDEX idx_admin_records_due ON public.admin_records USING btree (due_at) WHERE (due_at IS NOT NULL)` |
| `idx_admin_records_visibility_published` | `CREATE INDEX idx_admin_records_visibility_published ON public.admin_records USING btree (visibility, published_at DESC) WHERE (status = 'published'::text)` |

### `admin_resource_archive_snapshots`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `resource_table` | `text` | No | — |
| `resource_id` | `text` | No | — |
| `snapshot` | `jsonb` | No | — |
| `actor_user_id` | `text` | Yes | — |
| `reason` | `text` | Yes | — |
| `archived_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |
| `restored_at` | `timestamp with time zone` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_resource_archive_snapshots_actor_user_id_fkey` | FOREIGN KEY | `actor_user_id` | — |
| `admin_resource_archive_snapshots_pkey` | PRIMARY KEY | `id` | — |
| `admin_resource_archive_snapshots_resource_table_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_resource_archive_snapshots_pkey` | `CREATE UNIQUE INDEX admin_resource_archive_snapshots_pkey ON public.admin_resource_archive_snapshots USING btree (id)` |
| `idx_admin_resource_archive_active` | `CREATE UNIQUE INDEX idx_admin_resource_archive_active ON public.admin_resource_archive_snapshots USING btree (resource_table, resource_id) WHERE (restored_at IS NULL)` |
| `idx_admin_resource_archive_history` | `CREATE INDEX idx_admin_resource_archive_history ON public.admin_resource_archive_snapshots USING btree (resource_table, resource_id, archived_at DESC)` |

### `admin_sessions`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_sessions_pkey` | PRIMARY KEY | `id` | — |
| `admin_sessions_token_hash_key` | UNIQUE | `token_hash` | — |
| `admin_sessions_user_id_fkey` | FOREIGN KEY | `user_id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_sessions_pkey` | `CREATE UNIQUE INDEX admin_sessions_pkey ON public.admin_sessions USING btree (id)` |
| `admin_sessions_token_hash_key` | `CREATE UNIQUE INDEX admin_sessions_token_hash_key ON public.admin_sessions USING btree (token_hash)` |
| `idx_sessions_user_expiry` | `CREATE INDEX idx_sessions_user_expiry ON public.admin_sessions USING btree (user_id, expires_at)` |

### `admin_survey_responses`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `survey_record_id` | `text` | No | — |
| `respondent_hash` | `text` | Yes | — |
| `answers_json` | `jsonb` | No | — |
| `consent_at` | `text` | Yes | — |
| `moderation_status` | `text` | No | `'pending'::text` |
| `retention_until` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_survey_responses_moderation_status_check` | CHECK | — | — |
| `admin_survey_responses_pkey` | PRIMARY KEY | `id` | — |
| `admin_survey_responses_survey_record_id_fkey` | FOREIGN KEY | `survey_record_id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_survey_responses_pkey` | `CREATE UNIQUE INDEX admin_survey_responses_pkey ON public.admin_survey_responses USING btree (id)` |
| `idx_admin_survey_responses_retention` | `CREATE INDEX idx_admin_survey_responses_retention ON public.admin_survey_responses USING btree (retention_until) WHERE (retention_until IS NOT NULL)` |
| `idx_admin_survey_responses_survey` | `CREATE INDEX idx_admin_survey_responses_survey ON public.admin_survey_responses USING btree (survey_record_id, created_at DESC)` |

### `admin_user_roles`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `user_id` | `text` | No | — |
| `role_id` | `text` | No | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_user_roles_pkey` | PRIMARY KEY | `user_id`, `role_id` | — |
| `admin_user_roles_role_id_fkey` | FOREIGN KEY | `role_id` | — |
| `admin_user_roles_user_id_fkey` | FOREIGN KEY | `user_id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_user_roles_pkey` | `CREATE UNIQUE INDEX admin_user_roles_pkey ON public.admin_user_roles USING btree (user_id, role_id)` |

### `admin_users`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `admin_users_pkey` | PRIMARY KEY | `id` | — |
| `admin_users_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `admin_users_pkey` | `CREATE UNIQUE INDEX admin_users_pkey ON public.admin_users USING btree (id)` |
| `idx_admin_users_email_lower` | `CREATE UNIQUE INDEX idx_admin_users_email_lower ON public.admin_users USING btree (lower(email))` |

### `analytics_events`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `analytics_events_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `analytics_events_pkey` | `CREATE UNIQUE INDEX analytics_events_pkey ON public.analytics_events USING btree (id)` |
| `idx_analytics_created` | `CREATE INDEX idx_analytics_created ON public.analytics_events USING btree (created_at DESC)` |
| `idx_analytics_target` | `CREATE INDEX idx_analytics_target ON public.analytics_events USING btree (target_type, target_id, created_at DESC)` |

### `article_categories`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `name_en` | `text` | No | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `article_categories_pkey` | PRIMARY KEY | `id` | — |
| `article_categories_slug_key` | UNIQUE | `slug` | — |

**Indexes**

| Name | Definition |
|---|---|
| `article_categories_pkey` | `CREATE UNIQUE INDEX article_categories_pkey ON public.article_categories USING btree (id)` |
| `article_categories_slug_key` | `CREATE UNIQUE INDEX article_categories_slug_key ON public.article_categories USING btree (slug)` |

### `articles`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `articles_author_id_fkey` | FOREIGN KEY | `author_id` | — |
| `articles_category_id_fkey` | FOREIGN KEY | `category_id` | — |
| `articles_locale_check` | CHECK | — | — |
| `articles_pkey` | PRIMARY KEY | `id` | — |
| `articles_slug_key` | UNIQUE | `slug` | — |
| `articles_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `articles_pkey` | `CREATE UNIQUE INDEX articles_pkey ON public.articles USING btree (id)` |
| `articles_slug_key` | `CREATE UNIQUE INDEX articles_slug_key ON public.articles USING btree (slug)` |
| `idx_articles_status_publish` | `CREATE INDEX idx_articles_status_publish ON public.articles USING btree (status, published_at DESC)` |

### `audit_logs`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `audit_logs_actor_user_id_fkey` | FOREIGN KEY | `actor_user_id` | — |
| `audit_logs_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `audit_logs_pkey` | `CREATE UNIQUE INDEX audit_logs_pkey ON public.audit_logs USING btree (id)` |
| `idx_audit_created` | `CREATE INDEX idx_audit_created ON public.audit_logs USING btree (created_at DESC)` |

### `certificates`

| Column | PostgreSQL type | Nullable | Default |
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
| `is_published` | `integer` | No | `1` |
| `sort_order` | `integer` | No | `0` |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `certificates_is_published_check` | CHECK | — | — |
| `certificates_pkey` | PRIMARY KEY | `id` | — |
| `certificates_slug_key` | UNIQUE | `slug` | — |

**Indexes**

| Name | Definition |
|---|---|
| `certificates_pkey` | `CREATE UNIQUE INDEX certificates_pkey ON public.certificates USING btree (id)` |
| `certificates_slug_key` | `CREATE UNIQUE INDEX certificates_slug_key ON public.certificates USING btree (slug)` |
| `idx_certificates_credential_id_unique` | `CREATE UNIQUE INDEX idx_certificates_credential_id_unique ON public.certificates USING btree (credential_id) WHERE (credential_id IS NOT NULL)` |
| `idx_certificates_published_sort` | `CREATE INDEX idx_certificates_published_sort ON public.certificates USING btree (is_published, sort_order)` |
| `idx_certificates_source_key_unique` | `CREATE UNIQUE INDEX idx_certificates_source_key_unique ON public.certificates USING btree (source_key) WHERE (source_key IS NOT NULL)` |

### `comments`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `article_id` | `text` | No | — |
| `follower_id` | `text` | Yes | — |
| `body` | `text` | No | — |
| `status` | `text` | No | `'pending'::text` |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `comments_article_id_fkey` | FOREIGN KEY | `article_id` | — |
| `comments_follower_id_fkey` | FOREIGN KEY | `follower_id` | — |
| `comments_pkey` | PRIMARY KEY | `id` | — |
| `comments_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `comments_pkey` | `CREATE UNIQUE INDEX comments_pkey ON public.comments USING btree (id)` |

### `contact_messages`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `contact_messages_locale_check` | CHECK | — | — |
| `contact_messages_pkey` | PRIMARY KEY | `id` | — |
| `contact_messages_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `contact_messages_pkey` | `CREATE UNIQUE INDEX contact_messages_pkey ON public.contact_messages USING btree (id)` |
| `idx_contact_messages_created` | `CREATE INDEX idx_contact_messages_created ON public.contact_messages USING btree (created_at DESC)` |
| `idx_contact_messages_status_created` | `CREATE INDEX idx_contact_messages_status_created ON public.contact_messages USING btree (status, created_at DESC)` |

### `credly_skill_wallet`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name_en` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `source_url` | `text` | No | — |
| `source_kind` | `text` | No | `'credly-public-wallet'::text` |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `credly_skill_wallet_is_published_check` | CHECK | — | — |
| `credly_skill_wallet_name_en_key` | UNIQUE | `name_en` | — |
| `credly_skill_wallet_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `credly_skill_wallet_name_en_key` | `CREATE UNIQUE INDEX credly_skill_wallet_name_en_key ON public.credly_skill_wallet USING btree (name_en)` |
| `credly_skill_wallet_pkey` | `CREATE UNIQUE INDEX credly_skill_wallet_pkey ON public.credly_skill_wallet USING btree (id)` |

### `daily_posts`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `slug` | `text` | No | — |
| `title` | `text` | No | — |
| `body` | `text` | No | — |
| `tag` | `text` | No | — |
| `location` | `text` | Yes | — |
| `image_url` | `text` | Yes | — |
| `is_story` | `boolean` | No | `false` |
| `likes_count` | `integer` | No | `0` |
| `created_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |
| `media_type` | `text` | No | `'image'::text` |
| `is_reel` | `boolean` | No | `false` |
| `project_url` | `text` | Yes | — |
| `project_slug` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `daily_posts_likes_count_check` | CHECK | — | — |
| `daily_posts_media_type_check` | CHECK | — | — |
| `daily_posts_pkey` | PRIMARY KEY | `id` | — |
| `daily_posts_slug_key` | UNIQUE | `slug` | — |
| `daily_posts_tag_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `daily_posts_pkey` | `CREATE UNIQUE INDEX daily_posts_pkey ON public.daily_posts USING btree (id)` |
| `daily_posts_slug_key` | `CREATE UNIQUE INDEX daily_posts_slug_key ON public.daily_posts USING btree (slug)` |
| `idx_daily_posts_created_at` | `CREATE INDEX idx_daily_posts_created_at ON public.daily_posts USING btree (created_at DESC)` |
| `idx_daily_posts_project_reels` | `CREATE INDEX idx_daily_posts_project_reels ON public.daily_posts USING btree (project_slug, created_at DESC) WHERE (is_reel = true)` |
| `idx_daily_posts_project_stories` | `CREATE INDEX idx_daily_posts_project_stories ON public.daily_posts USING btree (project_slug, created_at DESC) WHERE (is_story = true)` |
| `idx_daily_posts_reels_created` | `CREATE INDEX idx_daily_posts_reels_created ON public.daily_posts USING btree (created_at DESC) WHERE (is_reel = true)` |
| `idx_daily_posts_tag_created` | `CREATE INDEX idx_daily_posts_tag_created ON public.daily_posts USING btree (tag, created_at DESC)` |

### `education`

| Column | PostgreSQL type | Nullable | Default |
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
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `institution_id` | `text` | Yes | — |
| `institution_ar` | `text` | Yes | — |
| `degree_ar` | `text` | Yes | — |
| `field_of_study_ar` | `text` | Yes | — |
| `description_ar` | `text` | Yes | — |
| `location_ar` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `education_institution_id_fkey` | FOREIGN KEY | `institution_id` | — |
| `education_is_published_check` | CHECK | — | — |
| `education_pkey` | PRIMARY KEY | `id` | — |
| `education_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `education_pkey` | `CREATE UNIQUE INDEX education_pkey ON public.education USING btree (id)` |

### `follower_identities`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `provider` | `text` | No | — |
| `provider_subject` | `text` | No | — |
| `email` | `text` | No | — |
| `email_verified` | `integer` | No | `0` |
| `display_name` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `follower_identities_email_verified_check` | CHECK | — | — |
| `follower_identities_follower_id_fkey` | FOREIGN KEY | `follower_id` | — |
| `follower_identities_pkey` | PRIMARY KEY | `id` | — |
| `follower_identities_provider_check` | CHECK | — | — |
| `follower_identities_provider_email_key` | UNIQUE | `provider`, `email` | — |
| `follower_identities_provider_provider_subject_key` | UNIQUE | `provider`, `provider_subject` | — |

**Indexes**

| Name | Definition |
|---|---|
| `follower_identities_pkey` | `CREATE UNIQUE INDEX follower_identities_pkey ON public.follower_identities USING btree (id)` |
| `follower_identities_provider_email_key` | `CREATE UNIQUE INDEX follower_identities_provider_email_key ON public.follower_identities USING btree (provider, email)` |
| `follower_identities_provider_provider_subject_key` | `CREATE UNIQUE INDEX follower_identities_provider_provider_subject_key ON public.follower_identities USING btree (provider, provider_subject)` |
| `idx_follower_identities_follower` | `CREATE INDEX idx_follower_identities_follower ON public.follower_identities USING btree (follower_id)` |

### `follower_identity_sessions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `visitor_hash` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `follower_identity_sessions_follower_id_fkey` | FOREIGN KEY | `follower_id` | — |
| `follower_identity_sessions_pkey` | PRIMARY KEY | `visitor_hash` | — |

**Indexes**

| Name | Definition |
|---|---|
| `follower_identity_sessions_pkey` | `CREATE UNIQUE INDEX follower_identity_sessions_pkey ON public.follower_identity_sessions USING btree (visitor_hash)` |
| `idx_follower_identity_sessions_follower` | `CREATE INDEX idx_follower_identity_sessions_follower ON public.follower_identity_sessions USING btree (follower_id)` |

### `follower_project_follows`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `follower_id` | `text` | No | — |
| `project_slug` | `text` | No | — |
| `created_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `follower_project_follows_follower_id_fkey` | FOREIGN KEY | `follower_id` | — |
| `follower_project_follows_pkey` | PRIMARY KEY | `follower_id`, `project_slug` | — |
| `follower_project_follows_project_slug_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `follower_project_follows_pkey` | `CREATE UNIQUE INDEX follower_project_follows_pkey ON public.follower_project_follows USING btree (follower_id, project_slug)` |
| `idx_follower_project_follows_project` | `CREATE INDEX idx_follower_project_follows_project ON public.follower_project_follows USING btree (project_slug, created_at DESC)` |

### `follower_tokens`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `follower_id` | `text` | No | — |
| `token_hash` | `text` | No | — |
| `purpose` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `used_at` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `follower_tokens_follower_id_fkey` | FOREIGN KEY | `follower_id` | — |
| `follower_tokens_pkey` | PRIMARY KEY | `id` | — |
| `follower_tokens_purpose_check` | CHECK | — | — |
| `follower_tokens_token_hash_key` | UNIQUE | `token_hash` | — |

**Indexes**

| Name | Definition |
|---|---|
| `follower_tokens_pkey` | `CREATE UNIQUE INDEX follower_tokens_pkey ON public.follower_tokens USING btree (id)` |
| `follower_tokens_token_hash_key` | `CREATE UNIQUE INDEX follower_tokens_token_hash_key ON public.follower_tokens USING btree (token_hash)` |
| `idx_follower_tokens_lookup` | `CREATE INDEX idx_follower_tokens_lookup ON public.follower_tokens USING btree (token_hash, expires_at)` |

### `followers`

| Column | PostgreSQL type | Nullable | Default |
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

| Name | Type | Columns | References |
|---|---|---|---|
| `followers_email_hash_key` | UNIQUE | `email_hash` | — |
| `followers_pkey` | PRIMARY KEY | `id` | — |
| `followers_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `followers_email_hash_key` | `CREATE UNIQUE INDEX followers_email_hash_key ON public.followers USING btree (email_hash)` |
| `followers_pkey` | `CREATE UNIQUE INDEX followers_pkey ON public.followers USING btree (id)` |
| `idx_followers_status_created` | `CREATE INDEX idx_followers_status_created ON public.followers USING btree (status, created_at DESC)` |

### `identity_profiles`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `locale` | `text` | No | — |
| `full_name` | `text` | No | — |
| `professional_title` | `text` | No | — |
| `headline` | `text` | Yes | — |
| `biography` | `text` | Yes | — |
| `location` | `text` | Yes | — |
| `avatar_media_id` | `text` | Yes | — |
| `is_published` | `integer` | No | `1` |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `avatar_url` | `text` | Yes | — |
| `alternate_names` | `jsonb` | No | `'[]'::jsonb` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `identity_profiles_is_published_check` | CHECK | — | — |
| `identity_profiles_locale_check` | CHECK | — | — |
| `identity_profiles_locale_key` | UNIQUE | `locale` | — |
| `identity_profiles_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `identity_profiles_locale_key` | `CREATE UNIQUE INDEX identity_profiles_locale_key ON public.identity_profiles USING btree (locale)` |
| `identity_profiles_pkey` | `CREATE UNIQUE INDEX identity_profiles_pkey ON public.identity_profiles USING btree (id)` |

### `institution_people`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `institution_id` | `text` | No | — |
| `person_name_en` | `text` | No | — |
| `person_name_ar` | `text` | No | — |
| `role_en` | `text` | No | — |
| `role_ar` | `text` | No | — |
| `relation_type` | `text` | No | — |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `institution_people_institution_id_fkey` | FOREIGN KEY | `institution_id` | — |
| `institution_people_is_published_check` | CHECK | — | — |
| `institution_people_pkey` | PRIMARY KEY | `id` | — |
| `institution_people_relation_type_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `institution_people_pkey` | `CREATE UNIQUE INDEX institution_people_pkey ON public.institution_people USING btree (id)` |

### `institution_repositories`

| Column | PostgreSQL type | Nullable | Default |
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
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `institution_repositories_institution_id_fkey` | FOREIGN KEY | `institution_id` | — |
| `institution_repositories_is_published_check` | CHECK | — | — |
| `institution_repositories_pkey` | PRIMARY KEY | `id` | — |
| `institution_repositories_repository_owner_repository_name_key` | UNIQUE | `repository_owner`, `repository_name` | — |

**Indexes**

| Name | Definition |
|---|---|
| `institution_repositories_pkey` | `CREATE UNIQUE INDEX institution_repositories_pkey ON public.institution_repositories USING btree (id)` |
| `institution_repositories_repository_owner_repository_name_key` | `CREATE UNIQUE INDEX institution_repositories_repository_owner_repository_name_key ON public.institution_repositories USING btree (repository_owner, repository_name)` |

### `institutions`

| Column | PostgreSQL type | Nullable | Default |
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
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `updated_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `institutions_is_published_check` | CHECK | — | — |
| `institutions_kind_check` | CHECK | — | — |
| `institutions_pkey` | PRIMARY KEY | `id` | — |
| `institutions_slug_key` | UNIQUE | `slug` | — |

**Indexes**

| Name | Definition |
|---|---|
| `institutions_pkey` | `CREATE UNIQUE INDEX institutions_pkey ON public.institutions USING btree (id)` |
| `institutions_slug_key` | `CREATE UNIQUE INDEX institutions_slug_key ON public.institutions USING btree (slug)` |

### `learning_progress`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name_ar` | `text` | No | — |
| `name_en` | `text` | No | — |
| `progress_percent` | `integer` | No | `0` |
| `duration` | `text` | Yes | — |
| `difficulty` | `text` | Yes | — |
| `course_url` | `text` | No | — |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `updated_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `learning_progress_is_published_check` | CHECK | — | — |
| `learning_progress_pkey` | PRIMARY KEY | `id` | — |
| `learning_progress_progress_percent_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `learning_progress_pkey` | `CREATE UNIQUE INDEX learning_progress_pkey ON public.learning_progress USING btree (id)` |

### `media`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `storage_provider` | `text` | No | — |
| `storage_key` | `text` | No | — |
| `public_url` | `text` | Yes | — |
| `original_name` | `text` | No | — |
| `mime_type` | `text` | No | — |
| `size_bytes` | `integer` | No | — |
| `alt_ar` | `text` | Yes | — |
| `alt_en` | `text` | Yes | — |
| `uploaded_by` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |
| `blob_data` | `bytea` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `media_pkey` | PRIMARY KEY | `id` | — |
| `media_size_bytes_check` | CHECK | — | — |
| `media_storage_provider_storage_key_key` | UNIQUE | `storage_provider`, `storage_key` | — |
| `media_uploaded_by_fkey` | FOREIGN KEY | `uploaded_by` | — |

**Indexes**

| Name | Definition |
|---|---|
| `media_pkey` | `CREATE UNIQUE INDEX media_pkey ON public.media USING btree (id)` |
| `media_storage_provider_storage_key_key` | `CREATE UNIQUE INDEX media_storage_provider_storage_key_key ON public.media USING btree (storage_provider, storage_key)` |

### `media_admin_metadata`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `media_id` | `text` | No | — |
| `sha256` | `text` | Yes | — |
| `detected_mime_type` | `text` | Yes | — |
| `width` | `integer` | Yes | — |
| `height` | `integer` | Yes | — |
| `duration_ms` | `bigint` | Yes | — |
| `source_url` | `text` | Yes | — |
| `creator` | `text` | Yes | — |
| `rights_holder` | `text` | Yes | — |
| `license` | `text` | Yes | — |
| `permission_reference` | `text` | Yes | — |
| `visibility` | `text` | No | `'private'::text` |
| `lifecycle_state` | `text` | No | `'active'::text` |
| `archived_at` | `text` | Yes | — |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `media_admin_metadata_duration_ms_check` | CHECK | — | — |
| `media_admin_metadata_height_check` | CHECK | — | — |
| `media_admin_metadata_lifecycle_state_check` | CHECK | — | — |
| `media_admin_metadata_media_id_fkey` | FOREIGN KEY | `media_id` | — |
| `media_admin_metadata_pkey` | PRIMARY KEY | `media_id` | — |
| `media_admin_metadata_visibility_check` | CHECK | — | — |
| `media_admin_metadata_width_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `media_admin_metadata_pkey` | `CREATE UNIQUE INDEX media_admin_metadata_pkey ON public.media_admin_metadata USING btree (media_id)` |

### `media_asset_revisions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `asset_group_id` | `text` | No | — |
| `media_id` | `text` | No | — |
| `revision_number` | `integer` | No | — |
| `replaces_media_id` | `text` | Yes | — |
| `checksum_sha256` | `text` | Yes | — |
| `metadata_snapshot` | `jsonb` | No | `'{}'::jsonb` |
| `created_by` | `text` | Yes | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `media_asset_revisions_asset_group_id_revision_number_key` | UNIQUE | `asset_group_id`, `revision_number` | — |
| `media_asset_revisions_created_by_fkey` | FOREIGN KEY | `created_by` | — |
| `media_asset_revisions_media_id_fkey` | FOREIGN KEY | `media_id` | — |
| `media_asset_revisions_media_id_key` | UNIQUE | `media_id` | — |
| `media_asset_revisions_pkey` | PRIMARY KEY | `id` | — |
| `media_asset_revisions_replaces_media_id_fkey` | FOREIGN KEY | `replaces_media_id` | — |
| `media_asset_revisions_revision_number_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `idx_media_asset_revisions_group` | `CREATE INDEX idx_media_asset_revisions_group ON public.media_asset_revisions USING btree (asset_group_id, revision_number DESC)` |
| `media_asset_revisions_asset_group_id_revision_number_key` | `CREATE UNIQUE INDEX media_asset_revisions_asset_group_id_revision_number_key ON public.media_asset_revisions USING btree (asset_group_id, revision_number)` |
| `media_asset_revisions_media_id_key` | `CREATE UNIQUE INDEX media_asset_revisions_media_id_key ON public.media_asset_revisions USING btree (media_id)` |
| `media_asset_revisions_pkey` | `CREATE UNIQUE INDEX media_asset_revisions_pkey ON public.media_asset_revisions USING btree (id)` |

### `oauth_transactions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `state_hash` | `text` | No | — |
| `visitor_hash` | `text` | No | — |
| `code_verifier` | `text` | No | — |
| `return_path` | `text` | No | — |
| `expires_at` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `oauth_transactions_pkey` | PRIMARY KEY | `state_hash` | — |

**Indexes**

| Name | Definition |
|---|---|
| `idx_oauth_transactions_expiry` | `CREATE INDEX idx_oauth_transactions_expiry ON public.oauth_transactions USING btree (expires_at)` |
| `oauth_transactions_pkey` | `CREATE UNIQUE INDEX oauth_transactions_pkey ON public.oauth_transactions USING btree (state_hash)` |

### `organization_repositories`

| Column | PostgreSQL type | Nullable | Default |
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
| `archived` | `integer` | No | `0` |
| `stack_json` | `jsonb` | No | `'[]'::jsonb` |
| `image_url` | `text` | Yes | — |
| `image_alt_en` | `text` | Yes | — |
| `linked_project_id` | `text` | Yes | — |
| `source_url` | `text` | Yes | — |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `updated_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `organization_repositories_archived_check` | CHECK | — | — |
| `organization_repositories_is_published_check` | CHECK | — | — |
| `organization_repositories_linked_project_id_fkey` | FOREIGN KEY | `linked_project_id` | — |
| `organization_repositories_organization_id_fkey` | FOREIGN KEY | `organization_id` | — |
| `organization_repositories_pkey` | PRIMARY KEY | `id` | — |
| `organization_repositories_repository_owner_repository_name_key` | UNIQUE | `repository_owner`, `repository_name` | — |
| `organization_repositories_visibility_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `idx_org_repositories_org_sort` | `CREATE INDEX idx_org_repositories_org_sort ON public.organization_repositories USING btree (organization_id, is_published, sort_order)` |
| `organization_repositories_pkey` | `CREATE UNIQUE INDEX organization_repositories_pkey ON public.organization_repositories USING btree (id)` |
| `organization_repositories_repository_owner_repository_name_key` | `CREATE UNIQUE INDEX organization_repositories_repository_owner_repository_name_key ON public.organization_repositories USING btree (repository_owner, repository_name)` |

### `organizations`

| Column | PostgreSQL type | Nullable | Default |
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
| `public_repository_count` | `integer` | No | `0` |
| `project_count` | `integer` | No | `0` |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `created_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |
| `updated_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `organizations_is_published_check` | CHECK | — | — |
| `organizations_pkey` | PRIMARY KEY | `id` | — |
| `organizations_project_count_check` | CHECK | — | — |
| `organizations_public_repository_count_check` | CHECK | — | — |
| `organizations_slug_key` | UNIQUE | `slug` | — |

**Indexes**

| Name | Definition |
|---|---|
| `organizations_pkey` | `CREATE UNIQUE INDEX organizations_pkey ON public.organizations USING btree (id)` |
| `organizations_slug_key` | `CREATE UNIQUE INDEX organizations_slug_key ON public.organizations USING btree (slug)` |

### `permissions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `code` | `text` | No | — |
| `description` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `permissions_code_key` | UNIQUE | `code` | — |
| `permissions_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `permissions_code_key` | `CREATE UNIQUE INDEX permissions_code_key ON public.permissions USING btree (code)` |
| `permissions_pkey` | `CREATE UNIQUE INDEX permissions_pkey ON public.permissions USING btree (id)` |

### `profile_links`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `platform` | `text` | No | — |
| `label_en` | `text` | No | — |
| `label_ar` | `text` | No | — |
| `url` | `text` | No | — |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `profile_links_is_published_check` | CHECK | — | — |
| `profile_links_pkey` | PRIMARY KEY | `id` | — |
| `profile_links_platform_key` | UNIQUE | `platform` | — |

**Indexes**

| Name | Definition |
|---|---|
| `profile_links_pkey` | `CREATE UNIQUE INDEX profile_links_pkey ON public.profile_links USING btree (id)` |
| `profile_links_platform_key` | `CREATE UNIQUE INDEX profile_links_platform_key ON public.profile_links USING btree (platform)` |

### `project_technologies`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `project_id` | `text` | No | — |
| `technology_id` | `text` | No | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `project_technologies_pkey` | PRIMARY KEY | `project_id`, `technology_id` | — |
| `project_technologies_project_id_fkey` | FOREIGN KEY | `project_id` | — |
| `project_technologies_technology_id_fkey` | FOREIGN KEY | `technology_id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `project_technologies_pkey` | `CREATE UNIQUE INDEX project_technologies_pkey ON public.project_technologies USING btree (project_id, technology_id)` |

### `projects`

| Column | PostgreSQL type | Nullable | Default |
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
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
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
| `is_visible_in_portfolio` | `integer` | No | `0` |
| `label_ar` | `text` | Yes | — |
| `label_en` | `text` | Yes | — |
| `status_label_ar` | `text` | Yes | — |
| `status_label_en` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `projects_is_published_check` | CHECK | — | — |
| `projects_is_visible_in_portfolio_check` | CHECK | — | — |
| `projects_locale_check` | CHECK | — | — |
| `projects_pkey` | PRIMARY KEY | `id` | — |
| `projects_slug_key` | UNIQUE | `slug` | — |
| `projects_status_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `idx_projects_portfolio_visible` | `CREATE INDEX idx_projects_portfolio_visible ON public.projects USING btree (is_visible_in_portfolio, is_published, sort_order)` |
| `idx_projects_published_sort` | `CREATE INDEX idx_projects_published_sort ON public.projects USING btree (is_published, status, sort_order)` |
| `projects_pkey` | `CREATE UNIQUE INDEX projects_pkey ON public.projects USING btree (id)` |
| `projects_slug_key` | `CREATE UNIQUE INDEX projects_slug_key ON public.projects USING btree (slug)` |

### `reactions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `target_type` | `text` | No | — |
| `target_id` | `text` | No | — |
| `follower_id` | `text` | Yes | — |
| `reaction` | `text` | No | — |
| `created_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `reactions_follower_id_fkey` | FOREIGN KEY | `follower_id` | — |
| `reactions_pkey` | PRIMARY KEY | `id` | — |
| `reactions_reaction_check` | CHECK | — | — |
| `reactions_target_type_check` | CHECK | — | — |
| `reactions_target_type_target_id_follower_id_reaction_key` | UNIQUE | `target_type`, `target_id`, `follower_id`, `reaction` | — |

**Indexes**

| Name | Definition |
|---|---|
| `reactions_pkey` | `CREATE UNIQUE INDEX reactions_pkey ON public.reactions USING btree (id)` |
| `reactions_target_type_target_id_follower_id_reaction_key` | `CREATE UNIQUE INDEX reactions_target_type_target_id_follower_id_reaction_key ON public.reactions USING btree (target_type, target_id, follower_id, reaction)` |

### `resume_sections`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `section_key` | `text` | No | — |
| `locale` | `text` | No | — |
| `title` | `text` | No | — |
| `subtitle` | `text` | Yes | — |
| `body` | `text` | Yes | — |
| `content_json` | `jsonb` | No | `'{}'::jsonb` |
| `source_url` | `text` | Yes | — |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `updated_at` | `timestamp with time zone` | No | `CURRENT_TIMESTAMP` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `resume_sections_is_published_check` | CHECK | — | — |
| `resume_sections_locale_check` | CHECK | — | — |
| `resume_sections_pkey` | PRIMARY KEY | `id` | — |
| `resume_sections_section_key_locale_key` | UNIQUE | `section_key`, `locale` | — |

**Indexes**

| Name | Definition |
|---|---|
| `resume_sections_pkey` | `CREATE UNIQUE INDEX resume_sections_pkey ON public.resume_sections USING btree (id)` |
| `resume_sections_section_key_locale_key` | `CREATE UNIQUE INDEX resume_sections_section_key_locale_key ON public.resume_sections USING btree (section_key, locale)` |

### `role_permissions`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `role_id` | `text` | No | — |
| `permission_id` | `text` | No | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `role_permissions_permission_id_fkey` | FOREIGN KEY | `permission_id` | — |
| `role_permissions_pkey` | PRIMARY KEY | `role_id`, `permission_id` | — |
| `role_permissions_role_id_fkey` | FOREIGN KEY | `role_id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `role_permissions_pkey` | `CREATE UNIQUE INDEX role_permissions_pkey ON public.role_permissions USING btree (role_id, permission_id)` |

### `roles`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `description` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `roles_name_key` | UNIQUE | `name` | — |
| `roles_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `roles_name_key` | `CREATE UNIQUE INDEX roles_name_key ON public.roles USING btree (name)` |
| `roles_pkey` | `CREATE UNIQUE INDEX roles_pkey ON public.roles USING btree (id)` |

### `site_settings`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `key` | `text` | No | — |
| `value_json` | `text` | No | — |
| `updated_by` | `text` | Yes | — |
| `updated_at` | `text` | No | `to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text)` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `site_settings_pkey` | PRIMARY KEY | `key` | — |
| `site_settings_updated_by_fkey` | FOREIGN KEY | `updated_by` | — |

**Indexes**

| Name | Definition |
|---|---|
| `idx_site_settings_rate_limit_expiry` | `CREATE INDEX idx_site_settings_rate_limit_expiry ON public.site_settings USING btree (updated_at) WHERE (key ~~ 'rl:%'::text)` |
| `site_settings_pkey` | `CREATE UNIQUE INDEX site_settings_pkey ON public.site_settings USING btree (key)` |

### `skills`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `locale` | `text` | No | `'en'::text` |
| `category` | `text` | No | — |
| `proficiency` | `text` | Yes | — |
| `sort_order` | `integer` | No | `0` |
| `is_published` | `integer` | No | `1` |
| `name_ar` | `text` | Yes | — |
| `display_group` | `text` | Yes | — |
| `display_group_ar` | `text` | Yes | — |
| `display_group_en` | `text` | Yes | — |
| `evidence_type` | `text` | Yes | — |
| `source_note` | `text` | Yes | — |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `skills_is_published_check` | CHECK | — | — |
| `skills_locale_check` | CHECK | — | — |
| `skills_name_locale_key` | UNIQUE | `name`, `locale` | — |
| `skills_pkey` | PRIMARY KEY | `id` | — |
| `skills_proficiency_check` | CHECK | — | — |

**Indexes**

| Name | Definition |
|---|---|
| `skills_name_locale_key` | `CREATE UNIQUE INDEX skills_name_locale_key ON public.skills USING btree (name, locale)` |
| `skills_pkey` | `CREATE UNIQUE INDEX skills_pkey ON public.skills USING btree (id)` |

### `technologies`

| Column | PostgreSQL type | Nullable | Default |
|---|---|---|---|
| `id` | `text` | No | — |
| `name` | `text` | No | — |
| `category` | `text` | Yes | — |
| `logo_url` | `text` | Yes | — |
| `website_url` | `text` | Yes | — |
| `is_published` | `integer` | No | `1` |
| `archived` | `integer` | No | `0` |

**Constraints**

| Name | Type | Columns | References |
|---|---|---|---|
| `technologies_archived_check` | CHECK | — | — |
| `technologies_is_published_check` | CHECK | — | — |
| `technologies_name_key` | UNIQUE | `name` | — |
| `technologies_pkey` | PRIMARY KEY | `id` | — |

**Indexes**

| Name | Definition |
|---|---|
| `idx_technologies_public` | `CREATE INDEX idx_technologies_public ON public.technologies USING btree (is_published, archived, name)` |
| `technologies_name_key` | `CREATE UNIQUE INDEX technologies_name_key ON public.technologies USING btree (name)` |
| `technologies_pkey` | `CREATE UNIQUE INDEX technologies_pkey ON public.technologies USING btree (id)` |

## Migration ledger contract

The live `public._mghal_migrations` table has three required columns:

| Column | Type | Nullable |
|---|---|---|
| `id` | `text` | No |
| `checksum` | `text` | No |
| `applied_at` | `text` | No |

The production and validation ledgers contain the same 26 IDs and checksums. The ledger is ordered by migration ID; do not assume a `version` column exists.

## Safety and interpretation

- This document is an observed schema snapshot, not a migration script.
- It does not authorize schema changes, data changes, or deletion of tables/indexes.
- Do not use `prisma db push`; continue using ordered PostgreSQL SQL migrations and the existing ledger contract.
- Review migration SQL and data impact independently before any future production promotion.
- A schema match does not replace authenticated API tests, content-integrity checks, backup/restore drills, or release acceptance.
