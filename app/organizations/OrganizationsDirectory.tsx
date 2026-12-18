'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Building2, ExternalLink, GitBranch, Layers3, Search, ShieldCheck } from 'lucide-react';
import { organizations as staticOrganizations } from '../../data/organizations';
import '../projects/projects-v2.css';

type Props = { isEn: boolean; initialOrganizations?: any[]; initialRepositories?: any[] };

export default function OrganizationsDirectory({ isEn, initialOrganizations, initialRepositories }: Props) {
  const organizations = initialOrganizations?.length ? initialOrganizations.map((org) => ({
    slug: org.slug, name: org.name_en, nameAr: org.name_ar, tagline: org.tagline_en || '', taglineAr: org.tagline_ar || '',
    description: org.description_en || '', descriptionAr: org.description_ar || '', mission: org.mission_en || '', missionAr: org.mission_ar || '',
    logo: org.logo_url || '', github: org.github_url, publicRepositoryCount: Number(org.public_repository_count || 0),
    projects: (initialRepositories || []).filter((project) => project.organization_id === org.id).map((project) => ({
      id: project.id, productName: project.product_name_en, productNameAr: project.product_name_ar,
      repository: project.repository_name, url: project.repository_url, readme: project.readme_url || '',
      stack: Array.isArray(project.stack_json) ? project.stack_json : [],
      description: project.description_en || '', descriptionAr: project.description_ar || '',
      category: project.category_en || '', categoryAr: project.category_ar || '',
      status: project.status_en || '', statusAr: project.status_ar || '',
      note: project.note_en || '', noteAr: project.note_ar || '', image: project.image_url || '',
    })),
  })) : staticOrganizations;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;
  const allProjects = useMemo(
    () => organizations.flatMap((organization) =>
      organization.projects.map((project) => ({ ...project, organization })),
    ),
    [],
  );
  const categories = useMemo(
    () => ['all', ...Array.from(new Set(allProjects.map((project) => project.category)))],
    [allProjects],
  );
  const term = query.trim().toLocaleLowerCase();
  const filteredByOrganization = (organization: typeof organizations[number]) =>
    organization.projects.filter((project) => {
      const matchesTerm = !term || [
        project.productName, project.repository, project.description,
        organization.name, organization.nameAr, ...project.stack,
      ].some((value) => value.toLocaleLowerCase().includes(term));
      return matchesTerm && (category === 'all' || project.category === category);
    });
  const visibleCount = organizations.reduce((total, organization) => total + filteredByOrganization(organization).length, 0);
  const categoryLabels: Record<string, string> = {
    'Retail & POS': isEn ? 'Retail & POS' : 'التجزئة ونقاط البيع',
    'Business Systems': isEn ? 'Business systems' : 'أنظمة الأعمال',
    'ERP & Procurement': isEn ? 'ERP & procurement' : 'الأنظمة المؤسسية والمشتريات',
    'Supermarket ERP': isEn ? 'Supermarket ERP' : 'أنظمة السوبرماركت',
    'Academic Systems': isEn ? 'Academic systems' : 'الأنظمة الأكاديمية',
    'Education Technology': isEn ? 'Education technology' : 'تقنيات التعليم',
    'Student Information Systems': isEn ? 'Student information systems' : 'أنظمة معلومات الطلاب',
    'Applied Computing': isEn ? 'Applied computing' : 'الحوسبة التطبيقية',
  };

  return (
    <main id="main" className="org-page" dir={isEn ? 'ltr' : 'rtl'}>
      <div className="org-shell">
        <section className="org-hero" aria-labelledby="org-title">
          <div className="org-hero-copy">
            <div className="org-eyebrow"><span /> M.GH.AL / TECHNOLOGY ECOSYSTEM</div>
            <h1 id="org-title">{isEn ? <>Organizations <em>&amp; Initiatives</em></> : <>المنظمات <em>والمبادرات</em></>}</h1>
            <p>{isEn
              ? 'Two focused branches within the M.GH.AL technology ecosystem, each connected to its own public project repositories and technical documentation.'
              : 'فرعان متخصصان داخل منظومة M.GH.AL التقنية، يرتبط كل فرع بمستودعات مشاريعه العامة وملفات التوثيق الفني الخاصة بها.'}</p>
            <div className="org-hero-actions">
              <a className="org-action org-action-primary" href="#organizations">{isEn ? 'Explore the branches' : 'استكشف الفروع'} <Arrow size={16}/></a>
              <Link className="org-action org-action-quiet" href="/projects">{isEn ? "Personal projects" : "المشاريع الشخصية"} <Arrow size={14}/></Link><a className="org-action org-action-quiet" href="https://github.com/mghalaosimi-web" target="_blank" rel="noopener noreferrer">GitHub <ExternalLink size={14}/></a>
            </div>
          </div>
          <div className="org-hero-visual" role="img" aria-label={isEn ? 'Two connected branches within the M.GH.AL ecosystem' : 'فرعان متصلان ضمن منظومة M.GH.AL'}>
            <div className="org-orbit org-orbit-one"/><div className="org-orbit org-orbit-two"/>
            <div className="org-visual-core"><b>M.GH.AL</b><span>{isEn ? 'TECHNOLOGY ECOSYSTEM' : 'المنظومة التقنية'}</span></div>
            <div className="org-visual-node org-visual-node-business"><Building2 size={17}/><span>BUSINESS SYSTEMS</span></div>
            <div className="org-visual-node org-visual-node-education"><Layers3 size={17}/><span>EDUCATION & TECH</span></div>
            <div className="org-visual-caption">01 — 02 / ORGANIZATION BRANCHES</div>
          </div>
        </section>

        <section className="org-metrics" aria-label={isEn ? 'Organization repository counts' : 'إحصاءات مستودعات المنظمات'}>
          <article><span>01</span><strong>{organizations.length}</strong><small>{isEn ? 'Organization branches' : 'فروع تنظيمية'}</small></article>
          <article><span>02</span><strong>{organizations.reduce((n, org) => n + org.projects.length, 0)}</strong><small>{isEn ? 'Project repositories' : 'مستودعات مشاريع'}</small></article>
          <article><span>03</span><strong>{organizations.reduce((n, org) => n + (org.publicRepositoryCount || org.projects.length), 0)}</strong><small>{isEn ? 'Public repositories' : 'مستودعاً عاماً'}</small></article>
          <article><span>04</span><strong>02</strong><small>{isEn ? 'Ecosystem languages' : 'لغتان للعرض'}</small></article>
        </section>

        <section id="organizations" className="org-section" aria-labelledby="org-list-title">
          <div className="org-section-heading">
            <div><span>01 / ORGANIZATION BRANCHES</span><h2 id="org-list-title">{isEn ? 'Two branches. One ecosystem.' : 'فرعان ضمن منظومة واحدة'}</h2></div>
            <p>{isEn ? 'Each branch is shown as a portfolio tree: organization identity at the root, with its five verified project repositories displayed below.' : 'يظهر كل فرع كشجرة مشاريع: هوية المنظمة في الجذر، وتتفرع أسفلها مستودعات مشاريعها الخمسة التي جرى فحصها.'}</p>
          </div>

          <div className="org-branch-tools">
            <label className="org-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isEn ? 'Search project, repository, technology…' : 'ابحث عن مشروع أو مستودع أو تقنية…'} aria-label={isEn ? 'Search organization projects' : 'البحث في مشاريع المنظمات'}/></label>
            <div className="org-filters" aria-label={isEn ? 'Filter projects by category' : 'تصفية المشاريع حسب المجال'}>
              {categories.map((item) => <button type="button" key={item} className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item === 'all' ? (isEn ? 'All fields' : 'كل المجالات') : categoryLabels[item] || item}</button>)}
            </div>
          </div>

          <div className="org-branch-grid">
            {organizations.map((organization, index) => {
              const branchProjects = filteredByOrganization(organization);
              const branchName = isEn ? organization.name : organization.nameAr;
              return (
                <article className={'org-branch-card org-branch-card-' + (index + 1)} id={'organization-' + organization.slug} key={organization.slug} dir={isEn ? 'ltr' : 'rtl'}>
                  <header className="org-branch-root">
                    <div className="org-branch-index">{isEn ? (index === 0 ? 'RIGHT BRANCH / 01' : 'LEFT BRANCH / 02') : (index === 0 ? 'الفرع الأيمن / 01' : 'الفرع الأيسر / 02')}</div>
                    <div className="org-branch-brand">
                      <img src={organization.logo} alt={isEn ? organization.name + ' logo' : 'شعار ' + organization.nameAr} loading="lazy"/>
                      <div><h3>{branchName}</h3><p>{isEn ? organization.tagline : organization.taglineAr}</p></div>
                    </div>
                    <p className="org-branch-description">{isEn ? organization.description : organization.descriptionAr}</p>
                    <div className="org-branch-meta">
                      <span><b>{organization.projects.length}</b> {isEn ? 'project repositories' : 'مستودعات مشاريع'}</span>
                      <a href={organization.github} target="_blank" rel="noopener noreferrer">{isEn ? 'GitHub organization' : 'منظمة GitHub'} <ExternalLink size={13}/></a>
                    </div>
                    <Link className="org-branch-profile" href={'/organizations/' + organization.slug}>{isEn ? 'Organization profile and mission' : 'ملف المنظمة ورسالتها'} <Arrow size={15}/></Link>
                  </header>
                  <div className="org-branch-trunk" aria-hidden="true"><span/></div>
                  <div className="org-branch-projects">
                    {branchProjects.map((project, projectIndex) => (
                      <article className="p2-project-card org-branch-project" id={'project-' + project.id} key={project.id}>
                        <div className="p2-card-head"><GitBranch size={17}/><small>{String(projectIndex + 1).padStart(2, '0')} / {project.repository}</small><span><ShieldCheck size={14}/>{isEn ? 'PUBLIC' : 'عام'}</span></div>
                        <small>{isEn ? project.category : project.categoryAr}</small>
                        <h3>{isEn ? project.productName : project.productNameAr}</h3>
                        <p>{isEn ? project.description : project.descriptionAr}</p>
                        <div className="p2-tags">{project.stack.map((technology: string) => <span key={technology}>{technology}</span>)}</div>
                        <div className="org-branch-status"><b>{isEn ? 'DOCUMENTED STATUS' : 'الحالة الموثقة'}</b><p>{isEn ? project.status : project.statusAr}</p></div>
                        {project.note && <p className="org-branch-note">{isEn ? project.note : project.noteAr || project.note}</p>}
                        <div className="p2-actions">
                          <Link href={'/organizations/' + organization.slug + '#project-' + project.id}>{isEn ? 'Project profile' : 'ملف المشروع'}</Link>
                          <a href={project.url} target="_blank" rel="noopener noreferrer">{isEn ? 'GitHub repository' : 'مستودع GitHub'} ↗</a>
                          <a href={project.readme} target="_blank" rel="noopener noreferrer">README ↗</a>
                        </div>
                      </article>
                    ))}
                    {branchProjects.length === 0 && <p className="org-empty">{isEn ? 'No repositories match the current filters.' : 'لا توجد مستودعات تطابق عوامل التصفية الحالية.'}</p>}
                  </div>
                  <footer className="org-branch-footer"><span>{isEn ? 'BRANCH REPOSITORY TREE' : 'شجرة مستودعات الفرع'}</span><span>{branchProjects.length} / {organization.projects.length}</span></footer>
                </article>
              );
            })}
          </div>
          <p className="org-results-count">{isEn ? 'Showing' : 'يعرض'} {visibleCount} / {allProjects.length} {isEn ? 'organization project repositories' : 'مستودعات مشاريع المنظمات'}</p>
        </section>

        <section className="org-section org-joint-institution" aria-labelledby="joint-institution-title">
          <div className="org-joint-copy">
            <span>INDEPENDENT CO-FOUNDED INSTITUTION</span>
            <h2 id="joint-institution-title">EduNivora <em>{isEn ? 'Education & Technology' : 'للتعليم والتقنية'}</em></h2>
            <p>{isEn ? 'A separate joint initiative co-founded by Mohammed Ghaleb Alaosimi and Arfat Alkamali. It is not a branch of the M.GH.AL ecosystem.' : 'مبادرة مشتركة مستقلة أسسها محمد غالب العصيمي وعرفات الكاملي، وليست فرعاً من منظومة M.GH.AL.'}</p>
            <div className="org-joint-founders"><span>MOHAMMED GHALEB ALAOSIMI</span><b>×</b><span>ARFAT ALKAMALI</span></div>
            <Link href={isEn ? '/en/organizations/edunivora' : '/organizations/edunivora'}>{isEn ? 'Open EduNivora institutional profile' : 'فتح الملف المؤسسي لـ EduNivora'} <Arrow size={15}/></Link>
          </div>
          <a className="org-joint-github" href="https://github.com/EduNivora" target="_blank" rel="noopener noreferrer">EduNivora / GitHub ↗</a>
        </section>

        <section className="org-section org-distribution" aria-labelledby="org-distribution-title">
          <div className="org-section-heading"><div><span>02 / PORTFOLIO DISTRIBUTION</span><h2 id="org-distribution-title">{isEn ? 'Project areas across both branches' : 'توزيع المشاريع بين الفرعين'}</h2></div><p>{isEn ? 'Calculated from the ten organization project repositories.' : 'إحصاء محسوب من مستودعات المشاريع العشرة في الفرعين.'}</p></div>
          <div className="org-distribution-list">
            {categories.slice(1).map((name) => {
              const count = allProjects.filter((project) => project.category === name).length;
              return <div className="org-distribution-row" key={name}><span>{categoryLabels[name] || name}</span><div><i style={{ width: (count / allProjects.length * 100) + '%' }}/></div><strong>{count}</strong></div>;
            })}
          </div>
        </section>

        <footer className="org-page-footer"><span>M.GH.AL / ORGANIZATIONS</span><span>{isEn ? 'Repository READMEs reviewed · 13 Dec 2026' : 'مراجعة ملفات README للمستودعات · 13 ديسمبر 2026'}</span></footer>
      </div>
    </main>
  );
}
