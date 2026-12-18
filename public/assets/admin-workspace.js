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
        '<span class="workspace-domain-mark" aria-hidden="true">' + String(domains.indexOf(domain) + 1).padStart(2, "0") + '</span>' +
        '<span><strong>' + escapeHtml(domain.label) + '</strong><small>' + escapeHtml(domain.hint) + '</small></span>' +
        '<span class="workspace-domain-arrow" aria-hidden="true">←</span></button>';
    }).join("") + "</div>";
  }

  function formMarkup(row) {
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

  async function render({ api, view, panel, notice }) {
    const domain = activeDomain();
    view.innerHTML = panel("مساحات الإدارة المتخصصة",
      '<div class="workspace-intro"><div><span class="eyebrow">MGHAL · ADMIN WORKSPACES</span><h2>' + escapeHtml(domain.label) + '</h2><p>' + escapeHtml(domain.hint) + '</p></div><div class="workspace-stat"><strong id="workspace-total">—</strong><span>سجلات في المساحة</span></div></div>' +
      renderDomainCards() +
      '<div class="toolbar workspace-filters"><label class="field">بحث في السجلات<input id="workspace-search" type="search" maxlength="120" value="' + escapeHtml(state.query) + '" placeholder="ابحث بالعربية أو الإنجليزية أو الرابط"></label>' +
      '<label class="field">حالة السجل<select id="workspace-status"><option value="all">كل الحالات</option><option value="published">منشور</option><option value="draft">مسودة</option><option value="scheduled">مجدول</option><option value="archived">مؤرشف</option></select></label>' +
      '<button type="button" class="btn btn-light" id="workspace-refresh">تحديث</button></div>' +
      '<div id="workspace-form-host">' + formMarkup(null) + '</div>' +
      '<div class="workspace-list-heading"><div><h3>سجلات المساحة</h3><p>العمليات محفوظة في قاعدة البيانات، وكل تعديل يحتفظ بإصدار سابق وسجل تدقيق.</p></div></div>' +
      '<div id="workspace-record-list"><div class="empty">جارٍ تحميل السجلات…</div></div>'
    );

    const formHost = view.querySelector("#workspace-form-host");
    const listHost = view.querySelector("#workspace-record-list");
    const total = view.querySelector("#workspace-total");
    const statusSelect = view.querySelector("#workspace-status");
    statusSelect.value = state.status;

    const refresh = async () => {
      const params = new URLSearchParams({ domain: state.domain, limit: "200" });
      if (state.status !== "all") params.set("status", state.status);
      if (state.query) params.set("q", state.query);
      listHost.innerHTML = '<div class="empty">جارٍ تحميل السجلات…</div>';
      try {
        const response = await api("/api/admin/records?" + params.toString());
        state.rows = response.data || [];
        total.textContent = Number(response.total ?? state.rows.length).toLocaleString("ar");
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

    view.addEventListener("click", async (event) => {
      const target = event.target.closest("[data-record-edit],[data-record-archive],[data-record-restore],[data-record-history],[data-survey-responses]");
      if (!target) return;
      const row = state.rows.find((item) => item.id === (target.dataset.recordEdit || target.dataset.recordArchive ||
        target.dataset.recordRestore || target.dataset.recordHistory || target.dataset.surveyResponses));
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
    });

    bindForm();
    await refresh();
  }

  window.MGHALAdminWorkspace = { render };
})();
