"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Award, BadgeCheck, CalendarDays, ChevronLeft, ChevronRight, ExternalLink, FileText, Filter, Search, ShieldCheck, SlidersHorizontal, X, ZoomIn } from "lucide-react";
import { credentials, type Credential } from "../../lib/credentials-data";

type Props = { en: boolean };
type SortMode = "newest" | "oldest" | "name";
const featuredId = "jsnad-01";

function kindOf(item: Credential, en: boolean) {
  if (item.provider === "EMC") return en ? "Workshop" : "ورشة تدريبية";
  if (item.provider === "OpenJS") return en ? "Professional credential" : "اعتماد مهني";
  if (item.name.toLowerCase().includes("career path")) return en ? "Career path" : "مسار مهني";
  if (item.provider === "Edraak") return en ? "Learning certificate" : "شهادة تعليمية";
  return en ? "Course certificate" : "شهادة مقرر";
}
function assetUrl(value?: string) {
  if (!value) return null;
  return /^https?:\/\//i.test(value) ? value : "/assets/certificates/" + value.replace(/^\/+/, "");
}
function issuerName(provider: Credential["provider"]) {
  return provider === "Cisco" ? "Cisco Networking Academy" : provider === "Edraak" ? "Edraak" : provider === "OpenJS" ? "OpenJS Foundation · The Linux Foundation" : "Master EMC · Shiraa 2026";
}
function CredentialArtwork({ item, en, compact = false }: { item: Credential; en: boolean; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const src = assetUrl(item.preview || item.badgeImage);
  if (!src || failed) return <div className={"cc-art-fallback" + (compact ? " is-compact" : "")} aria-label={en ? "Credential image unavailable" : "صورة الاعتماد غير متاحة"}><Award size={compact ? 24 : 38}/><strong>{item.provider === "OpenJS" ? "JSNAD" : item.provider === "Cisco" ? "CISCO" : item.provider === "Edraak" ? "EDRAAK" : "EMC"}</strong><span>M.GH.AL CREDENTIAL</span></div>;
  return <div className={"cc-art-frame" + (compact ? " is-compact" : "")}><Image src={src} alt={(en ? "Credential image: " : "صورة الاعتماد: ") + (en ? item.nameEn : item.name)} fill sizes={compact ? "(max-width: 680px) 42vw, 180px" : "(max-width: 680px) 92vw, 560px"} unoptimized={src.startsWith("http")} loading="lazy" onError={() => setFailed(true)} className="cc-art-image"/></div>;
}
function IssuerMark({ provider }: { provider: Credential["provider"] }) {
  const mark = provider === "OpenJS" ? "JS" : provider === "Cisco" ? "C" : provider === "Edraak" ? "إ" : "EMC";
  return <span className={"cc-issuer-mark cc-issuer-" + provider.toLowerCase()} role="img" aria-label={provider === "Cisco" ? "Cisco Networking Academy" : provider === "OpenJS" ? "OpenJS Foundation" : provider === "Edraak" ? "Edraak" : "Master EMC"}>{mark}</span>;
}

export default function CredentialsCenter({ en }: Props) {
  const [query, setQuery] = useState("");
  const [issuer, setIssuer] = useState("all");
  const [domain, setDomain] = useState("all");
  const [kind, setKind] = useState("all");
  const [sort, setSort] = useState<SortMode>("newest");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const issuers = useMemo(() => {
    const map = new Map<string, number>();
    credentials.forEach((item) => map.set(item.provider, (map.get(item.provider) || 0) + 1));
    return [...map.entries()].map(([name, count]) => ({ name, count }));
  }, []);
  const domains = useMemo(() => {
    const map = new Map<string, number>();
    credentials.forEach((item) => item.tags.forEach((tag) => map.set(tag, (map.get(tag) || 0) + 1)));
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, []);
  const kinds = useMemo(() => {
    const map = new Map<string, number>();
    credentials.forEach((item) => { const label = kindOf(item, en); map.set(label, (map.get(label) || 0) + 1); });
    return [...map.entries()];
  }, [en]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    const result = credentials.filter((item) => {
      const haystack = [item.name, item.nameEn, item.provider, item.referenceId || "", item.description, item.descriptionEn, ...item.tags, ...item.tagsEn].join(" ").toLocaleLowerCase();
      return (!needle || haystack.includes(needle))
        && (issuer === "all" || item.provider === issuer)
        && (domain === "all" || item.tags.includes(domain) || item.tagsEn.includes(domain))
        && (kind === "all" || kindOf(item, en) === kind);
    });
    result.sort((a, b) => {
      if (sort === "name") return (en ? a.nameEn : a.name).localeCompare(en ? b.nameEn : b.name);
      const delta = Date.parse(a.dateEn) - Date.parse(b.dateEn);
      return sort === "newest" ? -delta : delta;
    });
    return result;
  }, [query, issuer, domain, kind, sort, en]);

  const featured = filtered.find((item) => item.id === featuredId) || null;
  const results = filtered.filter((item) => item.id !== featuredId);
  const active = activeId ? credentials.find((item) => item.id === activeId) || null : null;
  const activeIndex = active ? filtered.findIndex((item) => item.id === active.id) : -1;
  const verificationCount = credentials.filter((item) => Boolean(item.verification)).length;
  const issuerCount = new Set(credentials.map((item) => item.provider)).size;
  const domainCount = new Set(credentials.flatMap((item) => item.tags)).size;

  const copy = {
    title: en ? "Credentials & professional learning" : "مركز الشهادات والاعتمادات",
    intro: en ? "A structured record of professional credentials, learning certificates and technical achievements. Explore by issuer, skill domain or credential type." : "سجل مهني منظم للمؤهلات والشهادات التعليمية والإنجازات التقنية. تصفّح حسب الجهة المانحة أو المجال أو نوع الاعتماد.",
    stats: [en ? "Total records" : "إجمالي السجلات", en ? "Issuing organizations" : "الجهات المانحة", en ? "Skill domains" : "المجالات والمهارات", en ? "Individual verification links" : "روابط تحقق فردية"],
    featured: en ? "FEATURED PROFESSIONAL CREDENTIAL" : "اعتماد مهني بارز",
    featuredTitle: en ? "OpenJS Node.js Application Developer (JSNAD)" : "اعتماد مطوّر تطبيقات Node.js من OpenJS (JSNAD)",
    featuredCopy: en ? "A professional credential issued through the OpenJS Foundation and The Linux Foundation, highlighted as a core software-engineering achievement." : "اعتماد مهني صادر ضمن منظومة OpenJS Foundation وThe Linux Foundation، ويظهر في مقدمة المركز باعتباره إنجازًا مهنيًا محوريًا.",
    search: en ? "Search by credential, issuer, ID or skill…" : "ابحث باسم الشهادة أو الجهة أو المعرّف أو المهارة…",
    all: en ? "All" : "الكل", issuer: en ? "Issuing organization" : "الجهة المانحة", domain: en ? "Skill domain" : "المجال أو المهارة", kind: en ? "Credential type" : "نوع الشهادة", sort: en ? "Sort by" : "ترتيب النتائج",
    newest: en ? "Newest first" : "الأحدث أولًا", oldest: en ? "Oldest first" : "الأقدم أولًا", name: en ? "Name" : "الاسم",
    results: en ? "matching records" : "نتيجة مطابقة", details: en ? "View details" : "عرض التفاصيل", verify: en ? "Verify credential" : "التحقق من الشهادة",
    noVerify: en ? "No individual verification link is available for this record." : "لا يتوفر رابط تحقق فردي لهذا السجل.",
    file: en ? "Open original file" : "فتح ملف الشهادة الأصلي", id: en ? "Credential ID" : "رقم / معرّف الاعتماد", issued: en ? "Issue date" : "تاريخ الإصدار", issuerLabel: en ? "Issuer" : "الجهة المانحة",
    skills: en ? "Skills & domains" : "المهارات والمجالات", description: en ? "Description" : "الوصف", expiry: en ? "Expiry date" : "تاريخ الانتهاء",
    notProvided: en ? "Not provided in the current record" : "غير مسجل في البيانات الحالية", previous: en ? "Previous credential" : "الشهادة السابقة", next: en ? "Next credential" : "الشهادة التالية",
    close: en ? "Close details" : "إغلاق التفاصيل", zoom: en ? "Toggle image zoom" : "تكبير صورة الشهادة", noResults: en ? "No matching credentials" : "لا توجد شهادات مطابقة",
    noResultsCopy: en ? "Try changing the search or filters." : "جرّب تعديل عبارة البحث أو خيارات التصفية.",
  };

  function resetFilters() { setQuery(""); setIssuer("all"); setDomain("all"); setKind("all"); setSort("newest"); }
  function openDetails(item: Credential, trigger?: HTMLElement) {
    previousFocus.current = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setZoomed(false); setActiveId(item.id);
  }
  function closeDetails() {
    setActiveId(null); setZoomed(false);
    window.setTimeout(() => previousFocus.current?.focus(), 0);
  }
  function moveDetails(direction: number) {
    if (!active || filtered.length < 2) return;
    const next = (activeIndex + direction + filtered.length) % filtered.length;
    setActiveId(filtered[next].id); setZoomed(false);
  }
  useEffect(() => {
    if (!active) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDetails();
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
        if (focusable.length) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }
      if (event.key === "ArrowRight") moveDetails(document.documentElement.dir === "rtl" ? -1 : 1);
      if (event.key === "ArrowLeft") moveDetails(document.documentElement.dir === "rtl" ? 1 : -1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [activeId, filtered]);

  return <main className="credentials-center" id="main">
    <header className="cc-hero">
      <div className="cc-hero-copy"><span className="cc-kicker"><Award size={15}/> M.GH.AL / PROFESSIONAL CREDENTIALS</span><h1>{copy.title}</h1><p>{copy.intro}</p></div>
      <div className="cc-hero-mark" aria-hidden="true"><Award size={44}/><span>M.GH.AL</span></div>
    </header>

    <section className="cc-stats" aria-label={en ? "Credential statistics" : "إحصائيات الشهادات"}>
      {[credentials.length, issuerCount, domainCount, verificationCount].map((value, index) => <article key={index}><span>{copy.stats[index]}</span><strong>{value}</strong></article>)}
    </section>

    {featured && <section className="cc-featured" aria-labelledby="cc-featured-title">
      <div className="cc-featured-copy"><span className="cc-featured-label"><BadgeCheck size={15}/> {copy.featured}</span><h2 id="cc-featured-title">{copy.featuredTitle}</h2><p>{copy.featuredCopy}</p>
        <div className="cc-featured-meta"><span><CalendarDays size={14}/> {en ? featured.dateEn : featured.date}</span><span><ShieldCheck size={14}/> {en ? "Archive reference" : "مرجع الأرشيف"}: {featured.referenceId}</span></div>
        <button type="button" className="cc-primary-action" onClick={(event) => openDetails(featured, event.currentTarget)}>{copy.details} <ChevronRight size={16}/></button>
      </div>
      <div className="cc-featured-art"><CredentialArtwork item={featured} en={en}/></div><div className="cc-featured-watermark" aria-hidden="true">JSNAD</div>
    </section>}

    <section className="cc-issuer-section" aria-label={en ? "Browse by issuer" : "التصفح حسب الجهة المانحة"}>
      <div className="cc-section-heading"><div><span>01 / ISSUERS</span><h2>{en ? "Browse by issuing organization" : "تصفّح حسب الجهة المانحة"}</h2></div><span>{issuers.length} {en ? "organizations" : "جهات"}</span></div>
      <div className="cc-issuer-list">
        <button type="button" className={issuer === "all" ? "is-active" : ""} onClick={() => setIssuer("all")} aria-pressed={issuer === "all"}><span className="cc-issuer-mark cc-issuer-all"><Award size={18}/></span><b>{copy.all}</b><small>{credentials.length}</small></button>
        {issuers.map(({name,count}) => <button type="button" key={name} className={issuer === name ? "is-active" : ""} onClick={() => setIssuer(issuer === name ? "all" : name)} aria-pressed={issuer === name}><IssuerMark provider={name as Credential["provider"]}/><b>{name === "EMC" ? "EMC Shiraa" : name}</b><small>{count}</small></button>)}
      </div>
    </section>

    <section className="cc-browser" aria-label={en ? "Search and filter credentials" : "البحث والتصفية في الشهادات"}>
      <div className="cc-section-heading"><div><span>02 / DISCOVER</span><h2>{en ? "Explore the credential archive" : "استكشف أرشيف الشهادات"}</h2></div><span>{filtered.length} {copy.results}</span></div>
      <div className="cc-search-wrap"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} aria-label={copy.search}/>{query && <button type="button" onClick={() => setQuery("")} aria-label={en ? "Clear search" : "مسح البحث"}><X size={15}/></button>}</div>
      <div className="cc-filter-grid">
        <label><span><Filter size={14}/> {copy.domain}</span><select value={domain} onChange={(event) => setDomain(event.target.value)}><option value="all">{copy.all} ({domainCount})</option>{domains.map(([value,count]) => <option key={value} value={value}>{value} ({count})</option>)}</select></label>
        <label><span><FileText size={14}/> {copy.kind}</span><select value={kind} onChange={(event) => setKind(event.target.value)}><option value="all">{copy.all}</option>{kinds.map(([value,count]) => <option key={value} value={value}>{value} ({count})</option>)}</select></label>
        <label><span><SlidersHorizontal size={14}/> {copy.sort}</span><select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}><option value="newest">{copy.newest}</option><option value="oldest">{copy.oldest}</option><option value="name">{copy.name}</option></select></label>
        <button type="button" className="cc-reset" onClick={resetFilters}>{en ? "Reset filters" : "إعادة ضبط التصفية"}</button>
      </div>
    </section>

    <section className="cc-results" aria-live="polite">
      <div className="cc-results-heading"><h2>{en ? "Credentials" : "الشهادات والاعتمادات"}</h2><span>{filtered.length} / {credentials.length}</span></div>
      {featured && <div className="cc-featured-result-note"><BadgeCheck size={14}/> {en ? "The highlighted OpenJS credential is shown above." : "اعتماد OpenJS المميز ظاهر أعلاه ضمن نتائج البحث."}</div>}
      {results.length > 0 ? <div className="cc-grid">{results.map((item) => <article className="cc-card" key={item.id}>
        <button type="button" className="cc-card-open" onClick={(event) => openDetails(item, event.currentTarget)} aria-label={(en ? "View " : "عرض ") + (en ? item.nameEn : item.name)}>
          <div className="cc-card-art"><CredentialArtwork item={item} en={en} compact/></div>
          <div className="cc-card-copy"><span className="cc-card-provider"><IssuerMark provider={item.provider}/> {item.provider === "EMC" ? "EMC Shiraa" : item.provider}</span>
            <h3>{en ? item.nameEn : item.name}</h3><p>{kindOf(item,en)} · {en ? item.dateEn : item.date}</p>
            <div className="cc-card-tags">{(en ? item.tagsEn : item.tags).slice(0,3).map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <span className={"cc-verification-state" + (item.verification ? " has-link" : "")}>{item.verification ? <><ShieldCheck size={13}/> {en ? "Individual verify link" : "رابط تحقق مسجل"}</> : <>{en ? "No individual verification" : "لا يوجد تحقق فردي"}</>}</span>
        </button>
      </article>)}</div> : !featured ? <div className="cc-empty"><Search size={25}/><h3>{copy.noResults}</h3><p>{copy.noResultsCopy}</p><button type="button" onClick={resetFilters}>{en ? "Clear filters" : "مسح عوامل التصفية"}</button></div> : null}
    </section>

    {active && <div className="cc-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDetails(); }}>
      <div className="cc-modal" role="dialog" aria-modal="true" aria-labelledby="cc-dialog-title" tabIndex={-1} ref={dialogRef}>
        <div className="cc-modal-header"><div><span>{active.provider} / {kindOf(active,en)}</span><h2 id="cc-dialog-title">{en ? active.nameEn : active.name}</h2></div><button type="button" onClick={closeDetails} aria-label={copy.close}><X size={20}/></button></div>
        <div className={"cc-modal-body" + (zoomed ? " is-zoomed" : "")}>
          <div className="cc-modal-art-wrap"><button type="button" className="cc-zoom-toggle" onClick={() => setZoomed((value) => !value)} aria-label={copy.zoom}><ZoomIn size={17}/></button><div className="cc-modal-art" onClick={() => setZoomed((value) => !value)}><CredentialArtwork item={active} en={en}/></div></div>
          <div className="cc-modal-info">
            <div className="cc-fact"><span>{copy.issuerLabel}</span><strong>{issuerName(active.provider)}</strong></div>
            <div className="cc-fact"><span>{copy.issued}</span><strong>{en ? active.dateEn : active.date}</strong></div>
            <div className="cc-fact"><span>{active.provider === "OpenJS" ? (en ? "Archive reference" : "مرجع الأرشيف") : copy.id}</span><strong>{active.referenceId || copy.notProvided}</strong></div>
            <div className="cc-fact"><span>{copy.expiry}</span><strong>{copy.notProvided}</strong></div>
            <div className="cc-fact cc-description"><span>{copy.description}</span><p>{en ? active.descriptionEn : active.description}</p></div>
            <div className="cc-skill-block"><span>{copy.skills}</span><div>{(en ? active.tagsEn : active.tags).map((tag) => <b key={tag}>{tag}</b>)}</div></div>
            <div className="cc-modal-actions">{assetUrl(active.file) && <a href={assetUrl(active.file)!} target="_blank" rel="noopener noreferrer"><FileText size={15}/> {copy.file}</a>}
              {active.verification ? <a href={active.verification} target="_blank" rel="noopener noreferrer" className="is-verify"><ShieldCheck size={15}/> {copy.verify} <ExternalLink size={13}/></a> : <p className="cc-no-verification">{copy.noVerify}</p>}
            </div>
          </div>
        </div>
        <footer className="cc-modal-footer"><button type="button" onClick={() => moveDetails(-1)} disabled={filtered.length < 2}><ChevronLeft size={17}/> {copy.previous}</button><span>{activeIndex + 1} / {filtered.length}</span><button type="button" onClick={() => moveDetails(1)} disabled={filtered.length < 2}>{copy.next} <ChevronRight size={17}/></button></footer>
      </div>
    </div>}
  </main>;
}
