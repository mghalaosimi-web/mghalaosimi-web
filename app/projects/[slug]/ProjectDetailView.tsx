import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '../../mghal-portfolio.css';
import '../projects-v2.css';
import { localizedAlternates, localizedSocialMetadata } from '../../../lib/seo';
import { projects as projectRegistry } from '../../../data/projects';
import { projectResearchBySlug } from '../../../data/project-research';
import { projectReadmesBySlug } from '../../../data/project-readmes';

const contributionEnBySlug: Record<string, string> = {
  waynah: 'I develop WAYNAH within the M.GH.AL ecosystem, documenting its geographic data model, architecture, and information-verification approach.',
  'debwan-live': 'I develop and operate DEBWAN LIVE within M.GH.AL; operational status is based on my confirmation and user feedback.',
  'yemen-ai': 'I develop Yemen AI within M.GH.AL and document implementation boundaries, testing, and delivery planning in its repository.',
  'mghal-content-os': 'I design and develop M.GH.AL Content Studio within the M.GH.AL technology ecosystem.',
  'humanity-system': 'I develop Humanity System while protecting institutional privacy and internal operational records.',
  'mghal-digital-os': 'I build M.GH.AL Digital OS as a digital operations workspace and evolve its modules incrementally.',
  'nasr-market-pro': 'I actively develop NASR MARKET PRO while preserving data and migration history during the supermarket ERP conversion.',
  focusflow: 'I have scheduled September 13, 2027 as the planned implementation start; this entry describes the future scope, not implemented functionality.',
  'mghal-digital-automation': 'I plan the M.GH.AL restructuring and customization of the Postiz open-source foundation, preserving upstream notices and AGPL-3.0 obligations.',
  fixtrack: 'I develop FixTrack within M.GH.AL Business Systems.',
  'abdulmalik-store-pro': 'I develop ABDULMALIK ERP within M.GH.AL Business Systems and document release boundaries in its README.',
  'abdulmalik-store-management': 'I develop the initial software foundation within M.GH.AL Business Systems and keep its experimental status explicit.',
  'alnasr-supermarket-erp': 'I develop AL-NASR within M.GH.AL Business Systems, separating product work from the underlying platform components.',
  'procurax-enterprise': 'I develop Procurax Enterprise within M.GH.AL Business Systems and document its OpenS2P technical foundation and Apache 2.0 notices.',
  'almanar-college-portal': 'I develop Al-Manar College Portal within M.GH.AL Education & Technology as an independent software project for the academic environment.',
  'yemen-universities-student-system': 'I develop Yemen Universities Student System within M.GH.AL Education & Technology, separating current implementation from future expansion.',
  campusos: 'I develop CampusOS as a shared project with Arafat Al-Kamali; it is not presented as individual-only work.',
  ciphersphere: 'I develop CipherSphere as an applied educational tool within M.GH.AL Education & Technology.',
  academicos: 'I maintain AcademicOS as a separate project identity from CampusOS within M.GH.AL Education & Technology.',
};

const items = projectRegistry.map((project) => ({
  slug: project.slug,
  name: project.name,
  status: project.statusEn,
  statusAr: project.status,
  summary: project.summaryEn,
  summaryAr: project.summary,
  stack: project.stack,
  url: project.repository,
  readme: project.readme,
  liveUrl: project.liveUrl,
  contribution: project.contribution,
  contributionEn: contributionEnBySlug[project.slug],
  division: project.division,
}));

const galleryBySlug: Record<string, { src: string; alt: string; caption: string }[]> = {
  waynah: [
    { src: 'https://raw.githubusercontent.com/mghalaosimi-web/waynah/main/docs/images/web_app.png', alt: 'واجهة تطبيق WAYNAH من توثيق المستودع', caption: 'واجهة التطبيق — مصدرها docs/images في المستودع العام' },
    { src: 'https://raw.githubusercontent.com/mghalaosimi-web/waynah/main/docs/images/admin_dashboard.png', alt: 'لوحة إدارة WAYNAH', caption: 'لوحة الإدارة — صورة توثيقية' },
    { src: 'https://raw.githubusercontent.com/mghalaosimi-web/waynah/main/docs/images/geographic_hierarchy.png', alt: 'مخطط التسلسل الجغرافي في WAYNAH', caption: 'التسلسل الجغرافي — مخطط توثيقي' },
  ],
  'almanar-college-portal': [
    { src: 'https://raw.githubusercontent.com/Alosimi-Education-Technology/almanar-college-portal/main/docs/images/schedule_dashboard.png', alt: 'واجهة البوابة الأكاديمية في Manar Schedule System', caption: 'واجهة البوابة الأكاديمية — من المستودع العام' },
    { src: 'https://raw.githubusercontent.com/Alosimi-Education-Technology/almanar-college-portal/main/docs/images/portal_overview.png', alt: 'واجهة خدمات البوابة الأكاديمية', caption: 'خدمات البوابة — من المستودع العام' },
  ],
};

export function getProjectStaticParams() {
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateProjectMetadata(
  { params }: { params: Promise<{ slug: string }> },
  locale: 'ar' | 'en' = 'ar',
): Promise<Metadata> {
  const { slug } = await params;
  const p = items.find((x) => x.slug === slug);
  if (!p) return { title: 'Project not found', robots: { index: false, follow: false } };
  const en = locale === 'en';
  const description = en ? p.summary : p.summaryAr;
  return {
    title: p.name,
    description,
    alternates: localizedAlternates(`/projects/${slug}`, locale),
    ...localizedSocialMetadata(`/projects/${slug}`, locale, p.name, description),
  };
}

const chapterLabels = {
  ar: ['نظرة عامة', 'السياق والمشكلة', 'النطاق والقدرات', 'التصميم والبنية', 'التقنيات المستخدمة', 'حالة التنفيذ', 'الأدلة والمصادر', 'الحدود والخطوات التالية'],
  en: ['Overview', 'Context & problem', 'Scope & capabilities', 'Design & architecture', 'Technology stack', 'Implementation status', 'Evidence & sources', 'Limitations & next validation'],
};

function ProjectChapters({ en }: { en: boolean }) {
  const labels = en ? chapterLabels.en : chapterLabels.ar;
  return (
    <nav className="p2-chapter-nav" aria-label={en ? 'Jump to chapter' : 'الانتقال إلى فصل'}>
      {labels.map((label, i) => (
        <a key={label} href={'#project-chapter-' + (i + 1)}>
          {String(i + 1).padStart(2, '0')}
        </a>
      ))}
    </nav>
  );
}

export default async function ProjectDetailView({
  params,
  locale = 'ar',
}: {
  params: Promise<{ slug: string }>;
  locale?: 'ar' | 'en';
}) {
  const { slug } = await params;
  const p = items.find((x) => x.slug === slug);
  if (!p) notFound();
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const coverSrc = `/assets/projects/unified/${p.slug}.svg`;
  const research = projectResearchBySlug[slug];
  const gallery = [
    {
      src: coverSrc,
      alt: en ? `${p.name} unified project cover` : `غلاف مشروع ${p.name}`,
      caption: en ? `${p.name} — Unified M.GH.AL architectural cover` : `${p.name} — الغلاف الموحد للمشروع`,
    },
    ...(galleryBySlug[slug] ?? []),
  ];
  const siblingItems = items.filter((item) => item.division === p.division);
  const currentIndex = siblingItems.findIndex((x) => x.slug === slug);
  const previous = siblingItems[currentIndex - 1];
  const next = siblingItems[currentIndex + 1];
  const labels = en ? chapterLabels.en : chapterLabels.ar;
  const description = en ? (research?.overviewEn || p.summary) : (research?.overviewAr || p.summaryAr);
  const capabilities = en ? (research?.capabilitiesEn ?? []) : (research?.capabilitiesAr ?? []);
  const chapterBody = en
    ? [
        research?.overviewEn || p.summary,
        research?.problemEn || 'This section summarizes the purpose stated in the available project description.',
        'Key documented capabilities and modules from the repository README:',
        research?.architectureEn || 'Only documented technology choices and module boundaries are shown.',
        p.stack.length ? p.stack.join(' · ') : 'No technology stack has been independently documented for this entry.',
        research?.statusDetailEn || p.status,
        p.readme ? 'The repository README is the primary project document and provides the full scope, setup, technology notes and implementation boundaries.' : 'No README link is currently available for this entry.',
        research?.limitationsEn || 'Production readiness, operational availability and security posture require independent verification where not explicitly evidenced.',
      ]
    : [
        research?.overviewAr || p.summaryAr,
        research?.problemAr || 'يعرض هذا الفصل الغرض والسياق كما وردا في توثيق المستودع المتاح.',
        'أبرز القدرات والوحدات الموثقة في ملف README للمستودع:',
        research?.architectureAr || 'تُعرض التقنيات وبنية النظام الموثقة فقط دون افتراضات غير مثبتة.',
        p.stack.length ? p.stack.join(' · ') : 'لم يتم توثيق مجموعة تقنيات عامة لهذا السجل حتى الآن.',
        research?.statusDetailAr || p.statusAr,
        p.readme ? 'يمثل ملف README في المستودع الوثيقة الأساسية للمشروع، ويعرض نطاقه الكامل وتقنياته وحدود التنفيذ.' : 'لا يتوفر رابط README لهذا السجل حالياً.',
        research?.limitationsAr || 'تحتاج جاهزية الإنتاج والتوفر التشغيلي والوضع الأمني إلى تحقق مستقل متى لم تتوفر أدلة صريحة عليها.',
      ];

  const siteUrl = 'https://mghalaosimi-web.vercel.app';
  const projectPath = prefix + '/projects/' + p.slug;
  const projectUrl = siteUrl + projectPath;
  const homeUrl = siteUrl + (en ? '/en' : '/');
  const projectsUrl = siteUrl + prefix + '/projects';
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: p.name,
        description,
        image: siteUrl + coverSrc,
        url: projectUrl,
        inLanguage: locale,
        author: { '@type': 'Person', name: 'Mohammed Ghaleb Alaosimi' },
        isPartOf: { '@type': 'WebSite', name: 'M.GH.AL', url: siteUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'الرئيسية', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: en ? 'Projects' : 'المشاريع', item: projectsUrl },
          { '@type': 'ListItem', position: 3, name: p.name, item: projectUrl },
        ],
      },
    ],
  }).replace(/</g, '\\u003c');

  const backTarget = p.division === 'personal' ? `${prefix}/projects` : `${prefix}/organizations`;

  return (
    <main id="main" className="mghal-archive p2-detail" dir={en ? 'ltr' : 'rtl'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav className="p2-breadcrumbs" aria-label={en ? 'Breadcrumb' : 'مسار التنقل'}>
        <Link href={en ? '/en' : '/'}>{en ? 'Home' : 'الرئيسية'}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`${prefix}/projects`}>{en ? 'Projects' : 'المشاريع'}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{p.name}</span>
      </nav>
      <section className="mghal-archive-hero p2-detail-hero-grid">
        <div className="p2-detail-hero-copy">
          <span className="mghal-eyebrow">M.GH.AL / PROJECT RESEARCH FILE</span>
          <h1>{p.name}</h1>
          <p>{description}</p>
          <span className="mghal-status">{en ? p.status : p.statusAr}</span>
          <div className="p2-detail-hero-links">
            {p.liveUrl && (
              <a className="p2-live-action" href={p.liveUrl} target="_blank" rel="noreferrer">
                {en ? 'Open live project' : 'فتح النسخة المنشورة'} ↗
              </a>
            )}
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer">
                {en ? 'GitHub repository' : 'مستودع GitHub'} ↗
              </a>
            )}
            {p.readme && (
              <a href={p.readme} target="_blank" rel="noreferrer">
                README ↗
              </a>
            )}
          </div>
        </div>
        <figure className="p2-detail-cover">
          <img src={coverSrc} alt={en ? `${p.name} project cover` : `غلاف مشروع ${p.name}`} width={1200} height={675} />
        </figure>
      </section>
      <section className="p2-project-gallery" aria-label={en ? 'Project screenshots' : 'صور واجهات المشروع'}>
        <h2>{en ? 'Project visual cover & interface evidence' : 'صورة المشروع والأدلة المرئية'}</h2>
        <div className="p2-gallery-grid">
          {gallery.map((item) => (
            <figure key={item.src}>
              <a href={item.src} target="_blank" rel="noreferrer">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </a>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="p2-detail-top">
        <div>
          <span className="mghal-eyebrow">PROJECT DOCUMENTATION / 08 CHAPTERS</span>
          <h2>{en ? 'Project research & technical file' : 'البحث والملف الهندسي للمشروع'}</h2>
        </div>
        <Link href={backTarget}>
          {p.division === 'personal'
            ? (en ? 'Back to personal projects' : 'العودة إلى المشاريع الشخصية')
            : (en ? 'Back to organizations' : 'العودة إلى المنظمات')} ↗
        </Link>
      </div>
      <ProjectChapters en={en} />
      <section className="p2-chapters">
        {labels.map((label, i) => (
          <details className="p2-chapter" id={'project-chapter-' + (i + 1)} key={label} open={i < 3}>
            <summary>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <b>{label}</b>
              <i>+</i>
            </summary>
            <div>
              <p>{chapterBody[i]}</p>
              {i === 2 && capabilities.length > 0 && (
                <ul className="p2-chapter-list">
                  {capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              )}
              {i === 4 && p.stack.length > 0 && (
                <div className="mghal-tags">
                  {p.stack.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              )}
              {i === 5 && p.contribution && (
                <aside className="p2-contribution-note">
                  <b>{en ? 'My role in this project' : 'دوري في هذا المشروع'}</b>
                  <p>{en ? (p.contributionEn || 'Developed within the M.GH.AL Technology Ecosystem.') : p.contribution}</p>
                </aside>
              )}
              {i === 6 && p.readme && (
                <a href={p.readme} target="_blank" rel="noreferrer">
                  {en ? 'Read project README' : 'قراءة ملف README'} ↗
                </a>
              )}
            </div>
          </details>
        ))}
      </section>
      {projectReadmesBySlug[slug] && (
        <section className="p2-readme-doc" id="project-readme-full" dir="auto">
          <div className="p2-readme-doc-head">
            <div>
              <span>README.md</span>
              <h3>{en ? 'Full Repository README Document' : 'ملف README الكامل للمشروع'}</h3>
            </div>
            {p.readme && (
              <a href={p.readme} target="_blank" rel="noreferrer">
                {en ? 'View on GitHub' : 'عرض في GitHub'} ↗
              </a>
            )}
          </div>
          <div className="p2-readme-doc-body">
            {projectReadmesBySlug[slug].split(/\n```/).map((chunk, idx) => {
              if (idx % 2 === 1) {
                const nl = chunk.indexOf('\n');
                const code = nl >= 0 ? chunk.slice(nl + 1) : chunk;
                return (
                  <pre key={idx} className="p2-readme-code" dir="ltr">
                    <code>{code}</code>
                  </pre>
                );
              }
              return chunk.split(/\n{2,}/).map((block, bIdx) => {
                const t = block.trim();
                if (!t) return null;
                if (t.startsWith('### ')) return <h4 key={`${idx}-${bIdx}`}>{t.slice(4)}</h4>;
                if (t.startsWith('## ')) return <h3 key={`${idx}-${bIdx}`}>{t.slice(3)}</h3>;
                if (t.startsWith('# ')) return <h2 key={`${idx}-${bIdx}`}>{t.slice(2)}</h2>;
                if (/^[-*_]{3,}$/.test(t)) return <hr key={`${idx}-${bIdx}`} />;
                const lines = t.split('\n');
                if (lines.every((l) => /^\s*[-*•]\s+/.test(l) || /^\s*\d+\.\s+/.test(l))) {
                  return (
                    <ul key={`${idx}-${bIdx}`}>
                      {lines.map((l, lIdx) => (
                        <li key={lIdx}>{l.replace(/^\s*(?:[-*•]|\d+\.)\s+/, '')}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={`${idx}-${bIdx}`}>{t}</p>;
              });
            })}
          </div>
        </section>
      )}
      <section className="p2-evidence-note">
        <b>{en ? 'Evidence boundary' : 'حدود التوثيق'}</b>
        <p>
          {en
            ? 'This page separates documented project information from claims that still require independent verification. No production status, user count, test result or individual contribution is inferred beyond the cited project record.'
            : 'تفصل هذه الصفحة بين المعلومات الموثقة والادعاءات التي ما زالت تحتاج إلى تحقق مستقل. لا يتم استنتاج حالة إنتاج أو عدد مستخدمين أو نتائج اختبارات أو مساهمة فردية خارج سجل المشروع المتاح.'}
        </p>
      </section>
      <nav className="p2-project-pager" aria-label={en ? 'Adjacent projects' : 'التنقل بين المشاريع'}>
        {previous ? <Link href={`${prefix}/projects/${previous.slug}`}>← {en ? 'Previous project' : 'المشروع السابق'}: {previous.name}</Link> : <span />}
        {next ? <Link href={`${prefix}/projects/${next.slug}`}>{en ? 'Next project' : 'المشروع التالي'}: {next.name} →</Link> : <span />}
      </nav>
      <p style={{ marginTop: 20 }}>
        <Link href={backTarget}>
          {p.division === 'personal'
            ? (en ? '← Back to personal projects' : '← العودة إلى المشاريع الشخصية')
            : (en ? '← Back to organizations' : '← العودة إلى المنظمات')}
        </Link>
      </p>
    </main>
  );
}
