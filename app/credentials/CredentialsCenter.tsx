"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Award, BadgeCheck, CalendarDays, Check, ChevronRight, Copy, ExternalLink, FileDown, FileText, Filter, QrCode, Search, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { credentials, edraakInProgressCourses, type Credential } from "../../lib/credentials-data";
import { credlySkillsWallet, credlySkillsWalletSource } from "../../lib/credly-skills-wallet";

type Props = { en: boolean; children?: import('react').ReactNode };
type SortMode = "newest" | "oldest" | "name";
const featuredId = "jsnad-01";

function skillsOf(item: Credential, en: boolean) {
  const primary = en ? (item.badgeSkills ?? item.tagsEn) : (item.badgeSkillsAr ?? item.badgeSkills ?? item.tags);
  const secondary = en ? item.tagsEn : item.tags;
  const merged: string[] = [];
  for (const s of [...primary, ...secondary]) {
    if (s && !merged.includes(s)) merged.push(s);
  }
  return merged;
}

function kindOf(item: Credential, en: boolean) {
  if (item.provider === "EMC") return en ? "Workshop" : "ورشة تدريبية";
  if (item.provider === "OpenJS") return en ? "Professional credential" : "اعتماد مهني";
  if (item.name.toLowerCase().includes("career path")) return en ? "Career path" : "مسار مهني";
  if (item.provider === "Edraak") return en ? "Learning certificate" : "شهادة تعليمية";
  return en ? "Course certificate" : "شهادة مقرر";
}
function assetUrl(value?: string) {
  if (!value) return null;
  if (/^https?:\/\//i.test(value) || value.startsWith("/")) return value;
  return "/assets/certificates/" + value.replace(/^\/+/, "");
}
function CredentialArtwork({ item, en, compact = false }: { item: Credential; en: boolean; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const src = assetUrl(item.preview || item.badgeImage);
  const badgeSrc = item.preview && item.badgeImage ? assetUrl(item.badgeImage) : null;
  if (!src || failed) return <div className={"cc-art-fallback" + (compact ? " is-compact" : "")} aria-label={en ? "Credential image unavailable" : "صورة الاعتماد غير متاحة"}><Award size={compact ? 24 : 38}/><strong>{item.provider === "OpenJS" ? "JSNAD" : item.provider === "Cisco" ? "CISCO" : item.provider === "Edraak" ? "EDRAAK" : "EMC"}</strong><span>M.GH.AL CREDENTIAL</span></div>;
  return <div className={"cc-art-frame" + (compact ? " is-compact" : "")}><Image src={src} alt={(en ? "Credential image: " : "صورة الاعتماد: ") + (en ? item.nameEn : item.name)} fill sizes={compact ? "(max-width: 680px) 42vw, 180px" : "(max-width: 680px) 92vw, 560px"} unoptimized={src.startsWith("http")} loading="lazy" onError={() => setFailed(true)} className="cc-art-image"/>{badgeSrc && <Image src={badgeSrc} alt={en ? "Digital badge" : "الشارة الرقمية"} width={compact ? 34 : 48} height={compact ? 34 : 48} unoptimized className="cc-art-badge"/>}</div>;
}
function IssuerMark({ provider }: { provider: Credential["provider"] }) {
  const mark = provider === "OpenJS" ? "JS" : provider === "Cisco" ? "C" : provider === "Edraak" ? "إ" : "EMC";
  return <span className={"cc-issuer-mark cc-issuer-" + provider.toLowerCase()} role="img" aria-label={provider === "Cisco" ? "Cisco Networking Academy" : provider === "OpenJS" ? "OpenJS Foundation" : provider === "Edraak" ? "Edraak" : "Master EMC"}>{mark}</span>;
}

export default function CredentialsCenter({ en, children }: Props) {
  const [query, setQuery] = useState("");
  const [issuer, setIssuer] = useState("all");
  const [domain, setDomain] = useState("all");
  const [kind, setKind] = useState("all");
  const [sort, setSort] = useState<SortMode>("newest");
  const [qrItem, setQrItem] = useState<Credential | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (!qrItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQrItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [qrItem]);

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
      const haystack = [item.name, item.nameEn, item.provider, item.referenceId || "", item.description, item.descriptionEn, ...item.tags, ...item.tagsEn, ...(item.badgeSkills ?? []), ...(item.badgeSkillsAr ?? [])].join(" ").toLocaleLowerCase();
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
        <div className="cc-featured-actions">
          <Link className="cc-primary-action" href={`${en ? "/en" : ""}/credentials/${featured.id}`}>{copy.details} <ChevronRight size={16}/></Link>
          {featured.verification && <button type="button" className="cc-qr-trigger" onClick={() => { setCopiedUrl(false); setQrItem(featured); }}><QrCode size={15}/> {en ? "QR & Verify" : "الباركود والتحقق"}</button>}
        </div>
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
      {results.length > 0 ? <div className="cc-grid">{results.map((item) => {
        const cardSkills = skillsOf(item, en);
        const visibleSkills = cardSkills.slice(0, 4);
        const extraSkills = cardSkills.length - visibleSkills.length;
        const pdfHref = assetUrl(item.file);
        return <article className="cc-card" key={item.id}>
        <Link href={`${en ? "/en" : ""}/credentials/${item.id}`} className="cc-card-open" aria-label={(en ? "View " : "عرض ") + (en ? item.nameEn : item.name)}>
          <div className="cc-card-art"><CredentialArtwork item={item} en={en} compact/></div>
          <div className="cc-card-copy"><span className="cc-card-provider"><IssuerMark provider={item.provider}/> {item.provider === "EMC" ? "EMC Shiraa" : item.provider}</span>
            <h3>{en ? item.nameEn : item.name}</h3><p>{kindOf(item,en)} · {en ? item.dateEn : item.date}</p>
            <div className="cc-card-tags" aria-label={en ? "Skills" : "المهارات"}>{visibleSkills.map((skill) => <span key={skill}>{skill}</span>)}{extraSkills > 0 && <span className="cc-card-more-skills">+{extraSkills}</span>}</div>
          </div>
          <span className={"cc-verification-state" + (item.verification ? " has-link" : "")}>{item.verification ? <><ShieldCheck size={13}/> {en ? "Individual verify link" : "رابط تحقق مسجل"}</> : <>{en ? "No individual verification" : "لا يوجد تحقق فردي"}</>}</span>
        </Link>
        {(item.verification || pdfHref) && <div className="cc-card-actions">
          {item.verification && <button type="button" className="cc-card-qr-btn" onClick={() => { setCopiedUrl(false); setQrItem(item); }} aria-label={(en ? "Show QR code for " : "عرض الباركود لشهادة ") + (en ? item.nameEn : item.name)}><QrCode size={14}/> <span>{en ? "QR Code" : "الباركود"}</span></button>}
          {pdfHref && <a className="cc-card-pdf-btn" href={pdfHref} target="_blank" rel="noopener noreferrer" aria-label={(en ? "Open original certificate for " : "فتح الشهادة الأصلية لـ ") + (en ? item.nameEn : item.name)}><FileDown size={14}/> <span>{en ? "Original" : "الأصل"}</span></a>}
        </div>}
      </article>;
      })}</div> : !featured ? <div className="cc-empty"><Search size={25}/><h3>{copy.noResults}</h3><p>{copy.noResultsCopy}</p><button type="button" onClick={resetFilters}>{en ? "Clear filters" : "مسح عوامل التصفية"}</button></div> : null}
    </section>
<section className="cc-progress" aria-labelledby="cc-progress-title">
      <div className="cc-progress-heading"><div><span>{en ? "LEARNING IN PROGRESS" : "التعلّم الجاري"}</span><h2 id="cc-progress-title">{en ? "Edraak courses in progress" : "دورات إدراك قيد التقدم"}</h2></div><small>{en ? "Not counted as completed certificates" : "لا تُحتسب ضمن الشهادات المكتملة"}</small></div>
      <div className="cc-progress-grid">{edraakInProgressCourses.map((course) => <article className="cc-progress-card" key={course.url}><div className="cc-progress-top"><strong>{en ? course.nameEn : course.name}</strong><b>{course.percent}%</b></div><div className="cc-progress-track"><span style={{width: course.percent + "%"}}/></div><p>{en ? course.duration + " · " + course.difficulty : (course.duration === "4 weeks" ? "4 أسابيع" : "3 أسابيع") + " · سهل"}</p><a href={course.url} target="_blank" rel="noreferrer">{en ? "Open course" : "فتح الدورة"}</a></article>)}</div>
    </section>
    <section id="credly-skills-wallet" className="cc-skills-wallet" aria-labelledby="cc-skills-wallet-title">
      <details open>
        <summary><span><strong id="cc-skills-wallet-title">{en ? "Cisco Credly Skills Wallet" : "محفظة مهارات Cisco على Credly"}</strong><small>{en ? "84 skills · source-preserved order" : "84 مهارة · بالترتيب الأصلي للمصدر"}</small></span><BadgeCheck size={18}/></summary>
        <p>{en ? "The 84 skills below were captured from the public Credly Skills Wallet. English labels preserve the issuer platform's spelling and order; Arabic labels are display translations." : "المهارات الـ84 أدناه مستخرجة من محفظة Credly العامة. حُفظت الأسماء الإنجليزية كما ظهرت وبالترتيب الأصلي، والترجمة العربية مخصصة للعرض."}</p>
        <div className="cc-skills-grid">{credlySkillsWallet.map((skill,index) => <div className="cc-skill-item" key={skill.nameEn}><span>{index+1}</span><div><strong>{en ? skill.nameEn : skill.nameAr}</strong><small>{en ? skill.nameAr : skill.nameEn}</small></div></div>)}</div>
        <a href={credlySkillsWalletSource} target="_blank" rel="noreferrer">{en ? "Open the original Credly Skills Wallet" : "فتح محفظة المهارات الأصلية على Credly"}</a>
      </details>
    </section>
    {qrItem && qrItem.verification && <div className="cc-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cc-qr-modal-title" onClick={(e) => { if (e.target === e.currentTarget) setQrItem(null); }}>
      <div className="cc-modal cc-qr-modal">
        <div className="cc-modal-header">
          <div><small>{qrItem.provider === "EMC" ? "EMC Shiraa" : qrItem.provider}</small><h2 id="cc-qr-modal-title">{en ? qrItem.nameEn : qrItem.name}</h2></div>
          <button type="button" className="cc-qr-close" onClick={() => setQrItem(null)} aria-label={en ? "Close QR modal" : "إغلاق نافذة الباركود"}><X size={18}/></button>
        </div>
        <div className="cc-qr-modal-body">
          <div className="cc-qr-box">
            <img src={"https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=" + encodeURIComponent(qrItem.verification)} alt={(en ? "QR verification code for " : "رمز التحقق QR لشهادة ") + (en ? qrItem.nameEn : qrItem.name)} width={220} height={220}/>
          </div>
          <div className="cc-qr-meta">
            {qrItem.referenceId && <p><strong>{en ? "Credential ID:" : "معرّف الشهادة:"}</strong> <code dir="ltr">{qrItem.referenceId}</code></p>}
            <p className="cc-qr-url" dir="ltr">{qrItem.verification}</p>
            <div className="cc-qr-modal-actions">
              <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(qrItem.verification || ""); setCopiedUrl(true); window.setTimeout(() => setCopiedUrl(false), 1800); } catch {} }}>{copiedUrl ? <><Check size={14}/> {en ? "Copied" : "تم النسخ"}</> : <><Copy size={14}/> {en ? "Copy verify URL" : "نسخ رابط التحقق"}</>}</button>
              <a href={qrItem.verification} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> {en ? "Verify at issuer" : "التحقق لدى الجهة المانحة"}</a>
            </div>
          </div>
        </div>
      </div>
    </div>}
{children}
</main>;
}
