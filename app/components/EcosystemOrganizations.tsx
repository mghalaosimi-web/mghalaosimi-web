import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Building2, Github } from 'lucide-react';

type Locale = 'ar' | 'en';

const branches = [
  {
    name: 'M.GH.AL Business Systems',
    nameAr: 'M.GH.AL للأنظمة التجارية',
    description: 'I develop business and enterprise software, including ERP, retail, finance, inventory, and operational workflows.',
    descriptionAr: 'أطوّر برمجيات الأعمال والأنظمة المؤسسية، بما يشمل ERP والتجزئة والمالية والمخزون وسير العمليات.',
    href: 'https://github.com/M-GH-AL-Business-Systems',
    focus: 'ERP · BUSINESS OPERATIONS',
  },
  {
    name: 'M.GH.AL Education & Technology',
    nameAr: 'M.GH.AL للتعليم والتقنية',
    description: 'I build independent academic software and educational technology initiatives for student services, campus systems, and applied computing.',
    descriptionAr: 'أطوّر مبادرات مستقلة للأنظمة الأكاديمية وتقنيات التعليم وخدمات الطلاب وبرمجيات الحرم الجامعي والحوسبة التطبيقية.',
    href: 'https://github.com/Alosimi-Education-Technology',
    focus: 'ACADEMIC SYSTEMS · EDTECH',
  },
];

export default function EcosystemOrganizations({ locale = 'ar', initialOrganizations }: { locale?: Locale; initialOrganizations?: any[] }) {
  const isEn = locale === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;
  const visibleBranches = initialOrganizations?.length ? initialOrganizations.map((row) => ({ name: row.name_en, nameAr: row.name_ar, description: row.description_en || '', descriptionAr: row.description_ar || '', href: row.github_url, focus: Array.isArray(row.focus_en) ? row.focus_en.join(' · ') : '' })) : branches;

  return (
    <section className="mghal-ecosystem" aria-labelledby={isEn ? 'mghal-ecosystem-title-en' : 'mghal-ecosystem-title-ar'} dir={isEn ? 'ltr' : 'rtl'}>
      <div className="mghal-ecosystem-heading">
        <div>
          <span className="mghal-ecosystem-kicker">M.GH.AL / ORGANIZATION BRANCHES</span>
          <h2 id={isEn ? 'mghal-ecosystem-title-en' : 'mghal-ecosystem-title-ar'}>
            {isEn ? <>One ecosystem.<em> Two focused branches.</em></> : <>منظومة واحدة،<em> وفرعان متخصصان.</em></>}
          </h2>
          <p>{isEn
            ? 'I organize my public organization work through two independent branches, each with its own repositories and technical documentation.'
            : 'أنظّم أعمالي المؤسسية العامة عبر فرعين مستقلين، لكل منهما مستودعاته ووثائقه التقنية.'}</p>
        </div>
        <Link href={isEn ? '/en/organizations' : '/organizations'} className="mghal-ecosystem-directory">
          {isEn ? 'Explore organization directory' : 'استكشف دليل المنظمات'} <Arrow size={16}/>
        </Link>
      </div>
      <div className="mghal-ecosystem-grid">
        {visibleBranches.map((branch, index) => (
          <article className="mghal-ecosystem-card" key={branch.href}>
            <div className="mghal-ecosystem-card-top">
              <span>0{index + 1} / M.GH.AL</span>
              <Building2 size={19} aria-hidden="true"/>
            </div>
            <span className="mghal-ecosystem-focus">{branch.focus}</span>
            <h3>{isEn ? branch.name : branch.nameAr}</h3>
            <p>{isEn ? branch.description : branch.descriptionAr}</p>
            <a href={branch.href} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true"/>
              {isEn ? 'Open GitHub organization' : 'فتح المنظمة على GitHub'}
              <Arrow size={15}/>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
