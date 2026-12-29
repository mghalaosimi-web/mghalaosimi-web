'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { Award, BookOpen, Briefcase, ExternalLink, FileDown, Printer } from 'lucide-react';
import { projects as staticProjects } from '../../data/projects';
import { credentials as staticCredentials } from '../../lib/credentials-data';

type CvVariant = 'full' | 'technical' | 'academic' | 'concise';

type CvPayload = {
  locale: 'ar' | 'en';
  variant: CvVariant;
  generatedAt?: string;
  sourceRevision?: string;
  profile?: {
    name?: string;
    nameAr?: string;
    nameEn?: string;
    headline?: string;
    bio?: string;
    location?: string;
    email?: string;
    orcid?: string;
    github?: string;
    linkedin?: string;
  };
  links?: { label: string; url: string }[];
  sections?: { id?: string; title: string; items?: { title: string; subtitle?: string; period?: string; description?: string }[] }[];
  education?: { institution: string; degree?: string; field?: string; period?: string; status?: string }[];
  skills?: string[];
  projects?: { slug?: string; name: string; status?: string; summary?: string; stack?: string[]; url?: string }[];
  certificates?: { id?: string; slug?: string; name: string; provider: string; date?: string; verification?: string }[];
};

const variantLabels: Record<CvVariant, { ar: string; en: string }> = {
  full: { ar: 'السيرة الشاملة', en: 'Full CV' },
  technical: { ar: 'السيرة التقنية', en: 'Technical CV' },
  academic: { ar: 'السيرة الأكاديمية', en: 'Academic CV' },
  concise: { ar: 'السيرة المختصرة', en: 'Concise CV' },
};

function buildFallbackCv(locale: 'ar' | 'en', variant: CvVariant): CvPayload {
  const en = locale === 'en';
  const maxProjects = variant === 'concise' ? 4 : variant === 'academic' ? 6 : 9;
  const maxCerts = variant === 'concise' ? 5 : 12;
  return {
    locale,
    variant,
    profile: {
      name: en ? 'Mohammed Ghaleb Alaosimi' : 'محمد غالب ناصر العصيمي',
      headline: en
        ? 'Full-Stack Developer · Software Engineer · IT Student'
        : 'مطوّر Full-Stack · مهندس برمجيات · طالب تقنية معلومات',
      bio: en
        ? 'Information Technology undergraduate at Al-Manar College for Science and Technology (Yemen), building web applications, enterprise ERP systems, and bilingual digital platforms under M.GH.AL.'
        : 'طالب تقنية معلومات في كلية المنار للعلوم والتكنولوجيا باليمن، أعمل على هندسة وبناء تطبيقات الويب وأنظمة المؤسسات ERP والمنصات الرقمية ثنائية اللغة ضمن منظومة M.GH.AL.',
      location: en ? 'Yemen' : 'اليمن',
      email: 'm.gh.alaosimi@gmail.com',
      orcid: '0009-0000-6007-3170',
      github: 'https://github.com/mghalaosimi-web',
      linkedin: 'https://www.linkedin.com/in/mohammed-alaosimi-038155443/',
    },
    education: [
      {
        institution: en ? 'Al-Manar College for Science and Technology (ROR: 00fnphk74)' : 'كلية المنار للعلوم والتكنولوجيا (ROR: 00fnphk74)',
        degree: en ? 'B.Sc. in Information Technology' : 'بكالوريوس تقنية المعلومات',
        period: en ? '2024 – Present (Level 3)' : '2024 – الحاضر (المستوى الثالث)',
        status: en ? 'In progress' : 'قيد الدراسة',
      },
    ],
    skills: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'SQLite',
      'Python',
      'Flutter / Dart',
      'RBAC & Enterprise Workflows',
      'Arabic RTL UI/UX',
    ],
    projects: staticProjects.slice(0, maxProjects).map((p) => ({
      slug: p.slug,
      name: p.name,
      status: en ? p.statusEn : p.status,
      summary: en ? p.summaryEn : p.summary,
      stack: p.stack,
      url: p.repository,
    })),
    certificates: staticCredentials.slice(0, maxCerts).map((c) => ({
      id: c.id,
      slug: c.id,
      name: en ? c.nameEn : c.name,
      provider: c.provider,
      date: en ? c.dateEn : c.date,
      verification: c.verification,
    })),
  };
}

export default function CvExperience({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const [variant, setVariant] = useState<CvVariant>('full');
  const [cv, setCv] = useState<CvPayload>(() => buildFallbackCv(locale, 'full'));
  const [loading, setLoading] = useState<boolean>(false);
  const [sourceMode, setSourceMode] = useState<'live' | 'fallback'>('fallback');

  const fetchCv = useCallback(
    async (selectedVariant: CvVariant) => {
      setLoading(true);
      try {
        const response = await fetch(`/api/public/cv?locale=${locale}&variant=${selectedVariant}`, {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('CV endpoint unavailable');
        const raw = (await response.json()) as any;
        if (raw && raw.profile) {
          const fallback = buildFallbackCv(locale, selectedVariant);
          const p = raw.profile || {};
          const fp = fallback.profile || {};
          const normalizedProfile = {
            ...fp,
            ...p,
            name: p.name || p.full_name || fp.name,
            headline: p.headline || p.professional_title || fp.headline,
            bio: p.bio || p.biography || fp.bio,
            avatar_url: p.avatar_url || '/profile-gallery/mghal-official-portrait-2026.png',
          };
          const normalizedEducation =
            Array.isArray(raw.education) && raw.education.length
              ? raw.education.map((e: any) => ({
                  institution: e.institutionDisplay || (en ? e.institution : e.institution_ar) || e.institution || '',
                  degree: e.degreeDisplay || (en ? e.degree : e.degree_ar) || e.degree || '',
                  field: e.fieldDisplay || (en ? e.field_of_study : e.field_of_study_ar) || e.field || '',
                  period: e.period || (e.start_date ? `${e.start_date}${e.end_date ? ` – ${e.end_date}` : ''}` : ''),
                  status: e.status === 'in_progress' ? (en ? 'In progress' : 'قيد الدراسة') : e.status || '',
                }))
              : fallback.education;
          const normalizedSkills: string[] =
            Array.isArray(raw.skills) && raw.skills.length
              ? (Array.from(
                  new Set(
                    raw.skills
                      .map((s: any) => (typeof s === 'string' ? s : String(s?.name || '').trim()))
                      .filter(Boolean),
                  ),
                ) as string[])
              : (fallback.skills || []);
          const normalizedProjects =
            Array.isArray(raw.projects) && raw.projects.length
              ? raw.projects.map((proj: any) => ({
                  slug: proj.slug || proj.id || '',
                  name: proj.name || proj.title || '',
                  status: proj.status || '',
                  summary: proj.summary || proj.short_description || '',
                  stack: Array.isArray(proj.stack) ? proj.stack : Array.isArray(proj.stack_json) ? proj.stack_json : [],
                  url: proj.url || proj.repository_url || proj.live_url || '',
                }))
              : fallback.projects;
          const normalizedCerts =
            Array.isArray(raw.certificates) && raw.certificates.length
              ? raw.certificates.map((cert: any) => ({
                  id: cert.id || cert.slug || '',
                  slug: cert.slug || cert.id || '',
                  name: cert.name || cert.title || '',
                  provider: cert.provider || cert.issuer || '',
                  date: cert.date || (en ? cert.display_date_en : cert.display_date_ar) || cert.issued_at || '',
                  verification: cert.verification || cert.verification_url || '',
                }))
              : fallback.certificates;
          const normalizedSections = Array.isArray(raw.sections)
            ? raw.sections.map((sec: any) => ({
                id: sec.id || sec.section_key || '',
                title: sec.title || '',
                items:
                  Array.isArray(sec.items) && sec.items.length
                    ? sec.items
                    : sec.body || sec.subtitle
                      ? [{ title: sec.subtitle || sec.title || '', description: sec.body || '' }]
                      : [],
              }))
            : [];
          setCv({
            ...fallback,
            ...raw,
            profile: normalizedProfile,
            education: normalizedEducation,
            skills: normalizedSkills,
            projects: normalizedProjects,
            certificates: normalizedCerts,
            sections: normalizedSections,
          });
          setSourceMode('live');
        } else {
          setCv(buildFallbackCv(locale, selectedVariant));
          setSourceMode('fallback');
        }
      } catch {
        setCv(buildFallbackCv(locale, selectedVariant));
        setSourceMode('fallback');
      } finally {
        setLoading(false);
      }
    },
    [locale],
  );

  useEffect(() => {
    void fetchCv(variant);
  }, [fetchCv, variant]);

  const profile = cv.profile || {};
  const displayName = profile.name || (en ? (profile.nameEn || 'Mohammed Ghaleb Alaosimi') : (profile.nameAr || 'محمد غالب ناصر العصيمي'));

  return (
    <section className="mghal-cv-shell" aria-label={en ? 'Dynamic CV compiler' : 'السيرة الذاتية الديناميكية'}>
      <div className="mghal-cv-toolbar mghal-no-print">
        <div className="mghal-cv-variants" role="group" aria-label={en ? 'CV variants' : 'أنواع السيرة الذاتية'}>
          {(Object.keys(variantLabels) as CvVariant[]).map((key) => (
            <button
              key={key}
              type="button"
              className={variant === key ? 'is-active' : ''}
              aria-pressed={variant === key}
              onClick={() => setVariant(key)}
            >
              {en ? variantLabels[key].en : variantLabels[key].ar}
            </button>
          ))}
        </div>
        <div className="mghal-cv-actions">
          <button type="button" className="mghal-cv-print-btn" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> {en ? 'Print / Save PDF' : 'طباعة / حفظ PDF'}
          </button>
          <a className="mghal-cv-static-link" href={en ? '/en/resume.html' : '/resume.html'}>
            <FileDown size={16} aria-hidden="true" /> {en ? 'Classic printable view' : 'النسخة المطبوعة الكلاسيكية'}
          </a>
        </div>
      </div>

      <article className="mghal-cv-document" aria-busy={loading}>
        <header className="mghal-cv-head">
          <div className="mghal-cv-head-copy">
            <span className="mghal-eyebrow">M.GH.AL / {variantLabels[variant].en.toUpperCase()}</span>
            <h1>{displayName}</h1>
            <p className="mghal-cv-headline">{profile.headline}</p>
            <p className="mghal-cv-bio">{profile.bio}</p>
            <div className="mghal-cv-contact-line">
              {profile.location && <span>{profile.location}</span>}
              {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
              {profile.orcid && (
                <a href={`https://orcid.org/${profile.orcid}`} target="_blank" rel="noopener noreferrer">
                  ORCID: {profile.orcid}
                </a>
              )}
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
          <figure className="mghal-cv-portrait">
            <Image
              src={(profile as any).avatar_url || '/profile-gallery/mghal-official-portrait-2026.png'}
              alt={displayName}
              width={160}
              height={160}
              priority
            />
          </figure>
        </header>

        {cv.education?.length ? (
          <section className="mghal-cv-section">
            <h2><BookOpen size={18} aria-hidden="true" /> {en ? 'Education' : 'التعليم الأكاديمي'}</h2>
            <div className="mghal-cv-items">
              {cv.education.map((edu, index) => (
                <div className="mghal-cv-item" key={`${edu.institution}-${index}`}>
                  <div className="mghal-cv-item-top">
                    <strong>{edu.degree || edu.field || edu.institution}</strong>
                    {edu.period && <span dir="ltr">{edu.period}</span>}
                  </div>
                  <p>{edu.institution}{edu.status ? ` · ${edu.status}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {cv.sections?.length
          ? cv.sections.map((section, idx) => (
              <section className="mghal-cv-section" key={section.id || idx}>
                <h2>{section.title}</h2>
                <div className="mghal-cv-items">
                  {(section.items || []).map((item, i) => (
                    <div className="mghal-cv-item" key={`${item.title}-${i}`}>
                      <div className="mghal-cv-item-top">
                        <strong>{item.title}</strong>
                        {item.period && <span dir="ltr">{item.period}</span>}
                      </div>
                      {item.subtitle && <p className="mghal-cv-sub">{item.subtitle}</p>}
                      {item.description && <p>{item.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            ))
          : null}

        {cv.skills?.length ? (
          <section className="mghal-cv-section">
            <h2>{en ? 'Technical Skills & Systems' : 'المهارات التقنية والأنظمة'}</h2>
            <div className="mghal-tags">
              {cv.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>
        ) : null}

        {cv.projects?.length ? (
          <section className="mghal-cv-section">
            <h2><Briefcase size={18} aria-hidden="true" /> {en ? 'Selected Projects' : 'مشاريع مختارة'}</h2>
            <div className="mghal-cv-items">
              {cv.projects.map((project, index) => (
                <div className="mghal-cv-item" key={project.slug || index}>
                  <div className="mghal-cv-item-top">
                    <strong>
                      {project.slug ? (
                        <Link href={`${prefix}/projects/${project.slug}`}>{project.name}</Link>
                      ) : (
                        project.name
                      )}
                    </strong>
                    {project.status && <small>{project.status}</small>}
                  </div>
                  {project.summary && <p>{project.summary}</p>}
                  {project.stack?.length ? (
                    <div className="mghal-tags" style={{ marginTop: 6 }}>
                      {project.stack.slice(0, 6).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {cv.certificates?.length ? (
          <section className="mghal-cv-section">
            <h2><Award size={18} aria-hidden="true" /> {en ? 'Verified Credentials & Certificates' : 'الشهادات والاعتمادات'}</h2>
            <div className="mghal-cv-items">
              {cv.certificates.map((cert, index) => (
                <div className="mghal-cv-item" key={cert.id || cert.slug || index}>
                  <div className="mghal-cv-item-top">
                    <strong>
                      {cert.slug ? (
                        <Link href={`${prefix}/credentials/${cert.slug}`}>{cert.name}</Link>
                      ) : (
                        cert.name
                      )}
                    </strong>
                    <span dir="ltr">{cert.provider}{cert.date ? ` · ${cert.date}` : ''}</span>
                  </div>
                  {cert.verification && (
                    <a className="mghal-cv-verify" href={cert.verification} target="_blank" rel="noopener noreferrer">
                      {en ? 'Verify' : 'تحقق'} <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <footer className="mghal-cv-doc-footer">
          <span>M.GH.AL · {sourceMode === 'live' ? (en ? 'Compiled from platform records' : 'مُجمّعة من سجلات المنظومة') : (en ? 'Verified baseline registry' : 'السجل المرجعي الموثق')}</span>
          {cv.generatedAt && <time dateTime={cv.generatedAt} dir="ltr">{cv.generatedAt.slice(0, 10)}</time>}
        </footer>
      </article>
    </section>
  );
}
