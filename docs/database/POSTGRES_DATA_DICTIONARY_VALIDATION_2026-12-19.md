# PostgreSQL Data Dictionary — M.GH.AL

**Snapshot date:** 2026-12-19 22:xx +03:00 (read-only metadata inspection)
**Database:** `mghal_portfolio` / PostgreSQL 17
**Production branch:** `br-morning-cherry-b9l25msz`
**Validation branch:** `br-raspy-band-b9ng2i52`

## Scope and safety

This is a schema-metadata snapshot of the existing validation branch after candidate migrations `0014–0026`. It documents names, SQL types, nullability, defaults, and declared foreign keys only. It contains no row values, credentials, or secrets. It is not a production schema migration, not a clean baseline, and not approval to promote validation schema to Production.

- Production: 31 public base tables; migration ledger reports 13 entries (latest: `0013_credentials_catalog_sync`).
- Validation: 49 public base tables and 514 columns; migration ledger reports 26 entries (latest: `0026_administrator_least_privilege`).
- Validation declares 40 foreign-key columns/relationships in the inspected catalog.
- Validation is already migrated through 0026 and must not be treated as a clean Production-derived test database.

## Table inventory

| Table | Columns |
|---|---:|
| `_mghal_migrations` | 3 |
| `achievements` | 13 |
| `admin_export_jobs` | 10 |
| `admin_localization_entries` | 9 |
| `admin_record_relations` | 7 |
| `admin_record_revisions` | 7 |
| `admin_records` | 25 |
| `admin_resource_archive_snapshots` | 8 |
| `admin_sessions` | 8 |
| `admin_survey_responses` | 8 |
| `admin_user_roles` | 2 |
| `admin_users` | 8 |
| `analytics_events` | 9 |
| `article_categories` | 4 |
| `articles` | 17 |
| `audit_logs` | 9 |
| `certificates` | 40 |
| `comments` | 6 |
| `contact_messages` | 11 |
| `credly_skill_wallet` | 7 |
| `daily_posts` | 14 |
| `education` | 17 |
| `follower_identities` | 9 |
| `follower_identity_sessions` | 3 |
| `follower_project_follows` | 3 |
| `follower_tokens` | 6 |
| `followers` | 9 |
| `identity_profiles` | 12 |
| `institution_people` | 9 |
| `institution_repositories` | 13 |
| `institutions` | 16 |
| `learning_progress` | 10 |
| `media` | 12 |
| `media_admin_metadata` | 15 |
| `media_asset_revisions` | 9 |
| `oauth_transactions` | 6 |
| `organization_repositories` | 27 |
| `organizations` | 22 |
| `permissions` | 3 |
| `profile_links` | 7 |
| `project_technologies` | 2 |
| `projects` | 33 |
| `reactions` | 6 |
| `resume_sections` | 11 |
| `role_permissions` | 2 |
| `roles` | 3 |
| `site_settings` | 4 |
| `skills` | 13 |
| `technologies` | 7 |

## Column dictionary

### `_mghal_migrations`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `checksum` | `text` | NO | — |
| `applied_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `achievements`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `title` | `text` | NO | — |
| `description` | `text` | YES | — |
| `achieved_at` | `text` | YES | — |
| `related_project_id` | `text` | YES | — |
| `media_id` | `text` | YES | — |
| `is_published` | `integer` | NO | 1 |
| `sort_order` | `integer` | NO | 0 |
| `title_ar` | `text` | YES | — |
| `title_en` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `description_en` | `text` | YES | — |

### `admin_export_jobs`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `requested_by` | `text` | YES | — |
| `report_key` | `text` | NO | — |
| `filters_json` | `jsonb` | NO | '{}'::jsonb |
| `output_format` | `text` | NO | — |
| `status` | `text` | NO | 'queued'::text |
| `result_metadata` | `jsonb` | NO | '{}'::jsonb |
| `error_code` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `finished_at` | `text` | YES | — |

### `admin_localization_entries`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `namespace` | `text` | NO | — |
| `entry_key` | `text` | NO | — |
| `locale` | `text` | NO | — |
| `value` | `text` | NO | — |
| `source` | `text` | YES | — |
| `status` | `text` | NO | 'complete'::text |
| `updated_by` | `text` | YES | — |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `admin_record_relations`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `source_record_id` | `text` | NO | — |
| `target_record_id` | `text` | NO | — |
| `relation_type` | `text` | NO | — |
| `metadata` | `jsonb` | NO | '{}'::jsonb |
| `created_by` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `admin_record_revisions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `record_id` | `text` | NO | — |
| `version` | `integer` | NO | — |
| `snapshot` | `jsonb` | NO | — |
| `actor_user_id` | `text` | YES | — |
| `reason` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `admin_records`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `domain` | `text` | NO | — |
| `record_type` | `text` | NO | — |
| `slug` | `text` | YES | — |
| `title_ar` | `text` | NO | — |
| `title_en` | `text` | NO | — |
| `summary_ar` | `text` | YES | — |
| `summary_en` | `text` | YES | — |
| `body_ar` | `text` | YES | — |
| `body_en` | `text` | YES | — |
| `payload` | `jsonb` | NO | '{}'::jsonb |
| `visibility` | `text` | NO | 'public'::text |
| `status` | `text` | NO | 'published'::text |
| `scheduled_at` | `text` | YES | — |
| `published_at` | `text` | YES | — |
| `starts_at` | `text` | YES | — |
| `ends_at` | `text` | YES | — |
| `due_at` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `version` | `integer` | NO | 1 |
| `created_by` | `text` | YES | — |
| `updated_by` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `archived_at` | `text` | YES | — |

### `admin_resource_archive_snapshots`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `resource_table` | `text` | NO | — |
| `resource_id` | `text` | NO | — |
| `snapshot` | `jsonb` | NO | — |
| `actor_user_id` | `text` | YES | — |
| `reason` | `text` | YES | — |
| `archived_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |
| `restored_at` | `timestamp with time zone` | YES | — |

### `admin_sessions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `user_id` | `text` | NO | — |
| `token_hash` | `text` | NO | — |
| `expires_at` | `text` | NO | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `revoked_at` | `text` | YES | — |
| `ip_hash` | `text` | YES | — |
| `user_agent` | `text` | YES | — |

### `admin_survey_responses`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `survey_record_id` | `text` | NO | — |
| `respondent_hash` | `text` | YES | — |
| `answers_json` | `jsonb` | NO | — |
| `consent_at` | `text` | YES | — |
| `moderation_status` | `text` | NO | 'pending'::text |
| `retention_until` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `admin_user_roles`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `user_id` | `text` | NO | — |
| `role_id` | `text` | NO | — |

### `admin_users`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `email` | `text` | NO | — |
| `password_hash` | `text` | NO | — |
| `display_name` | `text` | NO | — |
| `status` | `text` | NO | 'active'::text |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `last_login_at` | `text` | YES | — |

### `analytics_events`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `event_type` | `text` | NO | — |
| `path` | `text` | NO | — |
| `target_type` | `text` | YES | — |
| `target_id` | `text` | YES | — |
| `referrer_host` | `text` | YES | — |
| `session_hash` | `text` | YES | — |
| `country_code` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `article_categories`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `name_ar` | `text` | NO | — |
| `name_en` | `text` | NO | — |

### `articles`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `locale` | `text` | NO | — |
| `title` | `text` | NO | — |
| `excerpt` | `text` | YES | — |
| `body` | `text` | NO | — |
| `status` | `text` | NO | 'Draft'::text |
| `category_id` | `text` | YES | — |
| `cover_media_id` | `text` | YES | — |
| `seo_title` | `text` | YES | — |
| `seo_description` | `text` | YES | — |
| `canonical_url` | `text` | YES | — |
| `scheduled_at` | `text` | YES | — |
| `published_at` | `text` | YES | — |
| `author_id` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `audit_logs`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `actor_user_id` | `text` | YES | — |
| `action` | `text` | NO | — |
| `resource_type` | `text` | NO | — |
| `resource_id` | `text` | YES | — |
| `before_json` | `text` | YES | — |
| `after_json` | `text` | YES | — |
| `request_id` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `certificates`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `title` | `text` | NO | — |
| `issuer` | `text` | NO | — |
| `category` | `text` | NO | — |
| `credential_id` | `text` | YES | — |
| `issued_at` | `text` | YES | — |
| `expires_at` | `text` | YES | — |
| `verification_url` | `text` | YES | — |
| `image_media_id` | `text` | YES | — |
| `pdf_media_id` | `text` | YES | — |
| `qr_url` | `text` | YES | — |
| `description` | `text` | YES | — |
| `is_published` | `integer` | NO | 1 |
| `sort_order` | `integer` | NO | 0 |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `title_ar` | `text` | YES | — |
| `title_en` | `text` | YES | — |
| `issuer_ar` | `text` | YES | — |
| `issuer_en` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `description_en` | `text` | YES | — |
| `badge_image_url` | `text` | YES | — |
| `source_file_url` | `text` | YES | — |
| `preview_image_url` | `text` | YES | — |
| `tags_ar` | `jsonb` | NO | '[]'::jsonb |
| `tags_en` | `jsonb` | NO | '[]'::jsonb |
| `badge_skills_ar` | `jsonb` | NO | '[]'::jsonb |
| `badge_skills_en` | `jsonb` | NO | '[]'::jsonb |
| `trainer` | `text` | YES | — |
| `program` | `text` | YES | — |
| `credential_kind` | `text` | YES | — |
| `platform_date` | `text` | YES | — |
| `team_name` | `text` | YES | — |
| `project_name` | `text` | YES | — |
| `source_key` | `text` | YES | — |
| `provider_key` | `text` | YES | — |
| `display_date_ar` | `text` | YES | — |
| `display_date_en` | `text` | YES | — |

### `comments`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `article_id` | `text` | NO | — |
| `follower_id` | `text` | YES | — |
| `body` | `text` | NO | — |
| `status` | `text` | NO | 'pending'::text |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `contact_messages`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `sender_name` | `text` | NO | — |
| `sender_email` | `text` | NO | — |
| `subject` | `text` | NO | — |
| `message` | `text` | NO | — |
| `locale` | `text` | NO | — |
| `status` | `text` | NO | 'new'::text |
| `consent_at` | `text` | NO | — |
| `admin_note` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `credly_skill_wallet`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `name_en` | `text` | NO | — |
| `name_ar` | `text` | NO | — |
| `source_url` | `text` | NO | — |
| `source_kind` | `text` | NO | 'credly-public-wallet'::text |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |

### `daily_posts`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `title` | `text` | NO | — |
| `body` | `text` | NO | — |
| `tag` | `text` | NO | — |
| `location` | `text` | YES | — |
| `image_url` | `text` | YES | — |
| `is_story` | `boolean` | NO | false |
| `likes_count` | `integer` | NO | 0 |
| `created_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |
| `media_type` | `text` | NO | 'image'::text |
| `is_reel` | `boolean` | NO | false |
| `project_url` | `text` | YES | — |
| `project_slug` | `text` | YES | — |

### `education`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `institution` | `text` | NO | — |
| `degree` | `text` | YES | — |
| `field_of_study` | `text` | YES | — |
| `location` | `text` | YES | — |
| `start_date` | `text` | YES | — |
| `end_date` | `text` | YES | — |
| `status` | `text` | NO | 'in_progress'::text |
| `description` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `institution_id` | `text` | YES | — |
| `institution_ar` | `text` | YES | — |
| `degree_ar` | `text` | YES | — |
| `field_of_study_ar` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `location_ar` | `text` | YES | — |

### `follower_identities`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `follower_id` | `text` | NO | — |
| `provider` | `text` | NO | — |
| `provider_subject` | `text` | NO | — |
| `email` | `text` | NO | — |
| `email_verified` | `integer` | NO | 0 |
| `display_name` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `follower_identity_sessions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `visitor_hash` | `text` | NO | — |
| `follower_id` | `text` | NO | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `follower_project_follows`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `follower_id` | `text` | NO | — |
| `project_slug` | `text` | NO | — |
| `created_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |

### `follower_tokens`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `follower_id` | `text` | NO | — |
| `token_hash` | `text` | NO | — |
| `purpose` | `text` | NO | — |
| `expires_at` | `text` | NO | — |
| `used_at` | `text` | YES | — |

### `followers`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `email_hash` | `text` | YES | — |
| `email_ciphertext` | `text` | YES | — |
| `display_name` | `text` | YES | — |
| `status` | `text` | NO | 'active'::text |
| `verified_at` | `text` | YES | — |
| `consent_at` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `unsubscribed_at` | `text` | YES | — |

### `identity_profiles`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `locale` | `text` | NO | — |
| `full_name` | `text` | NO | — |
| `professional_title` | `text` | NO | — |
| `headline` | `text` | YES | — |
| `biography` | `text` | YES | — |
| `location` | `text` | YES | — |
| `avatar_media_id` | `text` | YES | — |
| `is_published` | `integer` | NO | 1 |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `avatar_url` | `text` | YES | — |
| `alternate_names` | `jsonb` | NO | '[]'::jsonb |

### `institution_people`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `institution_id` | `text` | NO | — |
| `person_name_en` | `text` | NO | — |
| `person_name_ar` | `text` | NO | — |
| `role_en` | `text` | NO | — |
| `role_ar` | `text` | NO | — |
| `relation_type` | `text` | NO | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |

### `institution_repositories`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `institution_id` | `text` | NO | — |
| `repository_owner` | `text` | NO | — |
| `repository_name` | `text` | NO | — |
| `product_name_en` | `text` | NO | — |
| `product_name_ar` | `text` | NO | — |
| `repository_url` | `text` | NO | — |
| `readme_url` | `text` | YES | — |
| `description_en` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `stack_json` | `jsonb` | NO | '[]'::jsonb |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |

### `institutions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `kind` | `text` | NO | — |
| `name_en` | `text` | NO | — |
| `name_ar` | `text` | NO | — |
| `description_en` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `location_en` | `text` | YES | — |
| `location_ar` | `text` | YES | — |
| `website_url` | `text` | YES | — |
| `github_url` | `text` | YES | — |
| `ror_identifier` | `text` | YES | — |
| `logo_url` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `updated_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |

### `learning_progress`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `name_ar` | `text` | NO | — |
| `name_en` | `text` | NO | — |
| `progress_percent` | `integer` | NO | 0 |
| `duration` | `text` | YES | — |
| `difficulty` | `text` | YES | — |
| `course_url` | `text` | NO | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `updated_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |

### `media`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `storage_provider` | `text` | NO | — |
| `storage_key` | `text` | NO | — |
| `public_url` | `text` | YES | — |
| `original_name` | `text` | NO | — |
| `mime_type` | `text` | NO | — |
| `size_bytes` | `integer` | NO | — |
| `alt_ar` | `text` | YES | — |
| `alt_en` | `text` | YES | — |
| `uploaded_by` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `blob_data` | `bytea` | YES | — |

### `media_admin_metadata`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `media_id` | `text` | NO | — |
| `sha256` | `text` | YES | — |
| `detected_mime_type` | `text` | YES | — |
| `width` | `integer` | YES | — |
| `height` | `integer` | YES | — |
| `duration_ms` | `bigint` | YES | — |
| `source_url` | `text` | YES | — |
| `creator` | `text` | YES | — |
| `rights_holder` | `text` | YES | — |
| `license` | `text` | YES | — |
| `permission_reference` | `text` | YES | — |
| `visibility` | `text` | NO | 'private'::text |
| `lifecycle_state` | `text` | NO | 'active'::text |
| `archived_at` | `text` | YES | — |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `media_asset_revisions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `asset_group_id` | `text` | NO | — |
| `media_id` | `text` | NO | — |
| `revision_number` | `integer` | NO | — |
| `replaces_media_id` | `text` | YES | — |
| `checksum_sha256` | `text` | YES | — |
| `metadata_snapshot` | `jsonb` | NO | '{}'::jsonb |
| `created_by` | `text` | YES | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `oauth_transactions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `state_hash` | `text` | NO | — |
| `visitor_hash` | `text` | NO | — |
| `code_verifier` | `text` | NO | — |
| `return_path` | `text` | NO | — |
| `expires_at` | `text` | NO | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `organization_repositories`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `organization_id` | `text` | NO | — |
| `repository_owner` | `text` | NO | — |
| `repository_name` | `text` | NO | — |
| `product_name_en` | `text` | NO | — |
| `product_name_ar` | `text` | NO | — |
| `repository_url` | `text` | NO | — |
| `readme_url` | `text` | YES | — |
| `category_en` | `text` | YES | — |
| `category_ar` | `text` | YES | — |
| `description_en` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `status_en` | `text` | YES | — |
| `status_ar` | `text` | YES | — |
| `note_en` | `text` | YES | — |
| `note_ar` | `text` | YES | — |
| `default_branch` | `text` | NO | 'main'::text |
| `visibility` | `text` | NO | 'public'::text |
| `archived` | `integer` | NO | 0 |
| `stack_json` | `jsonb` | NO | '[]'::jsonb |
| `image_url` | `text` | YES | — |
| `image_alt_en` | `text` | YES | — |
| `linked_project_id` | `text` | YES | — |
| `source_url` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `updated_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |

### `organizations`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `name_en` | `text` | NO | — |
| `name_ar` | `text` | NO | — |
| `tagline_en` | `text` | YES | — |
| `tagline_ar` | `text` | YES | — |
| `description_en` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `mission_en` | `text` | YES | — |
| `mission_ar` | `text` | YES | — |
| `github_url` | `text` | YES | — |
| `website_url` | `text` | YES | — |
| `logo_url` | `text` | YES | — |
| `contact_email` | `text` | YES | — |
| `focus_en` | `jsonb` | NO | '[]'::jsonb |
| `focus_ar` | `jsonb` | NO | '[]'::jsonb |
| `public_repository_count` | `integer` | NO | 0 |
| `project_count` | `integer` | NO | 0 |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `created_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |
| `updated_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |

### `permissions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `code` | `text` | NO | — |
| `description` | `text` | YES | — |

### `profile_links`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `platform` | `text` | NO | — |
| `label_en` | `text` | NO | — |
| `label_ar` | `text` | NO | — |
| `url` | `text` | NO | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |

### `project_technologies`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `project_id` | `text` | NO | — |
| `technology_id` | `text` | NO | — |

### `projects`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `name` | `text` | NO | — |
| `locale` | `text` | NO | 'en'::text |
| `short_description` | `text` | YES | — |
| `description` | `text` | YES | — |
| `status` | `text` | NO | — |
| `repository_url` | `text` | YES | — |
| `live_url` | `text` | YES | — |
| `cover_media_id` | `text` | YES | — |
| `started_at` | `text` | YES | — |
| `completed_at` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |
| `name_ar` | `text` | YES | — |
| `short_description_ar` | `text` | YES | — |
| `description_ar` | `text` | YES | — |
| `readme_url` | `text` | YES | — |
| `repository_owner` | `text` | YES | — |
| `repository_name` | `text` | YES | — |
| `category` | `text` | YES | — |
| `category_ar` | `text` | YES | — |
| `stack_json` | `jsonb` | NO | '[]'::jsonb |
| `division` | `text` | YES | — |
| `evidence_level` | `text` | YES | — |
| `ownership_type` | `text` | YES | — |
| `is_visible_in_portfolio` | `integer` | NO | 0 |
| `label_ar` | `text` | YES | — |
| `label_en` | `text` | YES | — |
| `status_label_ar` | `text` | YES | — |
| `status_label_en` | `text` | YES | — |

### `reactions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `target_type` | `text` | NO | — |
| `target_id` | `text` | NO | — |
| `follower_id` | `text` | YES | — |
| `reaction` | `text` | NO | — |
| `created_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `resume_sections`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `section_key` | `text` | NO | — |
| `locale` | `text` | NO | — |
| `title` | `text` | NO | — |
| `subtitle` | `text` | YES | — |
| `body` | `text` | YES | — |
| `content_json` | `jsonb` | NO | '{}'::jsonb |
| `source_url` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `updated_at` | `timestamp with time zone` | NO | CURRENT_TIMESTAMP |

### `role_permissions`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `role_id` | `text` | NO | — |
| `permission_id` | `text` | NO | — |

### `roles`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `name` | `text` | NO | — |
| `description` | `text` | YES | — |

### `site_settings`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `key` | `text` | NO | — |
| `value_json` | `text` | NO | — |
| `updated_by` | `text` | YES | — |
| `updated_at` | `text` | NO | to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'::text), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'::text) |

### `skills`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `name` | `text` | NO | — |
| `locale` | `text` | NO | 'en'::text |
| `category` | `text` | NO | — |
| `proficiency` | `text` | YES | — |
| `sort_order` | `integer` | NO | 0 |
| `is_published` | `integer` | NO | 1 |
| `name_ar` | `text` | YES | — |
| `display_group` | `text` | YES | — |
| `display_group_ar` | `text` | YES | — |
| `display_group_en` | `text` | YES | — |
| `evidence_type` | `text` | YES | — |
| `source_note` | `text` | YES | — |

### `technologies`

| Column | SQL type | Nullable | Default |
|---|---|---:|---|
| `id` | `text` | NO | — |
| `name` | `text` | NO | — |
| `category` | `text` | YES | — |
| `logo_url` | `text` | YES | — |
| `website_url` | `text` | YES | — |
| `is_published` | `integer` | NO | 1 |
| `archived` | `integer` | NO | 0 |

## Declared foreign-key relationships

| Source | Target | ON UPDATE | ON DELETE |
|---|---|---|---|
| `achievements.related_project_id` | `projects.id` | NO ACTION | SET NULL |
| `admin_export_jobs.requested_by` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_localization_entries.updated_by` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_record_relations.target_record_id` | `admin_records.id` | NO ACTION | RESTRICT |
| `admin_record_relations.source_record_id` | `admin_records.id` | NO ACTION | RESTRICT |
| `admin_record_relations.created_by` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_record_revisions.actor_user_id` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_record_revisions.record_id` | `admin_records.id` | NO ACTION | RESTRICT |
| `admin_records.created_by` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_records.updated_by` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_resource_archive_snapshots.actor_user_id` | `admin_users.id` | NO ACTION | SET NULL |
| `admin_sessions.user_id` | `admin_users.id` | NO ACTION | CASCADE |
| `admin_survey_responses.survey_record_id` | `admin_records.id` | NO ACTION | RESTRICT |
| `admin_user_roles.user_id` | `admin_users.id` | NO ACTION | CASCADE |
| `admin_user_roles.role_id` | `roles.id` | NO ACTION | CASCADE |
| `articles.author_id` | `admin_users.id` | NO ACTION | SET NULL |
| `articles.category_id` | `article_categories.id` | NO ACTION | SET NULL |
| `audit_logs.actor_user_id` | `admin_users.id` | NO ACTION | SET NULL |
| `comments.article_id` | `articles.id` | NO ACTION | CASCADE |
| `comments.follower_id` | `followers.id` | NO ACTION | SET NULL |
| `education.institution_id` | `institutions.id` | NO ACTION | SET NULL |
| `follower_identities.follower_id` | `followers.id` | NO ACTION | CASCADE |
| `follower_identity_sessions.follower_id` | `followers.id` | NO ACTION | CASCADE |
| `follower_project_follows.follower_id` | `followers.id` | NO ACTION | CASCADE |
| `follower_tokens.follower_id` | `followers.id` | NO ACTION | CASCADE |
| `institution_people.institution_id` | `institutions.id` | NO ACTION | CASCADE |
| `institution_repositories.institution_id` | `institutions.id` | NO ACTION | CASCADE |
| `media.uploaded_by` | `admin_users.id` | NO ACTION | SET NULL |
| `media_admin_metadata.media_id` | `media.id` | NO ACTION | RESTRICT |
| `media_asset_revisions.created_by` | `admin_users.id` | NO ACTION | SET NULL |
| `media_asset_revisions.media_id` | `media.id` | NO ACTION | RESTRICT |
| `media_asset_revisions.replaces_media_id` | `media.id` | NO ACTION | RESTRICT |
| `organization_repositories.linked_project_id` | `projects.id` | NO ACTION | SET NULL |
| `organization_repositories.organization_id` | `organizations.id` | NO ACTION | RESTRICT |
| `project_technologies.project_id` | `projects.id` | NO ACTION | CASCADE |
| `project_technologies.technology_id` | `technologies.id` | NO ACTION | CASCADE |
| `reactions.follower_id` | `followers.id` | NO ACTION | SET NULL |
| `role_permissions.permission_id` | `permissions.id` | NO ACTION | CASCADE |
| `role_permissions.role_id` | `roles.id` | NO ACTION | CASCADE |
| `site_settings.updated_by` | `admin_users.id` | NO ACTION | SET NULL |

## Known interpretation limits

- `information_schema` captures declared relational constraints; it does not prove application-level ownership rules, uniqueness expectations not represented as constraints, row-level data quality, or whether all relationships are semantically correct.
- SQL defaults are recorded verbatim as exposed by PostgreSQL. Application behavior may override them.
- This inventory is a Phase 3 evidence artifact. It does not resolve Phase 4 historical migration-source mapping, canonical checksum policy, migration locking, backup/restore, or clean-upgrade verification.
- Production and validation schemas intentionally differ at this point; no Production DDL or data was changed to produce this document.
