(() => {
  "use strict";

  const domains = [
    { id: "academic", label: "المساحة الأكاديمية", hint: "سنوات وفصول ومواد ومحاضرات وواجبات واختبارات", types: "academic_year, term, subject, lecture, note, assignment, exam, resource" },
    { id: "contributions", label: "المساهمات الجامعية", hint: "لجان وأنشطة ومبادرات وأعمال تطوعية وأدلة", types: "committee, contribution, activity, volunteering, evidence" },
    { id: "project_operations", label: "إدارة تنفيذ المشاريع", hint: "مهام ومراحل ومخرجات ومشاركون", types: "task, milestone, deliverable, participant" },
    { id: "events", label: "الفعاليات والاجتماعات", hint: "فعاليات واجتماعات وجداول أعمال ومحاضر وقرارات", types: "event, meeting, agenda, minute, decision" },
    { id: "teams", label: "الفرق والمسؤوليات", hint: "فرق وأعضاء وأدوار ومسؤوليات", types: "team, member, responsibility" },
    { id: "surveys", label: "الاستبيانات والتصويت", hint: "استبيانات وأسئلة وتصويت ومقترحات", types: "survey, question, poll, option, suggestion" },
    { id: "research", label: "البحث والنشر العلمي", hint: "أبحاث ومنشورات ومراجع وتقارير ومجموعات بيانات", types: "publication, reference, report, dataset" },
    { id: "calendar", label: "التقويم والتذكيرات", hint: "مواعيد وتذكيرات ومتابعات", types: "calendar_item, reminder, follow_up" },
    { id: "goals", label: "الأهداف والتقدم", hint: "أهداف ومراحل ومؤشرات تقدم", types: "goal, milestone, progress" },
    { id: "localization", label: "إدارة الترجمة", hint: "مفاتيح الترجمة واكتمال العربية والإنجليزية", types: "translation, namespace" },
    { id: "operations", label: "التشغيل والتكاملات", hint: "ملاحظات تشغيل وسجلات تكامل دون حفظ أسرار", types: "operational_note, integration_run" },
  ];

  const domainIcons = Object.freeze({
    academic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6"/></svg>',
    contributions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8.5 12h2l1-2 1.5 4 1-2h1.5"/></svg>',
    project_operations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M13 13h4M13 16h4"/></svg>',
    events: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h6"/></svg>',
    teams: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a4 4 0 0 1 3 4v2"/></svg>',
    surveys: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 10h8M8 14h5M8 18h7"/></svg>',
    research: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11M8 8h6M8 11h4M18 18l3 3"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 13v3l2 1"/></svg>',
    goals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="m12 12 7-7"/></svg>',
    localization: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M7 7h5M7 17h5"/></svg>',
    operations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V6M4 18h16M8 15v-4M12 15V7M16 15V9M20 15V4"/></svg>',
  });

  const state = { domain: "academic", status: "all", query: "", rows: [], editingId: null };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
  const prettyDate = (value) => value ? new Date(value).toLocaleString("ar") : "—";
  const localDate = (value) => value ? String(value).slice(0, 16) : "";
  const toIso = (value) => value ? new Date(value).toISOString() : null;
  const activeDomain = () => domains.find((domain) => domain.id === state.domain) || domains[0];

  function renderDomainCards() {
    return '<div class="workspace-domain-grid">' + domains.map((domain) => {
      const active = domain.id === state.domain;
      return '<button type="button" class="workspace-domain-card ' + (active ? "active" : "") +
        '" data-domain="' + domain.id + '" aria-pressed="' + String(active) + '">' +
        '<span class="workspace-domain-mark" aria-hidden="true">' + (domainIcons[domain.id] || domainIcons.academic) + '</span>' +
        '<span><strong>' + escapeHtml(domain.label) + '</strong><small>' + escapeHtml(domain.hint) + '</small></span>' +
        '<span class="workspace-domain-arrow" aria-hidden="true">←</span></button>';
    }).join("") + "</div>";
  }

  function localizationFormMarkup(row) {
    const value = (key, fallback = "") => escapeHtml(row?.[key] ?? fallback);
    return '<form id="workspace-record-form" class="workspace-editor">' +
      '<div class="workspace-form-heading"><div><span class="eyebrow">BILINGUAL CONTENT</span><h3>' +
      (row ? "تعديل ترجمة" : "إضافة مفتاح ترجمة") +
      '</h3><p>أدرج النسختين العربية والإنجليزية لكل مفتاح، وحدد حالة المراجعة بدقة.</p></div></div>' +
      '<div class="form-grid">' +
      '<label class="field">المجموعة / Namespace<input name="namespace" required maxlength="80" pattern="[a-z0-9_.-]+" value="' + value("namespace") + '"></label>' +
      '<label class="field">مفتاح الترجمة<input name="entryKey" required maxlength="120" pattern="[a-z0-9_.-]+" value="' + value("entry_key") + '"></label>' +
      '<label class="field">اللغة<select name="locale" required><option value="ar" ' + (value("locale", "ar") === "ar" ? "selected" : "") + '>العربية</option><option value="en" ' + (value("locale") === "en" ? "selected" : "") + '>English</option></select></label>' +
      '<label class="field">حالة الترجمة<select name="status"><option value="needs_review" ' + (value("status", "needs_review") === "needs_review" ? "selected" : "") + '>تحتاج مراجعة</option><option value="complete" ' + (value("status") === "complete" ? "selected" : "") + '>مكتملة</option><option value="missing" ' + (value("status") === "missing" ? "selected" : "") + '>مفقودة</option></select></label>' +
      '<label class="field full">النص المترجم<textarea name="value" rows="4" maxlength="5000">' + value("value") + '</textarea></label>' +
      '<label class="field full">المصدر أو مرجع النص<input name="source" maxlength="1000" value="' + value("source") + '"></label>' +
      '</div><div class="editor-actions"><button type="button" class="btn btn-light" id="workspace-cancel" ' + (row ? "" : "hidden") + '>إلغاء التعديل</button><button type="submit" class="btn btn-primary" id="workspace-save">' + (row ? "حفظ الترجمة" : "إضافة الترجمة") + '</button></div><p class="message" id="workspace-form-message" role="status" aria-live="polite"></p></form>';
  }

  function formMarkup(row) {
    if (state.domain === "localization") return localizationFormMarkup(row);
    const value = (key, fallback = "") => escapeHtml(row?.[key] ?? fallback);
    const payload = row?.payload && typeof row.payload === "object" ? JSON.stringify(row.payload, null, 2) : "{}";
    return '<form id="workspace-record-form" class="workspace-editor">' +
      '<div class="workspace-form-heading"><div><span class="eyebrow">STRUCTURED CONTENT</span><h3>' +
      (row ? "تعديل سجل" : "إنشاء سجل جديد") + '</h3><p>تُحفظ السجلات المنشأة بواسطة المالك منشورة للعامة افتراضياً، ويمكن اختيار المسودة أو الخصوصية صراحةً.</p></div>' +
      '<span class="workspace-version">' + (row ? "الإصدار " + Number(row.version || 1) : "سجل جديد") + '</span></div>' +
      '<div class="form-grid">' +
      '<label class="field">نوع السجل<input name="recordType" required maxlength="60" pattern="[a-z][a-z0-9_]{0,59}" placeholder="' + escapeHtml(activeDomain().types.split(", ")[0]) + '" value="' + value("record_type") + '"><small>الأنواع المقترحة: ' + escapeHtml(activeDomain().types) + '</small></label>' +
      '<label class="field">الرابط المختصر (اختياري)<input name="slug" maxlength="120" pattern="[a-z0-9]+(-[a-z0-9]+)*" value="' + value("slug") + '" placeholder="stable-record-slug"></label>' +
      '<label class="field">العنوان بالعربية<input name="titleAr" required maxlength="200" value="' + value("title_ar") + '"></label>' +
      '<label class="field">Title in English<input name="titleEn" required maxlength="200" value="' + value("title_en") + '"></label>' +
      '<label class="field">ملخص عربي<textarea name="summaryAr" maxlength="1200" rows="2">' + value("summary_ar") + '</textarea></label>' +
      '<label class="field">English summary<textarea name="summaryEn" maxlength="1200" rows="2">' + value("summary_en") + '</textarea></label>' +
      '<label class="field full">المحتوى العربي<textarea name="bodyAr" maxlength="30000" rows="4">' + value("body_ar") + '</textarea></label>' +
      '<label class="field full">English content<textarea name="bodyEn" maxlength="30000" rows="4">' + value("body_en") + '</textarea></label>' +
      '<label class="field">حالة النشر<select name="status"><option value="published" ' + (value("status", "published") === "published" ? "selected" : "") + '>منشور</option><option value="draft" ' + (value("status") === "draft" ? "selected" : "") + '>مسودة</option><option value="scheduled" ' + (value("status") === "scheduled" ? "selected" : "") + '>مجدول</option></select></label>' +
      '<label class="field">نطاق الظهور<select name="visibility"><option value="public" ' + (value("visibility", "public") === "public" ? "selected" : "") + '>عام</option><option value="private" ' + (value("visibility") === "private" ? "selected" : "") + '>خاص</option><option value="unlisted" ' + (value("visibility") === "unlisted" ? "selected" : "") + '>غير مدرج</option></select></label>' +
      '<label class="field">موعد النشر<input name="scheduledAt" type="datetime-local" value="' + localDate(row?.scheduled_at) + '"></label>' +
      '<label class="field">بداية الفترة<input name="startsAt" type="datetime-local" value="' + localDate(row?.starts_at) + '"></label>' +
      '<label class="field">نهاية الفترة<input name="endsAt" type="datetime-local" value="' + localDate(row?.ends_at) + '"></label>' +
      '<label class="field">موعد الاستحقاق<input name="dueAt" type="datetime-local" value="' + localDate(row?.due_at) + '"></label>' +
      '<label class="field">ترتيب العرض<input name="sortOrder" type="number" min="0" max="100000" value="' + value("sort_order", "0") + '"></label>' +
      '<label class="field full">حقول إضافية منظمة (JSON)<textarea name="payload" rows="5" spellcheck="false">' + escapeHtml(payload) + '</textarea><small>أضف بيانات الوحدة مثل رمز المادة أو رابط المصدر أو حالة المهمة بصيغة JSON صحيحة.</small></label>' +
      '</div><div class="editor-actions"><button type="button" class="btn btn-light" id="workspace-cancel" ' + (row ? "" : "hidden") + '>إلغاء التعديل</button><button type="submit" class="btn btn-primary" id="workspace-save">' + (row ? "حفظ التعديل" : "إنشاء ونشر السجل") + '</button></div>' +
      '<p class="message" id="workspace-form-message" role="status" aria-live="polite"></p>' +
      (row ? '<input type="hidden" name="expectedVersion" value="' + Number(row.version || 1) + '">' : "") +
      '</form>';
  }

  function tableMarkup(rows) {
    if (!rows.length) return '<div class="empty">لا توجد سجلات في هذه المساحة بعد. ابدأ بإضافة أول سجل موثق.</div>';
    if (state.domain === "localization") {
      return '<div class="table-wrap"><table><thead><tr><th>المجموعة</th><th>المفتاح</th><th>اللغة</th><th>النص</th><th>الحالة</th><th>آخر تحديث</th><th>إجراءات</th></tr></thead><tbody>' +
        rows.map((row) => '<tr><td><code>' + escapeHtml(row.namespace) + '</code></td><td><code>' + escapeHtml(row.entry_key) + '</code></td><td>' + escapeHtml(row.locale) + '</td><td>' + escapeHtml(row.value || "—") + '</td><td><span class="badge">' + escapeHtml(row.status) + '</span></td><td>' + escapeHtml(prettyDate(row.updated_at)) + '</td><td><div class="row-actions"><button type="button" data-record-edit="' + escapeHtml(row.id) + '">تعديل</button><button type="button" data-localization-missing="' + escapeHtml(row.id) + '">تعليم كمفقود</button></div></td></tr>').join("") +
        '</tbody></table></div>';
    }
    return '<div class="table-wrap"><table><thead><tr><th>العنوان</th><th>النوع</th><th>النشر</th><th>الظهور</th><th>آخر تحديث</th><th>إجراءات</th></tr></thead><tbody>' +
      rows.map((row) => '<tr><td><strong>' + escapeHtml(row.title_ar) + '</strong><small class="table-subtitle">' + escapeHtml(row.title_en) + '</small></td>' +
        '<td><code>' + escapeHtml(row.record_type) + '</code></td>' +
        '<td><span class="badge ' + (row.status === "published" ? "ok" : "") + '">' + escapeHtml(row.status) + '</span></td>' +
        '<td>' + escapeHtml(row.visibility) + '</td><td>' + escapeHtml(prettyDate(row.updated_at)) + '</td><td><div class="row-actions">' +
        '<button type="button" data-record-edit="' + escapeHtml(row.id) + '">تعديل</button>' +
        (row.status === "archived" ? '<button type="button" data-record-restore="' + escapeHtml(row.id) + '">استعادة</button>' :
          '<button type="button" class="delete" data-record-archive="' + escapeHtml(row.id) + '">أرشفة</button>') +
        '<button type="button" data-record-history="' + escapeHtml(row.id) + '">السجل</button>' +
        (state.domain === "surveys" ? '<button type="button" data-survey-responses="' + escapeHtml(row.id) + '">الردود</button>' : "") +
        '</div></td></tr>').join("") + '</tbody></table></div>';
  }

  async function render({ api, view, panel, notice, download }) {
    const domain = activeDomain();
    view.innerHTML = panel("مساحات الإدارة المتخصصة",
      '<div class="workspace-intro"><div><span class="eyebrow">MGHAL · ADMIN WORKSPACES</span><h2>' + escapeHtml(domain.label) + '</h2><p>' + escapeHtml(domain.hint) + '</p></div><div class="workspace-stat"><strong id="workspace-total">—</strong><span>' + (state.domain === "localization" ? "اكتمال الترجمة" : "سجلات في المساحة") + '</span></div></div>' +
      renderDomainCards() +
      '<div class="toolbar workspace-filters"><label class="field">بحث في السجلات<input id="workspace-search" type="search" maxlength="120" value="' + escapeHtml(state.query) + '" placeholder="ابحث بالعربية أو الإنجليزية أو الرابط"></label>' +
      '<label class="field">حالة السجل<select id="workspace-status"><option value="all">كل الحالات</option>' + (state.domain === "localization" ? '<option value="complete">مكتملة</option><option value="needs_review">تحتاج مراجعة</option><option value="missing">مفقودة</option>' : '<option value="published">منشور</option><option value="draft">مسودة</option><option value="scheduled">مجدول</option><option value="archived">مؤرشف</option>') + '</select></label>' +
      '<button type="button" class="btn btn-light" id="workspace-refresh">تحديث</button><label class="field workspace-export-format">صيغة التصدير<select id="workspace-export-format"><option value="csv">CSV</option><option value="json">JSON</option></select></label><label class="check-field workspace-export-private"><input id="workspace-export-private" type="checkbox"> تضمين الخاص (يتطلب صلاحية)</label><button type="button" class="btn btn-primary" id="workspace-export">تصدير</button></div>' +
      '<div id="workspace-form-host">' + formMarkup(null) + '</div>' +
      '<div class="workspace-list-heading"><div><h3>' + (state.domain === "localization" ? "مفاتيح الترجمة" : "سجلات المساحة") + '</h3><p>العمليات محفوظة في قاعدة البيانات، وكل تعديل يحتفظ بإصدار سابق وسجل تدقيق.</p></div></div>' +
      '<div id="workspace-record-list"><div class="empty">جارٍ تحميل السجلات…</div></div>'
    );

    const formHost = view.querySelector("#workspace-form-host");
    const listHost = view.querySelector("#workspace-record-list");
    const total = view.querySelector("#workspace-total");
    const statusSelect = view.querySelector("#workspace-status");
    statusSelect.value = state.status;

    const refresh = async () => {
      const params = new URLSearchParams({ limit: state.domain === "localization" ? "500" : "200" });
      if (state.domain !== "localization") params.set("domain", state.domain);
      if (state.status !== "all") params.set("status", state.status);
      if (state.query) params.set("q", state.query);
      listHost.innerHTML = '<div class="empty">جارٍ تحميل السجلات…</div>';
      try {
        const endpoint = state.domain === "localization" ? "/api/admin/localizations?" : "/api/admin/records?";
        const response = await api(endpoint + params.toString());
        state.rows = response.data || [];
        if (state.domain === "localization") {
          const completeness = await api("/api/admin/localizations/completeness");
          total.textContent = Number(completeness.completionPercent || 0).toLocaleString("ar") + "%";
        } else total.textContent = Number(response.total ?? state.rows.length).toLocaleString("ar");
        listHost.innerHTML = tableMarkup(state.rows);
      } catch (error) {
        listHost.innerHTML = '<div class="notice" role="alert">' + escapeHtml(error.message) + '</div>';
      }
    };

    const clearForm = () => {
      state.editingId = null;
      formHost.innerHTML = formMarkup(null);
      bindForm();
    };

    const bindForm = () => {
      const form = formHost.querySelector("#workspace-record-form");
      if (!form) return;
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const button = form.querySelector("#workspace-save");
        const message = form.querySelector("#workspace-form-message");
        const data = Object.fromEntries(new FormData(form));
        let payload;
        try { payload = JSON.parse(String(data.payload || "{}")); }
        catch { message.textContent = "صيغة JSON غير صحيحة في الحقول الإضافية."; return; }
        if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
          message.textContent = "الحقول الإضافية يجب أن تكون كائناً بصيغة JSON.";
          return;
        }
        if (state.domain === "localization") {
          const localizationBody = {
            namespace: String(data.namespace || "").trim(),
            entryKey: String(data.entryKey || "").trim(),
            locale: String(data.locale || "ar"),
            value: String(data.value || ""),
            source: String(data.source || "").trim() || null,
            status: String(data.status || "needs_review"),
          };
          button.disabled = true;
          button.textContent = "جارٍ الحفظ…";
          try {
            await api("/api/admin/localizations" + (state.editingId ? "/" + encodeURIComponent(state.editingId) : ""), {
              method: state.editingId ? "PATCH" : "POST",
              body: JSON.stringify(state.editingId ? { value: localizationBody.value, source: localizationBody.source, status: localizationBody.status } : localizationBody),
            });
            notice("تم حفظ الترجمة وتحديث حالة اكتمال اللغة.");
            clearForm();
            await refresh();
          } catch (error) {
            message.textContent = error.message;
          } finally {
            button.disabled = false;
            button.textContent = state.editingId ? "حفظ الترجمة" : "إضافة الترجمة";
          }
          return;
        }
        const body = {
          domain: state.domain,
          recordType: String(data.recordType || "").trim(),
          slug: String(data.slug || "").trim() || null,
          titleAr: String(data.titleAr || "").trim(),
          titleEn: String(data.titleEn || "").trim(),
          summaryAr: String(data.summaryAr || "").trim() || null,
          summaryEn: String(data.summaryEn || "").trim() || null,
          bodyAr: String(data.bodyAr || "").trim() || null,
          bodyEn: String(data.bodyEn || "").trim() || null,
          status: String(data.status || "published"),
          visibility: String(data.visibility || "public"),
          scheduledAt: toIso(data.scheduledAt),
          startsAt: toIso(data.startsAt),
          endsAt: toIso(data.endsAt),
          dueAt: toIso(data.dueAt),
          sortOrder: Number(data.sortOrder || 0),
          payload,
        };
        if (state.editingId) body.expectedVersion = Number(data.expectedVersion || 1);
        button.disabled = true;
        button.textContent = "جارٍ الحفظ…";
        message.textContent = "";
        try {
          await api("/api/admin/records" + (state.editingId ? "/" + encodeURIComponent(state.editingId) : ""), {
            method: state.editingId ? "PATCH" : "POST",
            body: JSON.stringify(body),
          });
          notice(state.editingId ? "تم حفظ التعديل وإضافة نسخة للمراجعة." : "تم إنشاء السجل وحفظه.");
          clearForm();
          await refresh();
        } catch (error) {
          message.textContent = error.message;
        } finally {
          button.disabled = false;
          button.textContent = state.editingId ? "حفظ التعديل" : "إنشاء ونشر السجل";
        }
      });
      form.querySelector("#workspace-cancel")?.addEventListener("click", clearForm);
    };

    view.querySelectorAll("[data-domain]").forEach((button) => {
      button.addEventListener("click", () => {
        state.domain = button.dataset.domain;
        state.status = "all";
        state.query = "";
        render({ api, view, panel, notice });
      });
    });
    view.querySelector("#workspace-search").addEventListener("input", (event) => {
      state.query = event.target.value.trim();
      refresh();
    });
    statusSelect.addEventListener("change", () => { state.status = statusSelect.value; refresh(); });
    view.querySelector("#workspace-refresh").addEventListener("click", refresh);
    view.querySelector("#workspace-export").addEventListener("click", async () => {
      const format = view.querySelector("#workspace-export-format").value;
      const includePrivate = view.querySelector("#workspace-export-private").checked;
      const resource = state.domain === "localization" ? "admin_localization_entries" : "admin_records";
      const params = new URLSearchParams({ resource, format, limit: "1000" });
      if (state.domain !== "localization") params.set("domain", state.domain);
      if (includePrivate) params.set("includePrivate", "true");
      try {
        await download("/api/admin/reports/export?" + params.toString(), "mghal-" + state.domain + "." + format);
        notice("تم إنشاء ملف التصدير مع تسجيل العملية في سجل التدقيق.");
      } catch (error) {
        notice(error.message);
      }
    });

    view.onclick = async (event) => {
      const target = event.target.closest("[data-record-edit],[data-record-archive],[data-record-restore],[data-record-history],[data-survey-responses],[data-localization-missing]");
      if (!target) return;
      const row = state.rows.find((item) => item.id === (target.dataset.recordEdit || target.dataset.recordArchive ||
        target.dataset.recordRestore || target.dataset.recordHistory || target.dataset.surveyResponses || target.dataset.localizationMissing));
      try {
        if (target.dataset.recordEdit && row) {
          state.editingId = row.id;
          formHost.innerHTML = formMarkup(row);
          bindForm();
          formHost.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (target.dataset.recordArchive && row) {
          if (!window.confirm("سيتم نقل السجل إلى الأرشيف وجعله خاصاً دون حذف بياناته. هل تريد المتابعة؟")) return;
          await api("/api/admin/records/" + encodeURIComponent(row.id), { method: "DELETE" });
          notice("تمت أرشفة السجل مع الاحتفاظ بإصداراته.");
          await refresh();
        } else if (target.dataset.recordRestore && row) {
          await api("/api/admin/records/" + encodeURIComponent(row.id) + "/restore", { method: "POST" });
          notice("تمت الاستعادة كمسودة خاصة؛ راجعها قبل إعادة النشر.");
          await refresh();
        } else if (target.dataset.localizationMissing && row) {
          await api("/api/admin/localizations/" + encodeURIComponent(row.id), { method: "PATCH", body: JSON.stringify({ status: "missing" }) });
          notice("تم تعليم مفتاح الترجمة كمفقود.");
          await refresh();
        } else if (target.dataset.recordHistory && row) {
          const history = await api("/api/admin/records/" + encodeURIComponent(row.id) + "/revisions");
          const items = history.data || [];
          const details = items.map((item) => '<details><summary>الإصدار ' + Number(item.version) + ' · ' + escapeHtml(prettyDate(item.created_at)) + ' · ' + escapeHtml(item.reason || "تعديل") + '</summary><pre>' + escapeHtml(JSON.stringify(item.snapshot, null, 2)) + '</pre></details>').join("");
          listHost.insertAdjacentHTML("afterbegin", '<section class="panel workspace-history"><h3>سجل الإصدارات</h3>' + (details || '<p class="empty">لا توجد إصدارات محفوظة.</p>') + '</section>');
        } else if (target.dataset.surveyResponses && row) {
          const responses = await api("/api/admin/surveys/" + encodeURIComponent(row.id) + "/responses");
          const list = (responses.data || []).map((item) => '<details><summary>' + escapeHtml(prettyDate(item.created_at)) + ' · ' + escapeHtml(item.moderation_status) + '</summary><pre>' + escapeHtml(JSON.stringify(item.answers_json, null, 2)) + '</pre></details>').join("");
          listHost.insertAdjacentHTML("afterbegin", '<section class="panel workspace-history"><h3>الردود الخاصة</h3><p class="api-state">هذه البيانات خاصة ولا تظهر في الصفحات العامة.</p>' + (list || '<p class="empty">لا توجد ردود محفوظة.</p>') + '</section>');
        }
      } catch (error) {
        notice(error.message);
      }
    };

    bindForm();
    await refresh();
  }

  window.MGHALAdminWorkspace = { render };
})();
