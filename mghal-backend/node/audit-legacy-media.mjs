import path from "node:path";
import { fileURLToPath } from "node:url";
import { Pool } from "pg";
import { normalizePostgresConnectionString } from "./postgres-adapter.mjs";

/**
 * Read-only legacy media visibility and public-reference integrity audit.
 * Performs only SELECT queries; never modifies database rows.
 */
export async function auditLegacyMediaVisibility(pool) {
  const [summaryRes, ungovernedRes, brokenRefsRes, orphanPublicRes] = await Promise.all([
    pool.query(`
      SELECT
        COUNT(*)::integer AS total_media,
        COUNT(meta.media_id)::integer AS governed_media,
        COUNT(*) FILTER (WHERE meta.media_id IS NULL)::integer AS missing_metadata,
        COUNT(*) FILTER (WHERE COALESCE(meta.visibility, 'private') = 'private')::integer AS effective_private,
        COUNT(*) FILTER (WHERE COALESCE(meta.visibility, 'private') IN ('public', 'unlisted') AND COALESCE(meta.lifecycle_state, 'active') = 'active')::integer AS effective_public_active,
        COUNT(*) FILTER (WHERE COALESCE(meta.lifecycle_state, 'active') = 'archived')::integer AS archived_media,
        COUNT(*) FILTER (WHERE meta.sha256 IS NULL)::integer AS missing_sha256,
        COUNT(*) FILTER (WHERE NULLIF(TRIM(COALESCE(m.alt_ar, '')), '') IS NULL OR NULLIF(TRIM(COALESCE(m.alt_en, '')), '') IS NULL)::integer AS missing_bilingual_alt
      FROM media m
      LEFT JOIN media_admin_metadata meta ON meta.media_id = m.id
    `),
    pool.query(`
      SELECT m.id, m.original_name, m.mime_type, m.size_bytes, m.created_at
      FROM media m
      LEFT JOIN media_admin_metadata meta ON meta.media_id = m.id
      WHERE meta.media_id IS NULL
      ORDER BY m.created_at DESC
      LIMIT 200
    `),
    pool.query(`
      SELECT source_table, record_id, record_slug, media_id, visibility, lifecycle_state
      FROM (
        SELECT 'projects' AS source_table, p.id AS record_id, p.slug AS record_slug, p.cover_media_id AS media_id,
               COALESCE(meta.visibility, 'private') AS visibility, COALESCE(meta.lifecycle_state, 'active') AS lifecycle_state
        FROM projects p
        LEFT JOIN media m ON m.id = p.cover_media_id
        LEFT JOIN media_admin_metadata meta ON meta.media_id = p.cover_media_id
        WHERE p.cover_media_id IS NOT NULL AND p.is_published = 1 AND p.status <> 'Archived'
          AND (m.id IS NULL OR COALESCE(meta.visibility, 'private') NOT IN ('public', 'unlisted') OR COALESCE(meta.lifecycle_state, 'active') <> 'active')
        UNION ALL
        SELECT 'identity_profiles', i.id, i.locale, i.avatar_media_id,
               COALESCE(meta.visibility, 'private'), COALESCE(meta.lifecycle_state, 'active')
        FROM identity_profiles i
        LEFT JOIN media m ON m.id = i.avatar_media_id
        LEFT JOIN media_admin_metadata meta ON meta.media_id = i.avatar_media_id
        WHERE i.avatar_media_id IS NOT NULL AND i.is_published = 1
          AND (m.id IS NULL OR COALESCE(meta.visibility, 'private') NOT IN ('public', 'unlisted') OR COALESCE(meta.lifecycle_state, 'active') <> 'active')
        UNION ALL
        SELECT 'achievements', a.id, a.slug, a.media_id,
               COALESCE(meta.visibility, 'private'), COALESCE(meta.lifecycle_state, 'active')
        FROM achievements a
        LEFT JOIN media m ON m.id = a.media_id
        LEFT JOIN media_admin_metadata meta ON meta.media_id = a.media_id
        WHERE a.media_id IS NOT NULL AND a.is_published = 1
          AND (m.id IS NULL OR COALESCE(meta.visibility, 'private') NOT IN ('public', 'unlisted') OR COALESCE(meta.lifecycle_state, 'active') <> 'active')
        UNION ALL
        SELECT 'articles', a.id, a.slug, a.cover_media_id,
               COALESCE(meta.visibility, 'private'), COALESCE(meta.lifecycle_state, 'active')
        FROM articles a
        LEFT JOIN media m ON m.id = a.cover_media_id
        LEFT JOIN media_admin_metadata meta ON meta.media_id = a.cover_media_id
        WHERE a.cover_media_id IS NOT NULL AND a.status = 'Published' AND a.published_at IS NOT NULL
          AND (m.id IS NULL OR COALESCE(meta.visibility, 'private') NOT IN ('public', 'unlisted') OR COALESCE(meta.lifecycle_state, 'active') <> 'active')
        UNION ALL
        SELECT 'certificates_image', c.id, c.slug, c.image_media_id,
               COALESCE(meta.visibility, 'private'), COALESCE(meta.lifecycle_state, 'active')
        FROM certificates c
        LEFT JOIN media m ON m.id = c.image_media_id
        LEFT JOIN media_admin_metadata meta ON meta.media_id = c.image_media_id
        WHERE c.image_media_id IS NOT NULL AND c.is_published = 1
          AND (m.id IS NULL OR COALESCE(meta.visibility, 'private') NOT IN ('public', 'unlisted') OR COALESCE(meta.lifecycle_state, 'active') <> 'active')
        UNION ALL
        SELECT 'certificates_pdf', c.id, c.slug, c.pdf_media_id,
               COALESCE(meta.visibility, 'private'), COALESCE(meta.lifecycle_state, 'active')
        FROM certificates c
        LEFT JOIN media m ON m.id = c.pdf_media_id
        LEFT JOIN media_admin_metadata meta ON meta.media_id = c.pdf_media_id
        WHERE c.pdf_media_id IS NOT NULL AND c.is_published = 1
          AND (m.id IS NULL OR COALESCE(meta.visibility, 'private') NOT IN ('public', 'unlisted') OR COALESCE(meta.lifecycle_state, 'active') <> 'active')
      ) broken
      LIMIT 200
    `),
    pool.query(`
      SELECT m.id, m.original_name, m.mime_type, meta.visibility
      FROM media m
      JOIN media_admin_metadata meta ON meta.media_id = m.id
      WHERE meta.visibility IN ('public', 'unlisted')
        AND meta.lifecycle_state = 'active'
        AND NOT EXISTS (SELECT 1 FROM projects p WHERE p.cover_media_id = m.id)
        AND NOT EXISTS (SELECT 1 FROM identity_profiles i WHERE i.avatar_media_id = m.id)
        AND NOT EXISTS (SELECT 1 FROM achievements a WHERE a.media_id = m.id)
        AND NOT EXISTS (SELECT 1 FROM articles a WHERE a.cover_media_id = m.id)
        AND NOT EXISTS (SELECT 1 FROM certificates c WHERE c.image_media_id = m.id OR c.pdf_media_id = m.id)
      LIMIT 200
    `),
  ]);

  return {
    auditedAt: new Date().toISOString(),
    summary: summaryRes.rows[0],
    ungovernedMedia: ungovernedRes.rows,
    brokenPublicMediaReferences: brokenRefsRes.rows,
    orphanedPublicMedia: orphanPublicRes.rows,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is required");
    process.exit(1);
  }
  const pool = new Pool({
    connectionString: normalizePostgresConnectionString(process.env.DATABASE_URL),
    max: 1,
    ssl: process.env.PGSSLMODE === "disable" ? false : { rejectUnauthorized: true },
  });
  try {
    const report = await auditLegacyMediaVisibility(pool);
    console.log(JSON.stringify(report, null, 2));
    if (process.argv.includes("--strict") && report.brokenPublicMediaReferences.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    await pool.end();
  }
}
