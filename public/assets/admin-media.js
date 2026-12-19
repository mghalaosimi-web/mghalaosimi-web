(() => {
  "use strict";

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
  const bytesLabel = (value) => {
    const size = Number(value || 0);
    return size >= 1048576 ? (size / 1048576).toFixed(2) + " MiB" : (size / 1024).toFixed(1) + " KiB";
  };
  const dateLabel = (value) => value ? new Date(value).toLocaleString("ar") : "—";

  async function render({ api, view, panel, notice, download }) {
    let rows = [];
    let editingId = null;
    let objectUrl = null;
    view.innerHTML = panel("مكتبة الوسائط وإدارة الحقوق",
      '<div class="media-workspace-intro"><div><span class="eyebrow">MEDIA GOVERNANCE</span><h2>الملفات والأصول الرقمية</h2><p>رفع آمن، معاينة، أوصاف بديلة بالعربية والإنجليزية، حقوق الاستخدام، مستويات الظهور، الأرشفة وسجل الإصدارات.</p></div><div class="media-policy"><strong>1.5 MiB</strong><span>الحد الحالي للملف الواحد</span><small>JPEG · PNG · WebP · SVG آمن · PDF</small></div></div>' +
      '<div class="media-upload-card"><form id="media-upload-form" class="form-grid" enctype="multipart/form-data"><input type="hidden" name="asset_group_id" value="">' +
      '<div class="field full"><label for="media-file">الملف المطلوب رفعه</label><input id="media-file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml,application/pdf" required><small>يُفحص توقيع الملف الفعلي على الخادم؛ لا يكفي امتداد الملف أو نوع MIME الذي يرسله المتصفح.</small></div>' +
      '<div id="media-preview" class="media-preview full">ستظهر المعاينة بعد اختيار الملف.</div>' +
      '<label class="field">الوصف البديل بالعربية<input name="alt_ar" maxlength="250" placeholder="وصف دقيق لمحتوى الصورة"></label>' +
      '<label class="field">Alternative text (English)<input name="alt_en" maxlength="250" placeholder="Describe the image content"></label>' +
      '<label class="field">المصدر (رابط HTTP/S)<input name="source_url" type="url" maxlength="1000" placeholder="https://…"></label>' +
      '<label class="field">المنشئ أو المصور<input name="creator" maxlength="250"></label>' +
      '<label class="field">صاحب الحقوق<input name="rights_holder" maxlength="250"></label>' +
      '<label class="field">الترخيص<input name="license" maxlength="120" placeholder="owner-created / CC BY…"></label>' +
      '<label class="field">مرجع الإذن أو الموافقة<input name="permission_reference" maxlength="1000"></label>' +
      '<label class="field">مستوى الظهور<select name="visibility"><option value="private" selected>خاص — لا يُعرض للعامة</option><option value="public">عام — عند ربطه بمحتوى منشور</option><option value="unlisted">غير مدرج — لا يظهر في المكتبات العامة</option></select></label>' +
      '<div class="field full"><button class="btn btn-primary" id="media-upload" type="submit">رفع الملف وحفظ بيانات الحقوق</button><p class="message" id="media-upload-message" role="status" aria-live="polite"></p></div>' +
      '</form></div>' +
      '<div id="media-edit-host"></div>' +
      '<div class="media-list-heading"><div><h3>الأصول المخزنة</h3><p>الأرشفة لا تحذف الملف؛ لا يمكن أرشفة أصل ما زال مرتبطاً بمحتوى.</p></div><button type="button" class="btn btn-light" id="media-refresh">تحديث المكتبة</button></div>' +
      '<div id="media-list"><div class="empty">جارٍ تحميل الملفات…</div></div>'
    );

    const list = view.querySelector("#media-list");
    const editHost = view.querySelector("#media-edit-host");
    const uploadForm = view.querySelector("#media-upload-form");
    const uploadButton = view.querySelector("#media-upload");
    const uploadMessage = view.querySelector("#media-upload-message");
    const preview = view.querySelector("#media-preview");

    const renderRows = () => {
      if (!rows.length) {
        list.innerHTML = '<div class="empty">لا توجد ملفات محفوظة حالياً. ارفع أول صورة أو مستند لإضافته إلى المكتبة.</div>';
        return;
      }
      list.innerHTML = '<div class="table-wrap"><table><thead><tr><th>الملف</th><th>النوع والحجم</th><th>الحقوق</th><th>الظهور والحالة</th><th>الارتباطات</th><th>تاريخ الرفع</th><th>إجراءات</th></tr></thead><tbody>' +
        rows.map((row) => '<tr><td><strong>' + escapeHtml(row.original_name) + '</strong><small class="table-subtitle">' + escapeHtml(row.alt_ar || row.alt_en || "لا يوجد وصف بديل") + '</small></td>' +
          '<td><code>' + escapeHtml(row.mime_type) + '</code><small class="table-subtitle">' + bytesLabel(row.size_bytes) + '</small></td>' +
          '<td>' + escapeHtml(row.rights_holder || row.creator || "غير محدد") + '<small class="table-subtitle">' + escapeHtml(row.license || "لا يوجد ترخيص مسجل") + '</small></td>' +
          '<td><span class="badge ' + (row.lifecycle_state === "active" ? "ok" : "") + '">' + escapeHtml(row.lifecycle_state || "active") + '</span><small class="table-subtitle">' + escapeHtml(row.visibility || "private") + '</small></td>' +
          '<td>' + Number(row.reference_count || 0).toLocaleString("ar") + '</td><td>' + escapeHtml(dateLabel(row.created_at)) + '</td>' +
          '<td><div class="row-actions"><button type="button" data-media-edit="' + escapeHtml(row.id) + '">الحقوق والوصف</button><button type="button" data-media-new-version="' + escapeHtml(row.id) + '">رفع إصدار جديد</button><button type="button" data-media-revisions="' + escapeHtml(row.id) + '">الإصدارات</button><button type="button" data-media-download="' + escapeHtml(row.id) + '">تنزيل</button>' +
          (row.lifecycle_state === "archived" ? '<button type="button" data-media-restore="' + escapeHtml(row.id) + '">استعادة</button>' :
            '<button type="button" class="delete" data-media-archive="' + escapeHtml(row.id) + '">أرشفة</button>') +
          '</div></td></tr>').join("") + '</tbody></table></div>';
    };

    const refresh = async () => {
      list.innerHTML = '<div class="empty">جارٍ تحديث المكتبة…</div>';
      try {
        const response = await api("/api/admin/media");
        rows = response.data || [];
        renderRows();
      } catch (error) {
        list.innerHTML = '<div class="notice" role="alert">' + escapeHtml(error.message) + '</div>';
      }
    };

    uploadForm.querySelector("#media-file").addEventListener("change", (event) => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = null;
      const file = event.target.files?.[0];
      preview.replaceChildren();
      if (!file) { preview.textContent = "ستظهر المعاينة بعد اختيار الملف."; return; }
      const meta = document.createElement("p");
      meta.textContent = file.name + " · " + bytesLabel(file.size) + " · " + (file.type || "نوع غير معروف");
      preview.append(meta);
      if (file.type.startsWith("image/")) {
        objectUrl = URL.createObjectURL(file);
        const image = document.createElement("img");
        image.alt = "معاينة محلية للملف المختار";
        image.src = objectUrl;
        preview.append(image);
      } else if (file.type === "application/pdf") {
        preview.append(document.createTextNode("ملف PDF — سيُخزن خاصاً افتراضياً ما لم تختر مستوى ظهور آخر."));
        uploadForm.elements.visibility.value = "private";
      }
    });

    uploadForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const file = uploadForm.elements.file.files?.[0];
      if (!file) { uploadMessage.textContent = "اختر ملفاً أولاً."; return; }
      if (file.size < 1 || file.size > 1572864) { uploadMessage.textContent = "حجم الملف يجب ألا يتجاوز 1.5 MiB."; return; }
      if (file.type.startsWith("image/") && (!uploadForm.elements.alt_ar.value.trim() || !uploadForm.elements.alt_en.value.trim())) {
        uploadMessage.textContent = "أدخل وصفاً بديلاً للصورة بالعربية والإنجليزية قبل رفعها.";
        return;
      }
      uploadButton.disabled = true;
      uploadButton.textContent = "جارٍ فحص الملف ورفعه…";
      uploadMessage.textContent = "";
      try {
        await api("/api/admin/media", { method: "POST", body: new FormData(uploadForm) });
        notice(uploadForm.elements.asset_group_id.value ? "تم رفع إصدار جديد. لم يتم تحويل مراجع المحتوى تلقائياً؛ راجعها قبل استبدال الإصدار المستخدم." : "تم رفع الملف وحفظ بصمته وبيانات حقوقه وإصدار الملف الأول.");
        uploadForm.reset();
        uploadForm.elements.asset_group_id.value = "";
        preview.textContent = "ستظهر المعاينة بعد اختيار الملف.";
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = null;
        await refresh();
      } catch (error) {
        uploadMessage.textContent = error.message;
      } finally {
        uploadButton.disabled = false;
        uploadButton.textContent = "رفع الملف وحفظ بيانات الحقوق";
      }
    });

    view.querySelector("#media-refresh").addEventListener("click", refresh);

    const showEdit = (row) => {
      editingId = row.id;
      editHost.innerHTML = '<section class="panel media-edit-panel"><div class="panel-head"><h3>تعديل بيانات الأصل: ' + escapeHtml(row.original_name) + '</h3><button type="button" class="btn btn-light" id="media-edit-cancel">إغلاق</button></div>' +
        '<form id="media-edit-form" class="form-grid">' +
        '<label class="field">الوصف البديل بالعربية<input name="altAr" maxlength="250" value="' + escapeHtml(row.alt_ar || "") + '"></label>' +
        '<label class="field">Alternative text (English)<input name="altEn" maxlength="250" value="' + escapeHtml(row.alt_en || "") + '"></label>' +
        '<label class="field">المصدر<input name="sourceUrl" type="url" maxlength="1000" value="' + escapeHtml(row.source_url || "") + '"></label>' +
        '<label class="field">المنشئ<input name="creator" maxlength="250" value="' + escapeHtml(row.creator || "") + '"></label>' +
        '<label class="field">صاحب الحقوق<input name="rightsHolder" maxlength="250" value="' + escapeHtml(row.rights_holder || "") + '"></label>' +
        '<label class="field">الترخيص<input name="license" maxlength="120" value="' + escapeHtml(row.license || "") + '"></label>' +
        '<label class="field">مرجع الإذن<input name="permissionReference" maxlength="1000" value="' + escapeHtml(row.permission_reference || "") + '"></label>' +
        '<label class="field">الظهور<select name="visibility"><option value="private" ' + (row.visibility === "private" ? "selected" : "") + '>خاص</option><option value="public" ' + (row.visibility === "public" ? "selected" : "") + '>عام</option><option value="unlisted" ' + (row.visibility === "unlisted" ? "selected" : "") + '>غير مدرج</option></select></label>' +
        '<div class="field full"><button class="btn btn-primary" type="submit">حفظ بيانات الأصل</button><p class="message" id="media-edit-message" role="status"></p></div></form></section>';
      editHost.querySelector("#media-edit-cancel").addEventListener("click", () => { editingId = null; editHost.replaceChildren(); });
      editHost.querySelector("#media-edit-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const message = form.querySelector("#media-edit-message");
        const data = Object.fromEntries(new FormData(form));
        try {
          await api("/api/admin/media/" + encodeURIComponent(editingId), { method: "PATCH", body: JSON.stringify(data) });
          notice("تم تحديث بيانات الأصل وحقوق استخدامه.");
          editingId = null;
          editHost.replaceChildren();
          await refresh();
        } catch (error) {
          message.textContent = error.message;
        }
      });
    };

    view.onclick = async (event) => {
      const button = event.target.closest("[data-media-edit],[data-media-new-version],[data-media-revisions],[data-media-download],[data-media-archive],[data-media-restore]");
      if (!button) return;
      const id = button.dataset.mediaEdit || button.dataset.mediaNewVersion || button.dataset.mediaRevisions || button.dataset.mediaDownload || button.dataset.mediaArchive || button.dataset.mediaRestore;
      const row = rows.find((item) => item.id === id);
      try {
        if (button.dataset.mediaEdit && row) showEdit(row);
        else if (button.dataset.mediaNewVersion && row) {
          uploadForm.elements.asset_group_id.value = row.asset_group_id || row.id;
          for (const [field, key] of [["alt_ar", "alt_ar"], ["alt_en", "alt_en"], ["source_url", "source_url"], ["creator", "creator"], ["rights_holder", "rights_holder"], ["license", "license"], ["permission_reference", "permission_reference"], ["visibility", "visibility"]]) {
            uploadForm.elements[field].value = row[key] || (field === "visibility" ? "private" : "");
          }
          uploadForm.scrollIntoView({ behavior: "smooth", block: "start" });
          uploadMessage.textContent = "ترفع الآن إصداراً جديداً من " + row.original_name + ". لن تتغير روابط المحتوى حتى تراجعها.";
        }
        else if (button.dataset.mediaRevisions && row) {
          const response = await api("/api/admin/media/" + encodeURIComponent(id) + "/revisions");
          const items = response.data || [];
          const details = items.map((item) => '<details><summary>الإصدار ' + Number(item.revision_number) + ' · ' + escapeHtml(dateLabel(item.created_at)) + '</summary><pre>' + escapeHtml(JSON.stringify(item.metadata_snapshot, null, 2)) + '</pre></details>').join("");
          editHost.innerHTML = '<section class="panel media-edit-panel"><h3>سجل إصدارات الملف</h3>' + (details || '<p class="empty">لا توجد إصدارات مسجلة.</p>') + '</section>';
        } else if (button.dataset.mediaDownload && row) {
          await download("/api/admin/media/" + encodeURIComponent(id), row.original_name);
        } else if (button.dataset.mediaArchive && row) {
          if (!window.confirm("ستُحفظ النسخة الأصلية ولن تُحذف، لكن ستُجعل خاصة. هل تريد الأرشفة؟")) return;
          await api("/api/admin/media/" + encodeURIComponent(id), { method: "DELETE" });
          notice("تمت أرشفة الملف دون حذف بياناته.");
          await refresh();
        } else if (button.dataset.mediaRestore && row) {
          await api("/api/admin/media/" + encodeURIComponent(id) + "/restore", { method: "POST" });
          notice("تمت استعادة الملف كأصل خاص؛ غيّر مستوى الظهور عند الحاجة.");
          await refresh();
        }
      } catch (error) {
        notice(error.message);
      }
    };

    await refresh();
  }

  window.MGHALAdminMedia = { render };
})();
