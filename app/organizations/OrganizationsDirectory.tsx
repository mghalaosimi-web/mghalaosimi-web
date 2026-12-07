'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Building2, ExternalLink, Layers3, Search, ShieldCheck } from 'lucide-react';
import { organizations } from '../../data/organizations';

type Props = { isEn: boolean };

export default function OrganizationsDirectory({ isEn }: Props) {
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
  const visibleProjects = allProjects.filter(({ productName, repository, description, category: projectCategory, organization }) => {
    const term = query.trim().toLocaleLowerCase();
    const matchesTerm = !term || [
      productName,
      repository,
      description,
      organization.name,
      organization.nameAr,
    ].some((value) => value.toLocaleLowerCase().includes(term));
    return matchesTerm && (category === 'all' || projectCategory === category);
  });
  const categoryCounts = categories.slice(1).map((name) => ({
    name,
    count: allProjects.filter((project) => project.category === name).length,
  }));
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
    <main id="main" className="org-page">
      <div className="org-shell">
        <section className="org-hero" aria-labelledby="org-title">
          <div className="org-hero-copy">
            <div className="org-eyebrow"><span /> M.GH.AL / TECHNOLOGY ECOSYSTEM</div>
            <h1 id="org-title">{isEn ? <>Organizations <em>&amp; Initiatives</em></> : <>المنظمات <em>والمبادرات</em></>}</h1>
            <p>{isEn
              ? 'A verified view of the organizations in the M.GH.AL ecosystem, their public repositories, and the products documented in each repository.'
              : 'عرض موثق لمنظمات منظومة M.GH.AL ومستودعاتها العامة والمنتجات التي تصفها وثائق كل مستودع.'}</p>
            <div className="org-hero-actions">
              <a className="org-action org-action-primary" href="#organizations">{isEn ? 'Explore organizations' : 'استكشف المنظمات'} <Arrow size={16}/></a>
              <a className="org-action org-action-quiet" href="https://github.com/mghalaosimi-web" target="_blank" rel="noopener noreferrer">GitHub <ExternalLink size={14}/></a>
            </div>
          </div>
          <div className="org-hero-visual" role="img" aria-label={isEn ? 'Two organizations connected within the M.GH.AL ecosystem' : 'منظمتان مترابطتان ضمن منظومة M.GH.AL'}>
            <div className="org-orbit org-orbit-one"/><div className="org-orbit org-orbit-two"/>
            <div className="org-visual-core"><b>M.GH.AL</b><span>{isEn ? 'ECOSYSTEM' : 'المنظومة التقنية'}</span></div>
            <div className="org-visual-node org-visual-node-business"><Building2 size={17}/><span>BUSINESS</span></div>
            <div className="org-visual-node org-visual-node-education"><Layers3 size={17}/><span>EDUCATION</span></div>
            <div className="org-visual-caption">01 — 02 / ORGANIZATIONS</div>
          </div>
        </section>

        <section className="org-metrics" aria-label={isEn ? 'Verified organization counts' : 'إحصاءات المنظمات التي تم التحقق منها'}>
          <article><span>01</span><strong>02</strong><small>{isEn ? 'Organizations' : 'منظمتان'}</small></article>
          <article><span>02</span><strong>10</strong><small>{isEn ? 'Project repositories' : 'مستودعات مشاريع'}</small></article>
          <article><span>03</span><strong>12</strong><small>{isEn ? 'Public repositories' : 'مستودعاً عاماً'}</small></article>
          <article><span>04</span><strong>02</strong><small>{isEn ? 'Languages supported' : 'لغتان مدعومتان'}</small></article>
        </section>

        <section id="organizations" className="org-section" aria-labelledby="org-list-title">
          <div className="org-section-heading">
            <div><span>01 / ORGANIZATION DIRECTORY</span><h2 id="org-list-title">{isEn ? 'The organizations' : 'المنظمات التابعة للمنظومة'}</h2></div>
            <p>{isEn ? 'Two independent organizational profiles, each with its own documented scope and repository portfolio.' : 'ملفان مؤسسيان مستقلان، لكل منهما مجال موثق ومستودعاتها الخاصة.'}</p>
          </div>
          <div className="org-organization-grid">
            {organizations.map((organization, index) => (
              <article className={'org-organization-card org-organization-card-' + (index + 1)} key={organization.slug}>
                <div className="org-organization-top">
                  <span>{isEn ? 'ORGANIZATION' : 'منظمة'} / 0{index + 1}</span>
                  <a href={organization.github} target="_blank" rel="noopener noreferrer" aria-label={isEn ? 'Visit GitHub organization' : 'زيارة منظمة GitHub'}><ExternalLink size={16}/></a>
                </div>
                <div className="org-organization-brand">
                  <img src={organization.logo} alt={isEn ? organization.name + ' official logo' : 'الشعار الرسمي لمنظمة ' + organization.nameAr} loading="lazy"/>
                  <div><h3>{isEn ? organization.name : organization.nameAr}</h3><p>{isEn ? organization.name : organization.nameAr}</p></div>
                </div>
                <div className="org-organization-tagline">{isEn ? organization.tagline : organization.taglineAr}</div>
                <p className="org-organization-description">{isEn ? organization.description : organization.descriptionAr}</p>
                <div className="org-organization-counts">
                  <div><strong>{organization.publicRepositoryCount}</strong><small>{isEn ? 'Public repositories' : 'مستودعات عامة'}</small></div>
                  <div><strong>{organization.projectCount}</strong><small>{isEn ? 'Classified projects' : 'مشاريع مصنفة'}</small></div>
                </div>
                <div className="org-organization-footer">
                  <Link href={'/organizations/' + organization.slug}>{isEn ? 'Explore projects' : 'استعرض المشاريع'} <Arrow size={16}/></Link>
                  <span><ShieldCheck size={14}/>{isEn ? 'GitHub profile checked' : 'تم فحص ملف GitHub'}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="org-section org-project-directory" aria-labelledby="org-projects-title">
          <div className="org-section-heading">
            <div><span>02 / REPOSITORY MAP</span><h2 id="org-projects-title">{isEn ? 'Projects across the ecosystem' : 'خريطة المشاريع في المنظومة'}</h2></div>
            <p>{isEn ? 'Ten project repositories are classified independently. The two .github profile repositories are excluded from project totals.' : 'تم تصنيف عشرة مستودعات مشاريع بصورة مستقلة، واستبعاد مستودعي .github التعريفيين من عدد المشاريع.'}</p>
          </div>
          <div className="org-project-tools">
            <label className="org-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isEn ? 'Search projects, repositories, organizations…' : 'ابحث عن مشروع أو مستودع أو منظمة…'} aria-label={isEn ? 'Search projects' : 'البحث في المشاريع'}/></label>
            <div className="org-filters" aria-label={isEn ? 'Filter projects by category' : 'تصفية المشاريع حسب المجال'}>
              {categories.map((item) => <button type="button" key={item} className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item === 'all' ? (isEn ? 'All' : 'الكل') : categoryLabels[item] || item}</button>)}
            </div>
          </div>
          <div className="org-project-grid">
            {visibleProjects.map(({ organization, ...project }) => (
              <article className="org-project-card" key={project.id}>
                <div className="org-project-card-top"><span>{categoryLabels[project.category] || project.category}</span><span>{project.repository}</span></div>
                {project.image ? <div className="org-project-image"><img src={project.image} alt={project.imageAlt || project.productName} loading="lazy"/></div> : <div className="org-project-placeholder"><Layers3 size={28}/><span>{project.category.toUpperCase()}</span></div>}
                <h3>{isEn ? project.productName : project.productNameAr}</h3>
                <p>{isEn ? project.description : project.descriptionAr}</p>
                <div className="org-project-owner"><img src={organization.logo} alt="" loading="lazy"/><span>{isEn ? organization.name : organization.nameAr}</span></div>
                <div className="org-project-card-footer"><Link href={'/organizations/' + organization.slug + '#project-' + project.id}>{isEn ? 'Organization details' : 'تفاصيل المنظمة'} <Arrow size={14}/></Link><a href={project.url} target="_blank" rel="noopener noreferrer">{isEn ? 'Repository' : 'المستودع'} <ExternalLink size={13}/></a></div>
              </article>
            ))}
            {visibleProjects.length === 0 && <p className="org-empty">{isEn ? 'No projects match this search.' : 'لا توجد مشاريع تطابق البحث الحالي.'}</p>}
          </div>
          <p className="org-results-count">{isEn ? 'Showing' : 'يعرض'} {visibleProjects.length} / {allProjects.length} {isEn ? 'project repositories' : 'مستودعات مشاريع'}</p>
        </section>

        <section className="org-section org-distribution" aria-labelledby="org-distribution-title">
          <div className="org-section-heading"><div><span>03 / PORTFOLIO DISTRIBUTION</span><h2 id="org-distribution-title">{isEn ? 'Project areas' : 'توزيع المشاريع حسب المجال'}</h2></div><p>{isEn ? 'Calculated from the ten classified project repositories.' : 'إحصاء محسوب من مستودعات المشاريع العشرة المصنفة.'}</p></div>
          <div className="org-distribution-list">
            {categoryCounts.map((item) => <div className="org-distribution-row" key={item.name}><span>{categoryLabels[item.name] || item.name}</span><div><i style={{ width: (item.count / allProjects.length * 100) + '%' }}/></div><strong>{item.count}</strong></div>)}
          </div>
        </section>

        <footer className="org-page-footer"><span>M.GH.AL / ORGANIZATIONS</span><span>{isEn ? 'Repository evidence reviewed · 08 Dec 2026' : 'مراجعة أدلة المستودعات · 08 ديسمبر 2026'}</span></footer>
      </div>
    </main>
  );
}
