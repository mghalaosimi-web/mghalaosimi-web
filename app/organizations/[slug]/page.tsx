import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cookies } from 'next/headers';
import { ArrowUpLeft, ArrowUpRight, ExternalLink, GitBranch, Globe2, Mail, ShieldCheck } from 'lucide-react';
import { getOrganization, organizations } from '../../../data/organizations';
import { localizedAlternates } from '../../../lib/seo';
import { getPublicCatalogResource } from '../../../lib/mghal-api-runtime.mjs';

type Props = { params: Promise<{ slug: string }> };

async function getOrganizationFromCatalog(slug:string){
  const [rows,repositories]=await Promise.all([getPublicCatalogResource('organizations'),getPublicCatalogResource('organization-repositories')]);
  const row=rows.find((item:any)=>item.slug===slug);
  if(!row)return getOrganization(slug);
  return {
    slug:row.slug,name:row.name_en,nameAr:row.name_ar,tagline:row.tagline_en||'',taglineAr:row.tagline_ar||'',
    description:row.description_en||'',descriptionAr:row.description_ar||'',mission:row.mission_en||'',missionAr:row.mission_ar||'',
    github:row.github_url,logo:row.logo_url||'',email:row.contact_email||'',publicRepositoryCount:Number(row.public_repository_count||0),
    projectCount:Number(row.project_count||0),focus:Array.isArray(row.focus_en)?row.focus_en:[],focusAr:Array.isArray(row.focus_ar)?row.focus_ar:[],
    projects:repositories.filter((project:any)=>project.organization_id===row.id).map((project:any)=>({
      id:project.id,productName:project.product_name_en,productNameAr:project.product_name_ar,repository:project.repository_name,url:project.repository_url,
      readme:project.readme_url||'',description:project.description_en||'',descriptionAr:project.description_ar||'',
      category:project.category_en||'',categoryAr:project.category_ar||'',status:project.status_en||'',statusAr:project.status_ar||'',
      note:project.note_en||'',noteAr:project.note_ar||'',stack:Array.isArray(project.stack_json)?project.stack_json:[],
      image:project.image_url||'',imageAlt:project.image_alt_en||project.product_name_en
    }))
  };
}
export async function generateStaticParams() {
  const rows=await getPublicCatalogResource('organizations');
  return (rows.length?rows:organizations).map((organization:any)=>({slug:organization.slug}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const organization = await getOrganizationFromCatalog(slug);
  if (!organization) return { title: 'Organization not found' };
  const isEn = (await cookies()).get('portfolio-locale')?.value === 'en';
  const title = isEn ? organization.name : organization.nameAr;
  const description = isEn ? organization.description : organization.descriptionAr;
  return {
    title,
    description,
    alternates: localizedAlternates('/organizations/' + slug, isEn ? 'en' : 'ar'),
    openGraph: { type: 'website', title: title + ' | M.GH.AL', description, url: (isEn ? '/en' : '') + '/organizations/' + slug, siteName: 'M.GH.AL', images: [{ url: organization.logo, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [organization.logo] },
  };
}

export default async function OrganizationDetailPage({ params }: Props) {
  const [{ slug }, locale] = await Promise.all([params, cookies()]);
  const organization = getOrganization(slug);
  if (!organization) notFound();
  const isEn = locale.get('portfolio-locale')?.value === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;
  const projects = organization.projects;

  return (
    <main id="main" className="org-page org-detail-page">
      <div className="org-shell">
        <nav className="org-breadcrumbs" aria-label={isEn ? 'Breadcrumb' : 'مسار التنقل'}>
          <Link href="/organizations">{isEn ? 'Organizations' : 'المنظمات'}</Link><span>/</span><span aria-current="page">{isEn ? organization.name : organization.nameAr}</span>
        </nav>
        <section className="org-detail-hero">
          <div className="org-detail-brand">
            {organization.logo && <img src={organization.logo} alt={isEn ? organization.name + ' official logo' : 'الشعار الرسمي لمنظمة ' + organization.nameAr}/>} 
            <div><span>ORGANIZATION / M.GH.AL</span><h1>{isEn ? organization.name : organization.nameAr}</h1><p>{isEn ? organization.tagline : organization.taglineAr}</p></div>
          </div>
          <p className="org-detail-description">{isEn ? organization.description : organization.descriptionAr}</p>
          <div className="org-detail-actions">
            <a className="org-action org-action-primary" href={organization.github} target="_blank" rel="noopener noreferrer">GitHub Organization <ExternalLink size={14}/></a>
            <a className="org-action org-action-quiet" href="https://mghalaosimi-web.vercel.app" target="_blank" rel="noopener noreferrer"><Globe2 size={14}/>{isEn ? 'Official website' : 'الموقع الرسمي'} <ExternalLink size={12}/></a>
            {organization.email && <a className="org-action org-action-quiet" href={'mailto:' + organization.email}><Mail size={14}/>{isEn ? 'Public contact' : 'التواصل العام'}</a>}
          </div>
          <div className="org-detail-facts">
            <div><strong>{organization.publicRepositoryCount}</strong><span>{isEn ? 'Public repositories' : 'مستودعات عامة'}</span></div>
            <div><strong>{organization.projectCount}</strong><span>{isEn ? 'Classified projects' : 'مشاريع مصنفة'}</span></div>
            <div><strong>main</strong><span>{isEn ? 'Default branch on inspected repositories' : 'الفرع الافتراضي للمستودعات المفحوصة'}</span></div>
          </div>
        </section>

        <section className="org-detail-section" aria-labelledby="org-mission-title">
          <div className="org-detail-section-heading"><span>01 / ORGANIZATION OVERVIEW</span><h2 id="org-mission-title">{isEn ? 'Overview and focus' : 'نبذة ومجالات التركيز'}</h2></div>
          <div className="org-mission-grid">
            <article><span>{isEn ? 'OVERVIEW' : 'نبذة عن المنظمة'}</span><p>{isEn ? organization.mission : organization.missionAr}</p></article>
            <article><span>{isEn ? 'FOCUS AREAS' : 'مجالات التركيز'}</span><ul>{(isEn ? organization.focus : organization.focusAr).map((item) => <li key={item}>{item}</li>)}</ul></article>
          </div>
        </section>

        <section className="org-detail-section" aria-labelledby="org-repositories-title">
          <div className="org-detail-section-heading"><span>02 / VERIFIED REPOSITORY PORTFOLIO</span><h2 id="org-repositories-title">{isEn ? 'Projects and repositories' : 'المشاريع والمستودعات'}</h2><p>{isEn ? 'Each product is presented separately from its GitHub repository name. Status statements follow the repository documentation and are not deployment certifications.' : 'يُعرض اسم كل منتج بصورة مستقلة عن اسم مستودع GitHub. وتعتمد الحالة على وثائق المستودع ولا تمثل شهادة جاهزية للنشر.'}</p></div>
          <div className="org-detail-project-list">
            {projects.map((project, index) => (
              <article className="org-detail-project" id={'project-' + project.id} key={project.id}>
                <div className="org-detail-project-index">0{index + 1}</div>
                <div className="org-detail-project-main">
                  <div className="org-detail-project-head"><div><span>{isEn ? project.category : project.categoryAr}</span><h3>{isEn ? project.productName : project.productNameAr}</h3></div><a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={(isEn ? 'Open repository ' : 'فتح المستودع ') + project.repository}><ExternalLink size={17}/></a></div>
                  <div className="org-repo-name"><GitBranch size={14}/><span>{project.repository}</span><span className="org-repo-branch">main</span><span className="org-repo-public"><ShieldCheck size={12}/> Public</span></div>
                  <p>{isEn ? project.description : project.descriptionAr}</p>
                  {project.image && <figure className="org-detail-project-image"><img src={project.image} alt={project.imageAlt || project.productName} loading="lazy"/><figcaption>{isEn ? 'Repository documentation image' : 'صورة من وثائق المستودع'}</figcaption></figure>}<div className="p2-tags org-detail-tech-tags">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <div className="org-project-status"><span>{isEn ? 'DOCUMENTED STATUS' : 'الحالة الموثقة'}</span><p>{isEn ? project.status : project.statusAr}</p></div>
                  {project.note && <aside className="org-project-note">{isEn ? project.note : project.noteAr || project.note}</aside>}
                  <div className="org-detail-project-footer"><span>{isEn ? 'Public repository · main branch' : 'مستودع عام · الفرع main'}</span><div><Link href={'#project-' + project.id}>{isEn ? 'Project profile' : 'ملف المشروع'}</Link><a href={project.readme} target="_blank" rel="noopener noreferrer">README ↗</a><a href={project.url} target="_blank" rel="noopener noreferrer">{isEn ? 'Open GitHub repository' : 'فتح مستودع GitHub'} <Arrow size={14}/></a></div></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="org-detail-source-note">
          <ShieldCheck size={18}/><p>{isEn ? 'Verification note: the .github profile repository is used for organization identity and assets only. It is excluded from the five-project count. All twelve organization repositories are public and not archived. Product and repository identities, shared work and applicable source/license notices are documented in their respective README files.' : 'ملاحظة التحقق: استُخدم مستودع .github للتعريف بالمنظمة وأصولها فقط، واستُبعد من عدد المشاريع الخمسة. المستودعات الاثنا عشر في المنظمتين عامة وغير مؤرشفة. وتوضح ملفات README هوية المنتجات والمستودعات والعمل المشترك وإشعارات المصدر والتراخيص ذات الصلة.'}</p>
        </section>
        <footer className="org-page-footer"><Link href="/organizations">{isEn ? '← All organizations' : 'جميع المنظمات ←'}</Link><span>M.GH.AL / {organization.slug.toUpperCase()}</span></footer>
      </div>
    </main>
  );
}
