(() => {
  const locale = document.documentElement.lang === "en" ? "en" : "ar";
  const ar = locale === "ar";
  const api = async (name, query = "") => {
    try {
      const response = await fetch("/api/public/" + name + query, { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!response.ok) return [];
      const payload = await response.json();
      return Array.isArray(payload.data) ? payload.data : [];
    } catch { return []; }
  };
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined && text !== null) element.textContent = String(text);
    if (className) element.className = className;
    return element;
  };
  const section = (key) => document.querySelector('[data-cv-section="' + key + '"]');
  const reset = (element) => {
    const heading = element.querySelector("h2");
    element.replaceChildren();
    if (heading) element.append(heading);
    return element;
  };
  const item = (title, meta, description, stack) => {
    const card = node("div", undefined, "item");
    card.append(node("h3", title));
    if (meta) card.append(node("div", meta, "meta"));
    if (description) card.append(node("p", description));
    if (stack?.length) {
      const tags = node("div", undefined, "tags");
      stack.forEach((value) => tags.append(node("span", value, "tag")));
      card.append(tags);
    }
    return card;
  };
  async function sync() {
    const [identityRows, resumeRows, projects, certificates, skills, education, links] = await Promise.all([
      api("identity"), api("resume", "?locale=" + locale), api("projects", "?locale=" + locale),
      api("certificates"), api("skills"), api("education"), api("profile-links")
    ]);
    const profile = identityRows.find((row) => row.locale === locale);
    if (profile) {
      const h1 = document.querySelector(".hero h1");
      const role = document.querySelector(".hero .role");
      const summary = document.querySelector(".hero .summary");
      const portrait = document.querySelector(".hero .portrait");
      if (h1) h1.textContent = profile.full_name;
      if (role) role.textContent = profile.professional_title;
      if (summary) summary.textContent = profile.biography;
      if (portrait && profile.avatar_url) portrait.src = profile.avatar_url;
      document.title = ar ? "السيرة الذاتية | " + profile.full_name + " — M.GH.AL" : "Resume | " + profile.full_name + " — M.GH.AL";
    }
    const highlights = document.querySelector(".cv-highlights");
    if (highlights) {
      const level = ar ? "تقنية المعلومات · المستوى الثالث" : "Information Technology · Level 3";
      highlights.replaceChildren(
        node("span", certificates.length + (ar ? " شهادة واعتماداً" : " credentials")),
        node("span", projects.length + (ar ? " مشروعاً" : " projects")),
        node("span", level)
      );
    }
    const skillsSection = section("skills");
    if (skillsSection && skills.length) {
      reset(skillsSection);
      const groups = new Map();
      skills.filter((row) => row.locale === "en").forEach((row) => {
        const key = ar ? (row.display_group_ar || row.category || "مهارات تقنية") : (row.display_group_en || row.category || "Technical Skills");
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(ar ? (row.name_ar || row.name) : row.name);
      });
      groups.forEach((names, title) => {
        const card = node("div", undefined, "item");
        card.append(node("h3", title));
        const tags = node("div", undefined, "tags");
        names.forEach((name) => tags.append(node("span", name, "tag")));
        card.append(tags);
        skillsSection.append(card);
      });
    }
    const educationSection = section("education");
    if (educationSection && education.length) {
      reset(educationSection);
      education.forEach((row) => {
        educationSection.append(item(
          (ar ? row.degree_ar : row.degree) + " — " + (ar ? row.field_of_study_ar : row.field_of_study) + (ar ? " · قيد الدراسة" : " · In progress"),
          ar ? row.institution_ar : row.institution,
          ar ? (row.description_ar || row.description) : row.description,
          []
        ));
      });
    }
    const credentialsSection = section("credentials");
    if (credentialsSection && certificates.length) {
      reset(credentialsSection);
      const verified = certificates.filter((row) => Boolean(row.verification_url)).length;
      credentialsSection.append(item(
        certificates.length + (ar ? " شهادة واعتماداً مسجلاً" : " recorded credentials"),
        verified + (ar ? " رابط تحقق فردياً" : " individual verification links"),
        ar ? "تُعرض السجلات الفردية وروابط التحقق المتاحة في مركز الشهادات." : "Individual records and available verification links are listed in the credentials center."
      ));
      const link = node("a", ar ? "فتح مركز الشهادات" : "Open credentials center");
      link.href = ar ? "/credentials" : "/en/credentials";
      credentialsSection.append(link);
    }
    const projectsSection = section("projects");
    if (projectsSection && projects.length) {
      reset(projectsSection);
      const preferred = ["waynah", "debwan-live", "yemen-ai", "mghal-content-os", "humanity-system"];
      const ordered = [...projects].sort((a, b) => {
        const ai = preferred.indexOf(a.slug), bi = preferred.indexOf(b.slug);
        return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
      }).slice(0, 5);
      ordered.forEach((project) => {
        const card = item(project.name, project.status_label_ar && ar ? project.status_label_ar : (project.status_label_en || project.status),
          ar ? (project.short_description_ar || project.short_description) : project.short_description,
          Array.isArray(project.stack_json) ? project.stack_json : []);
        if (project.repository_url) {
          const link = node("a", "GitHub ↗");
          link.href = project.repository_url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          card.append(link);
        }
        projectsSection.append(card);
      });
    }
    const interestsSection = section("interests");
    const interests = resumeRows.find((row) => row.section_key === "interests");
    if (interestsSection && interests?.content_json?.items) {
      reset(interestsSection);
      const list = node("ul", undefined, "list");
      interests.content_json.items.forEach((value) => list.append(node("li", value)));
      interestsSection.append(list);
    }
    const linksSection = section("links");
    if (linksSection && links.length) {
      reset(linksSection);
      const list = node("div", undefined, "contact");
      links.forEach((link) => {
        const anchor = node("a", ar ? link.label_ar : link.label_en);
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        list.append(anchor);
      });
      linksSection.append(list);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync, { once: true });
  else sync();
})();