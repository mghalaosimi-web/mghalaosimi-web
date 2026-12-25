const PUBLIC_RECORD_DOMAINS = new Set([
  "academic", "contributions", "project_operations", "events", "teams",
  "surveys", "research", "calendar", "goals",
]);

const CV_VARIANTS = new Set(["full", "technical", "academic", "concise"]);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function encodeCursor(publishedAt, id) {
  return Buffer.from(JSON.stringify({ t: String(publishedAt), id: String(id) }), "utf8").toString("base64url");
}

function decodeCursor(raw) {
  if (!raw || typeof raw !== "string" || raw.length > 300) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    if (!parsed || typeof parsed.t !== "string" || typeof parsed.id !== "string") return null;
    if (!Number.isFinite(Date.parse(parsed.t)) || !parsed.id || parsed.id.length > 128) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseJsonField(value, fallback) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "object") return value;
  if (typeof value === "string") {
    try { return JSON.parse(value); } catch { return fallback; }
  }
  return fallback;
}

const PUBLIC_RECORD_ACTIVE_SQL =
  "visibility='public' AND (" +
  "(status='published' AND published_at IS NOT NULL AND CAST(published_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ)) OR " +
  "(status='scheduled' AND scheduled_at IS NOT NULL AND CAST(scheduled_at AS TIMESTAMPTZ)<=CAST(? AS TIMESTAMPTZ))" +
  ")";

export async function handlePublicEndpoints({ path, method, url, request, q, out, fail, hash }) {
  if (path === "/api/public/timeline" && method === "GET") {
    const locale = url.searchParams.get("locale") === "en" ? "en" : "ar";
    const domain = String(url.searchParams.get("domain") || "").trim();
    const rawLimit = Number(url.searchParams.get("limit") || 20);
    const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(50, Math.trunc(rawLimit))) : 20;
    const cursor = decodeCursor(url.searchParams.get("cursor"));
    if (url.searchParams.get("cursor") && !cursor) {
      return fail(400, "VALIDATION_ERROR", "Invalid timeline cursor");
    }

    const allowedTimelineDomains = new Set([
      "diary", "article", "project", "certificate", "achievement", ...PUBLIC_RECORD_DOMAINS,
    ]);
    if (domain && !allowedTimelineDomains.has(domain)) {
      return fail(400, "VALIDATION_ERROR", "Invalid timeline domain");
    }

    const now = new Date().toISOString();
    const prefix = locale === "en" ? "/en" : "";
    const parts = [];
    const params = [];

    if (!domain || domain === "diary") {
      parts.push(
        "SELECT d.id, 'daily_posts' AS source, 'diary' AS domain, CASE WHEN d.is_reel THEN 'reel' ELSE 'diary' END AS record_type, " +
        "d.slug, 'ar' AS locale, d.title AS title_ar, d.title AS title_en, LEFT(d.body, 280) AS excerpt, " +
        "('/diaries/' || d.slug) AS canonical_path, d.image_url AS image_url, " +
        "to_char(d.created_at AT TIME ZONE 'UTC','YYYY-MM-DD\"T\"HH24:MI:SS.MS\"Z\"') AS published_at, " +
        "jsonb_build_array(d.tag) AS tags " +
        "FROM daily_posts d " +
        "LEFT JOIN (SELECT DISTINCT ON (resource_id) resource_id, action FROM audit_logs WHERE resource_type='daily_posts' AND action IN ('archive','restore') ORDER BY resource_id, created_at DESC, id DESC) la ON la.resource_id=d.id " +
        "WHERE COALESCE(la.action,'restore')<>'archive'",
      );
    }

    const safeDateExpr = (col, fallback) =>
      `CASE WHEN COALESCE(${col},'') ~ '^\\d{4}-\\d{2}-\\d{2}' THEN to_char(CAST(${col} AS TIMESTAMPTZ) AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') ELSE ${fallback} END`;

    if (!domain || domain === "article") {
      parts.push(
        "SELECT a.id, 'articles' AS source, 'article' AS domain, 'article' AS record_type, " +
        "a.slug, a.locale, a.title AS title_ar, a.title AS title_en, COALESCE(a.excerpt, LEFT(a.body, 280)) AS excerpt, " +
        "(CASE WHEN a.locale='en' THEN '/en/posts/' ELSE '/posts/' END || a.slug) AS canonical_path, " +
        "m.public_url AS image_url, " + safeDateExpr("a.published_at", "a.updated_at") + " AS published_at, '[]'::jsonb AS tags " +
        "FROM articles a " +
        "LEFT JOIN media m ON m.id=a.cover_media_id " +
        "AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') " +
        "AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' " +
        "WHERE a.status='Published' AND a.published_at IS NOT NULL",
      );
    }

    if (!domain || domain === "project") {
      parts.push(
        "SELECT p.id, 'projects' AS source, 'project' AS domain, 'project' AS record_type, " +
        "p.slug, p.locale, COALESCE(NULLIF(p.name_ar,''), p.name) AS title_ar, p.name AS title_en, " +
        (locale === "ar"
          ? "COALESCE(NULLIF(p.short_description_ar,''), p.short_description, '') AS excerpt, "
          : "COALESCE(p.short_description, NULLIF(p.short_description_ar,''), '') AS excerpt, ") +
        "(? || '/projects/' || p.slug) AS canonical_path, " +
        "m.public_url AS image_url, " + safeDateExpr("COALESCE(NULLIF(p.completed_at,''), NULLIF(p.started_at,''), NULLIF(p.updated_at,''), p.created_at)", "p.created_at") + " AS published_at, " +
        "COALESCE(p.stack_json, '[]'::jsonb) AS tags " +
        "FROM projects p " +
        "LEFT JOIN media m ON m.id=p.cover_media_id " +
        "AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') " +
        "AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' " +
        "WHERE p.is_published=1 AND p.status<>'Archived'",
      );
      params.push(prefix);
    }

    if (!domain || domain === "certificate") {
      parts.push(
        "SELECT c.id, 'certificates' AS source, 'certificate' AS domain, 'certificate' AS record_type, " +
        "c.slug, 'en' AS locale, COALESCE(NULLIF(c.title_ar,''), c.title) AS title_ar, COALESCE(NULLIF(c.title_en,''), c.title) AS title_en, " +
        (locale === "ar"
          ? "COALESCE(NULLIF(c.description_ar,''), c.description, c.issuer_ar, c.issuer, '') AS excerpt, "
          : "COALESCE(NULLIF(c.description_en,''), c.description, c.issuer_en, c.issuer, '') AS excerpt, ") +
        "(? || '/credentials/' || c.slug) AS canonical_path, " +
        "COALESCE(c.preview_image_url, c.badge_image_url, m.public_url) AS image_url, " +
        safeDateExpr("COALESCE(NULLIF(c.issued_at,''), c.created_at)", "c.created_at") + " AS published_at, " +
        (locale === "ar" ? "COALESCE(c.tags_ar, '[]'::jsonb) AS tags " : "COALESCE(c.tags_en, '[]'::jsonb) AS tags ") +
        "FROM certificates c " +
        "LEFT JOIN media m ON m.id=c.image_media_id " +
        "AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') " +
        "AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' " +
        "WHERE c.is_published=1",
      );
      params.push(prefix);
    }

    if (!domain || domain === "achievement") {
      parts.push(
        "SELECT ac.id, 'achievements' AS source, 'achievement' AS domain, 'achievement' AS record_type, " +
        "ac.slug, 'ar' AS locale, COALESCE(NULLIF(ac.title_ar,''), ac.title) AS title_ar, COALESCE(NULLIF(ac.title_en,''), ac.title) AS title_en, " +
        (locale === "ar"
          ? "COALESCE(NULLIF(ac.description_ar,''), ac.description, '') AS excerpt, "
          : "COALESCE(NULLIF(ac.description_en,''), ac.description, '') AS excerpt, ") +
        "(? || '/about') AS canonical_path, m.public_url AS image_url, " +
        safeDateExpr("NULLIF(ac.achieved_at,'')", "to_char(CURRENT_TIMESTAMP AT TIME ZONE 'UTC','YYYY-MM-DD\"T\"HH24:MI:SS.MS\"Z\"')") + " AS published_at, " +
        "'[]'::jsonb AS tags " +
        "FROM achievements ac " +
        "LEFT JOIN media m ON m.id=ac.media_id " +
        "AND COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted') " +
        "AND COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active' " +
        "WHERE ac.is_published=1",
      );
      params.push(prefix);
    }

    if (!domain || PUBLIC_RECORD_DOMAINS.has(domain)) {
      const domainClause = domain ? " AND r.domain=?" : " AND r.domain IN (" + [...PUBLIC_RECORD_DOMAINS].map(() => "?").join(",") + ")";
      parts.push(
        "SELECT r.id, 'admin_records' AS source, r.domain, r.record_type, " +
        "COALESCE(r.slug, r.id) AS slug, ? AS locale, r.title_ar, r.title_en, " +
        (locale === "ar" ? "COALESCE(r.summary_ar, r.summary_en, '') AS excerpt, " : "COALESCE(r.summary_en, r.summary_ar, '') AS excerpt, ") +
        "CASE WHEN r.domain='surveys' AND r.slug IS NOT NULL THEN ? || '/surveys/' || r.slug " +
        "WHEN r.domain='academic' THEN ? || '/academic' " +
        "WHEN r.domain='research' THEN ? || '/research' " +
        "ELSE ? || '/timeline' END AS canonical_path, " +
        "NULL AS image_url, " + safeDateExpr("COALESCE(NULLIF(r.published_at,''), NULLIF(r.scheduled_at,''), NULLIF(r.starts_at,''), r.updated_at)", "r.updated_at") + " AS published_at, " +
        "jsonb_build_array(r.domain, r.record_type) AS tags " +
        "FROM admin_records r WHERE " + PUBLIC_RECORD_ACTIVE_SQL + domainClause,
      );
      params.push(locale, prefix, prefix, prefix, prefix, now, now);
      if (domain) params.push(domain);
      else params.push(...PUBLIC_RECORD_DOMAINS);
    }

    const unionSql = parts.join(" UNION ALL ");
    const countRow = await q("SELECT COUNT(*) AS n FROM (" + unionSql + ") feed", ...params).first();
    const total = Number(countRow?.n || 0);

    const outerParams = [...params];
    let cursorClause = "";
    if (cursor) {
      cursorClause = " WHERE (feed.published_at, feed.id) < (?, ?)";
      outerParams.push(cursor.t, cursor.id);
    }
    outerParams.push(limit + 1);

    const rows = await q(
      "SELECT * FROM (" + unionSql + ") feed" + cursorClause +
      " ORDER BY feed.published_at DESC, feed.id DESC LIMIT ?",
      ...outerParams,
    ).all();

    const list = rows.results || [];
    const hasMore = list.length > limit;
    const pageRows = hasMore ? list.slice(0, limit) : list;
    const last = pageRows.at(-1);
    const nextCursor = hasMore && last ? encodeCursor(last.published_at, last.id) : null;

    const data = pageRows.map((row) => ({
      id: row.id,
      source: row.source,
      domain: row.domain,
      recordType: row.record_type,
      slug: row.slug,
      locale: row.locale,
      title: locale === "ar" ? (row.title_ar || row.title_en) : (row.title_en || row.title_ar),
      titleAr: row.title_ar,
      titleEn: row.title_en,
      excerpt: row.excerpt || "",
      canonicalPath: row.canonical_path,
      imageUrl: row.image_url || null,
      publishedAt: row.published_at,
      tags: parseJsonField(row.tags, []),
    }));

    return out({ data, nextCursor, total });
  }

  if (path === "/api/public/cv" && method === "GET") {
    const locale = url.searchParams.get("locale") === "en" ? "en" : "ar";
    const variant = url.searchParams.get("variant") || "full";
    if (!CV_VARIANTS.has(variant)) {
      return fail(400, "VALIDATION_ERROR", "Unsupported CV variant");
    }

    const [profiles, links, sections, education, skills, projects, certificates] = await Promise.all([
      q("SELECT id,locale,full_name,professional_title,headline,biography,location,avatar_media_id,avatar_url,alternate_names,updated_at FROM identity_profiles WHERE is_published=1 ORDER BY CASE WHEN locale=? THEN 0 ELSE 1 END, updated_at DESC LIMIT 2", locale).all(),
      q("SELECT id,platform,label_en,label_ar,url,sort_order FROM profile_links WHERE is_published=1 ORDER BY sort_order ASC, id ASC LIMIT 50").all(),
      q("SELECT id,section_key,locale,title,subtitle,body,content_json,source_url,sort_order,updated_at FROM resume_sections WHERE is_published=1 AND locale=? ORDER BY sort_order ASC, id ASC LIMIT 100", locale).all(),
      q("SELECT id,institution,institution_ar,degree,degree_ar,field_of_study,field_of_study_ar,location,start_date,end_date,status,description,description_ar,institution_id,sort_order FROM education WHERE is_published=1 ORDER BY sort_order ASC, id ASC LIMIT 50").all(),
      q("SELECT id,name,locale,category,proficiency,sort_order FROM skills WHERE is_published=1 AND (locale=? OR locale='en') ORDER BY CASE WHEN locale=? THEN 0 ELSE 1 END, sort_order ASC, id ASC LIMIT 100", locale, locale).all(),
      q("SELECT id,slug,CASE WHEN ?='ar' THEN COALESCE(NULLIF(name_ar,''),name) ELSE name END AS name,CASE WHEN ?='ar' THEN COALESCE(NULLIF(short_description_ar,''),short_description) ELSE short_description END AS short_description,status,category,category_ar,stack_json,repository_url,live_url,division,evidence_level,ownership_type,sort_order,updated_at FROM projects WHERE is_published=1 AND status<>'Archived' ORDER BY sort_order ASC, id ASC LIMIT 50", locale, locale).all(),
      q("SELECT id,slug,CASE WHEN ?='ar' THEN COALESCE(NULLIF(title_ar,''),title) ELSE COALESCE(NULLIF(title_en,''),title) END AS title,CASE WHEN ?='ar' THEN COALESCE(NULLIF(issuer_ar,''),issuer) ELSE COALESCE(NULLIF(issuer_en,''),issuer) END AS issuer,category,credential_id,issued_at,expires_at,verification_url,credential_kind,display_date_ar,display_date_en,sort_order,updated_at FROM certificates WHERE is_published=1 ORDER BY sort_order ASC, id ASC LIMIT 100", locale, locale).all(),
    ]);

    const rawSections = sections.results || [];
    const filteredSections = rawSections.filter((section) => {
      if (variant === "full") return true;
      const key = String(section.section_key || "").toLowerCase();
      if (variant === "concise") return ["summary", "overview", "education", "skills", "experience", "projects"].some((k) => key.includes(k));
      if (variant === "technical") return !key.includes("volunteer") && !key.includes("personal");
      if (variant === "academic") return ["summary", "education", "academic", "research", "credentials", "publications", "skills"].some((k) => key.includes(k));
      return true;
    });

    const projectLimit = variant === "concise" ? 6 : variant === "academic" ? 8 : 50;
    const certLimit = variant === "concise" ? 8 : 100;
    const profileRow = (profiles.results || []).find((p) => p.locale === locale) || (profiles.results || [])[0] || null;

    const revisionInputs = [
      profileRow?.updated_at || "",
      ...rawSections.map((s) => String(s.updated_at || "")),
      ...(projects.results || []).map((p) => String(p.updated_at || "")),
      ...(certificates.results || []).map((c) => String(c.updated_at || "")),
    ].join("|");
    const sourceRevision = (await hash(revisionInputs || "mghal-cv-empty")).slice(0, 16);

    return out({
      locale,
      variant,
      generatedAt: new Date().toISOString(),
      sourceRevision,
      profile: profileRow,
      links: links.results || [],
      sections: filteredSections,
      education: (education.results || []).map((row) => ({
        ...row,
        institutionDisplay: locale === "ar" ? (row.institution_ar || row.institution) : row.institution,
        degreeDisplay: locale === "ar" ? (row.degree_ar || row.degree) : row.degree,
        fieldDisplay: locale === "ar" ? (row.field_of_study_ar || row.field_of_study) : row.field_of_study,
        descriptionDisplay: locale === "ar" ? (row.description_ar || row.description) : row.description,
      })),
      skills: skills.results || [],
      projects: (projects.results || []).slice(0, projectLimit),
      certificates: (certificates.results || []).slice(0, certLimit),
    });
  }

  const surveyMatch = path.match(/^\/api\/public\/surveys\/([^/]+)$/);
  if (surveyMatch && method === "GET") {
    const slug = decodeURIComponent(surveyMatch[1]).trim().toLowerCase();
    if (!SLUG_RE.test(slug) || slug.length > 120) return fail(404, "SURVEY_NOT_FOUND", "Survey not found");
    const now = new Date().toISOString();
    const survey = await q(
      "SELECT id,slug,title_ar,title_en,summary_ar,summary_en,body_ar,body_en,payload,status,starts_at,ends_at,published_at FROM admin_records " +
      "WHERE domain='surveys' AND slug=? AND " + PUBLIC_RECORD_ACTIVE_SQL + " LIMIT 1",
      slug, now, now,
    ).first();
    if (!survey) return fail(404, "SURVEY_NOT_FOUND", "Survey not found");

    const payload = parseJsonField(survey.payload, {});
    const questions = Array.isArray(payload.questions) ? payload.questions : [];
    const anonymousMode = payload.anonymousMode !== false;
    const allowDuplicate = payload.allowDuplicate === true;
    const resultsPublic = payload.resultsPublic === true;
    const minThreshold = Number.isFinite(Number(payload.minThreshold)) ? Math.max(1, Math.trunc(Number(payload.minThreshold))) : 5;

    const countRow = await q(
      "SELECT COUNT(*) AS n FROM admin_survey_responses WHERE survey_record_id=? AND moderation_status<>'rejected'",
      survey.id,
    ).first();
    const totalResponses = Number(countRow?.n || 0);

    let aggregatedQuestions = [];
    const enabled = resultsPublic && totalResponses >= minThreshold;
    if (enabled) {
      const responseRows = await q(
        "SELECT answers_json FROM admin_survey_responses WHERE survey_record_id=? AND moderation_status<>'rejected' LIMIT 2000",
        survey.id,
      ).all();
      const tallies = new Map();
      for (const row of responseRows.results || []) {
        const answers = parseJsonField(row.answers_json, {});
        for (const [qId, val] of Object.entries(answers)) {
          const map = tallies.get(qId) || new Map();
          const values = Array.isArray(val) ? val : [val];
          for (const item of values) {
            const key = String(item);
            map.set(key, (map.get(key) || 0) + 1);
          }
          tallies.set(qId, map);
        }
      }
      aggregatedQuestions = questions.map((question) => {
        const qId = String(question?.id || "");
        const counts = tallies.get(qId);
        return {
          id: qId,
          type: question?.type || "choice",
          counts: counts ? Object.fromEntries(counts) : {},
        };
      });
    }

    return out({
      id: survey.id,
      slug: survey.slug,
      titleAr: survey.title_ar,
      titleEn: survey.title_en,
      summaryAr: survey.summary_ar,
      summaryEn: survey.summary_en,
      status: survey.status,
      anonymousMode,
      allowDuplicate,
      startsAt: survey.starts_at,
      endsAt: survey.ends_at,
      questions,
      aggregateResults: {
        enabled,
        totalResponses,
        questions: aggregatedQuestions,
      },
    });
  }

  const surveySubmitMatch = path.match(/^\/api\/public\/surveys\/([^/]+)\/responses$/);
  if (surveySubmitMatch && method === "POST") {
    const slug = decodeURIComponent(surveySubmitMatch[1]).trim().toLowerCase();
    if (!SLUG_RE.test(slug) || slug.length > 120) return fail(404, "SURVEY_NOT_FOUND", "Survey not found");
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body) ||
        Object.keys(body).some((k) => !["visitorToken", "consent", "answers"].includes(k)) ||
        body.consent !== true || !body.answers || typeof body.answers !== "object" || Array.isArray(body.answers)) {
      return fail(400, "VALIDATION_ERROR", "Provide explicit consent and valid survey answers");
    }
    if (body.visitorToken !== undefined && body.visitorToken !== null &&
        (typeof body.visitorToken !== "string" || body.visitorToken.length < 32 || body.visitorToken.length > 128)) {
      return fail(400, "VALIDATION_ERROR", "Invalid visitor token");
    }
    if (JSON.stringify(body.answers).length > 32768) {
      return fail(400, "VALIDATION_ERROR", "Survey answers payload is too large");
    }

    const now = new Date().toISOString();
    const survey = await q(
      "SELECT id,slug,payload,starts_at,ends_at FROM admin_records " +
      "WHERE domain='surveys' AND slug=? AND " + PUBLIC_RECORD_ACTIVE_SQL + " LIMIT 1",
      slug, now, now,
    ).first();
    if (!survey) return fail(404, "SURVEY_NOT_FOUND", "Survey not found");

    const nowMs = Date.now();
    if (survey.starts_at && Number.isFinite(Date.parse(survey.starts_at)) && nowMs < Date.parse(survey.starts_at)) {
      return fail(400, "SURVEY_NOT_OPEN", "This survey has not started yet");
    }
    if (survey.ends_at && Number.isFinite(Date.parse(survey.ends_at)) && nowMs > Date.parse(survey.ends_at)) {
      return fail(400, "SURVEY_CLOSED", "This survey is closed");
    }

    const payload = parseJsonField(survey.payload, {});
    const questions = Array.isArray(payload.questions) ? payload.questions : [];
    const allowDuplicate = payload.allowDuplicate === true;
    const requireVisitorToken = payload.requireVisitorToken === true;
    if (requireVisitorToken && !body.visitorToken) {
      return fail(401, "VISITOR_SESSION_REQUIRED", "A visitor session is required to respond to this survey");
    }

    if (questions.length > 0) {
      const allowedQ = new Map(questions.map((question) => [String(question.id), question]));
      for (const key of Object.keys(body.answers)) {
        if (!allowedQ.has(key)) return fail(400, "VALIDATION_ERROR", "Unknown survey question: " + key);
      }
      for (const question of questions) {
        const qId = String(question.id || "");
        const answer = body.answers[qId];
        const empty = answer === undefined || answer === null || (typeof answer === "string" && !answer.trim()) || (Array.isArray(answer) && answer.length === 0);
        if (question.required && empty) {
          return fail(400, "VALIDATION_ERROR", "Missing required answer for question: " + qId);
        }
        if (!empty && Array.isArray(question.options) && question.options.length > 0) {
          const validOpts = new Set(question.options.map((opt) => (typeof opt === "object" && opt ? String(opt.value ?? opt.id ?? opt.label) : String(opt))));
          const selected = Array.isArray(answer) ? answer : [answer];
          if (selected.some((item) => !validOpts.has(String(item)))) {
            return fail(400, "VALIDATION_ERROR", "Invalid survey option for question: " + qId);
          }
        }
      }
    }

    const ip = request.headers.get("X-Client-IP") || "unknown";
    const respondentIdentity = body.visitorToken
      ? "visitor:" + await hash(body.visitorToken)
      : "ip:" + await hash(ip + ":" + survey.id);

    if (!allowDuplicate) {
      const existing = await q(
        "SELECT id FROM admin_survey_responses WHERE survey_record_id=? AND respondent_hash=? LIMIT 1",
        survey.id, respondentIdentity,
      ).first();
      if (existing) {
        return fail(409, "DUPLICATE_RESPONSE", "You have already submitted a response to this survey");
      }
    }

    const retentionDays = Number.isFinite(Number(payload.retentionDays)) ? Math.max(1, Math.min(3650, Math.trunc(Number(payload.retentionDays)))) : 365;
    const retentionUntil = new Date(nowMs + retentionDays * 86400000).toISOString();
    const responseId = crypto.randomUUID();

    await q(
      "INSERT INTO admin_survey_responses(id,survey_record_id,respondent_hash,answers_json,consent_at,moderation_status,retention_until,created_at) " +
      "VALUES(?,?,?,?::jsonb,?,'approved',?,?)",
      responseId, survey.id, respondentIdentity, JSON.stringify(body.answers), now, retentionUntil, now,
    ).run();

    return out({ success: true, responseId, submittedAt: now }, 201);
  }

  if (path === "/api/public/search" && method === "GET") {
    const queryText = String(url.searchParams.get("q") || "").trim().slice(0, 120);
    const locale = url.searchParams.get("locale") === "en" ? "en" : "ar";
    const rawLimit = Number(url.searchParams.get("limit") || 20);
    const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(50, Math.trunc(rawLimit))) : 20;
    if (!queryText) return out({ query: "", locale, total: 0, results: [] });

    const pattern = "%" + queryText + "%";
    const prefix = locale === "en" ? "/en" : "";
    const now = new Date().toISOString();
    const perGroup = Math.min(limit, 15);

    const searchSql =
      "SELECT id, type, title, description, href, published_at FROM (" +
      "  (SELECT a.id, 'article' AS type, a.title, COALESCE(a.excerpt,'') AS description, " +
      "   (CASE WHEN a.locale='en' THEN '/en/posts/' ELSE '/posts/' END || a.slug) AS href, a.published_at " +
      "   FROM articles a WHERE a.status='Published' AND a.published_at IS NOT NULL AND a.locale=? AND (a.title ILIKE ? OR COALESCE(a.excerpt,'') ILIKE ? OR a.body ILIKE ?) ORDER BY a.published_at DESC LIMIT ?) " +
      "  UNION ALL " +
      "  (SELECT d.id, 'diary' AS type, d.title, LEFT(d.body, 220) AS description, ('/diaries/' || d.slug) AS href, " +
      "   to_char(d.created_at AT TIME ZONE 'UTC','YYYY-MM-DD\"T\"HH24:MI:SS.MS\"Z\"') AS published_at " +
      "   FROM daily_posts d LEFT JOIN (SELECT DISTINCT ON (resource_id) resource_id, action FROM audit_logs WHERE resource_type='daily_posts' AND action IN ('archive','restore') ORDER BY resource_id, created_at DESC, id DESC) la ON la.resource_id=d.id " +
      "   WHERE COALESCE(la.action,'restore')<>'archive' AND (d.title ILIKE ? OR d.body ILIKE ? OR d.tag ILIKE ?) ORDER BY d.created_at DESC LIMIT ?) " +
      "  UNION ALL " +
      "  (SELECT p.id, 'project' AS type, " +
      (locale === "ar" ? "COALESCE(NULLIF(p.name_ar,''),p.name) AS title, COALESCE(NULLIF(p.short_description_ar,''),p.short_description,'') AS description, " : "p.name AS title, COALESCE(p.short_description,'') AS description, ") +
      "   (? || '/projects/' || p.slug) AS href, COALESCE(p.updated_at, p.created_at) AS published_at " +
      "   FROM projects p WHERE p.is_published=1 AND p.status<>'Archived' AND (p.name ILIKE ? OR COALESCE(p.name_ar,'') ILIKE ? OR COALESCE(p.short_description,'') ILIKE ? OR COALESCE(p.short_description_ar,'') ILIKE ?) ORDER BY p.sort_order ASC LIMIT ?) " +
      "  UNION ALL " +
      "  (SELECT c.id, 'credential' AS type, " +
      (locale === "ar" ? "COALESCE(NULLIF(c.title_ar,''),c.title) AS title, COALESCE(NULLIF(c.issuer_ar,''),c.issuer,'') AS description, " : "COALESCE(NULLIF(c.title_en,''),c.title) AS title, COALESCE(NULLIF(c.issuer_en,''),c.issuer,'') AS description, ") +
      "   (? || '/credentials/' || c.slug) AS href, COALESCE(c.issued_at, c.created_at) AS published_at " +
      "   FROM certificates c WHERE c.is_published=1 AND (c.title ILIKE ? OR COALESCE(c.title_ar,'') ILIKE ? OR COALESCE(c.title_en,'') ILIKE ? OR c.issuer ILIKE ?) ORDER BY c.sort_order ASC LIMIT ?) " +
      "  UNION ALL " +
      "  (SELECT r.id, r.domain AS type, " +
      (locale === "ar" ? "r.title_ar AS title, COALESCE(r.summary_ar,'') AS description, " : "r.title_en AS title, COALESCE(r.summary_en,'') AS description, ") +
      "   CASE WHEN r.domain='surveys' AND r.slug IS NOT NULL THEN ? || '/surveys/' || r.slug WHEN r.domain='academic' THEN ? || '/academic' WHEN r.domain='research' THEN ? || '/research' ELSE ? || '/timeline' END AS href, " +
      "   COALESCE(r.published_at, r.scheduled_at, r.updated_at) AS published_at " +
      "   FROM admin_records r WHERE " + PUBLIC_RECORD_ACTIVE_SQL + " AND (r.title_ar ILIKE ? OR r.title_en ILIKE ? OR COALESCE(r.summary_ar,'') ILIKE ? OR COALESCE(r.summary_en,'') ILIKE ?) ORDER BY r.updated_at DESC LIMIT ?) " +
      ") results LIMIT ?";

    const rows = await q(
      searchSql,
      locale, pattern, pattern, pattern, perGroup,
      pattern, pattern, pattern, perGroup,
      prefix, pattern, pattern, pattern, pattern, perGroup,
      prefix, pattern, pattern, pattern, pattern, perGroup,
      prefix, prefix, prefix, prefix, now, now, pattern, pattern, pattern, pattern, perGroup,
      limit,
    ).all();

    const results = (rows.results || []).map((row) => ({
      id: row.id,
      type: row.type,
      title: row.title,
      description: row.description || "",
      href: row.href,
      publishedAt: row.published_at || null,
    }));

    return out({ query: queryText, locale, total: results.length, results });
  }

  return null;
}
