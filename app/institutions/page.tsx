import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { ArrowUpLeft, ArrowUpRight, ExternalLink, GraduationCap } from 'lucide-react';
import './institutions.css';
import { localizedAlternates } from '../../lib/seo';
import { getPublicCatalogResource } from '../../lib/mghal-api-runtime.mjs';

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const title = en ? 'Institutions | M.GH.AL' : 'المؤسسات | M.GH.AL';
  const description = en
    ? 'Institutional directory featuring Al-Manar College and the independent EduNivora education and technology initiative.'
    : 'دليل المؤسسات ويضم كلية المنار ومبادرة EduNivora المستقلة في التعليم والتقنية.';
  return { title, description, alternates: localizedAlternates('/institutions', en ? 'en' : 'ar') };
}

export default async function InstitutionsPage() {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const t = (ar: string, english: string) => en ? english : ar;
  const BackArrow = en ? ArrowUpLeft : ArrowUpRight;
  const [institutions, people, repositories] = await Promise.all([getPublicCatalogResource('institutions'), getPublicCatalogResource('institution-people'), getPublicCatalogResource('institution-repositories')]);
  const college = institutions.find((item: any) => item.slug === 'al-manar-college');
  const eduNivora = institutions.find((item: any) => item.slug === 'edunivora');
  const student = people.find((item: any) => item.institution_id === 'al-manar-college' && item.relation_type === 'student');
  const founders = people.filter((item: any) => item.institution_id === 'edunivora' && item.relation_type === 'co_founder');
  const eduRepositories = repositories.filter((item: any) => item.institution_id === 'edunivora');
  return <main className="mghal-institution-profile" dir={en ? 'ltr' : 'rtl'}>
    <div className="mghal-ip-shell">
      <div className="mghal-ip-breadcrumb"><Link href="/">{t('الرئيسية','Home')}</Link><span>/</span><span>{t('المؤسسات','Institutions')}</span></div>
      <header className="mghal-ip-hero">
        <div className="mghal-ip-mark"><GraduationCap size={42}/><span>MCST</span><small>AL-MANAR COLLEGE</small></div>
        <div className="mghal-ip-hero-copy"><span className="mghal-ip-kicker">01 / EDUCATIONAL INSTITUTION</span><h1>{en ? (college?.name_en || 'Al-Manar College for Science and Technology') : (college?.name_ar || 'كلية المنار للعلوم والتكنولوجيا')}</h1><p>{t('الملف المؤسسي والارتباط الأكاديمي','Institutional profile & academic affiliation')}</p></div>
      </header>
      <section className="mghal-ip-section" id="al-manar">
        <span className="mghal-ip-index">01 / {t('نبذة مؤسسية','INSTITUTIONAL OVERVIEW')}</span>
        <h2>{t('مؤسسة تعليمية في محافظة حجة','An educational institution in Hajjah')}</h2>
        <p>{t('كلية المنار للعلوم والتكنولوجيا مؤسسة تعليم عالٍ في محافظة حجة، اليمن. أدرس فيها تخصص تقنية المعلومات ضمن مسيرتي الأكاديمية.','Al-Manar College for Science and Technology is a higher-education institution in Hajjah, Yemen. I study Information Technology there as part of my academic journey.')}</p>
      </section>
      <section className="mghal-ip-facts">
        <article><span>{t('الاسم الرسمي','INSTITUTION')}</span><strong>{en ? (college?.name_en || 'Al-Manar College for Science and Technology') : (college?.name_ar || 'كلية المنار للعلوم والتكنولوجيا')}</strong></article>
        <article><span>{t('الموقع','LOCATION')}</span><strong>{en ? (college?.location_en || 'Hajjah, Yemen') : (college?.location_ar || 'حجة، اليمن')}</strong></article>
        <article><span>{t('الارتباط الأكاديمي','ACADEMIC AFFILIATION')}</span><strong>{en ? ((student?.role_en || 'Information Technology student') + ' — ' + (student?.person_name_en || 'Mohammed Ghaleb Alaosimi')) : ((student?.role_ar || 'طالب تقنية المعلومات') + ' — ' + (student?.person_name_ar || 'محمد غالب العصيمي'))}</strong></article>
        <article><span>ROR IDENTIFIER</span><strong>{college?.ror_identifier || '00fnphk74'}</strong></article>
      </section>
      <section className="mghal-ip-links">
        <a href={college?.website_url || "https://mus.edu.ye/"} target="_blank" rel="noopener noreferrer"><span>{t('الموقع الرسمي للكلية','Official college website')}</span><ExternalLink size={17}/></a>
        <a href={college?.ror_identifier ? "https://ror.org/" + college.ror_identifier : "https://ror.org/00fnphk74"} target="_blank" rel="noopener noreferrer"><span>Research Organization Registry (ROR)</span><ExternalLink size={17}/></a>
      </section>
      <section className="mghal-ip-section" id="edunivora">
        <span className="mghal-ip-index">02 / {t('مبادرة مستقلة','INDEPENDENT INITIATIVE')}</span>
        <h2>{eduNivora?.name_en || 'EduNivora'} — {t('التعليم والتقنية','Education & Technology')}</h2>
        <p>{en ? (eduNivora?.description_en || 'An independent collaborative initiative co-founded by Arfat Alkamali and Mohammed Ghaleb Alaosimi.') : (eduNivora?.description_ar || 'مبادرة مستقلة مشتركة أسسها عرفات الكاملي ومحمد غالب العصيمي.')}</p>
        <div className="mghal-ip-links"><a href="/edunivora"><span>{t('فتح ملف EduNivora التفصيلي','Open the full EduNivora profile')}</span><ExternalLink size={17}/></a><a href={eduNivora?.github_url || "https://github.com/EduNivora"} target="_blank" rel="noopener noreferrer"><span>GitHub — EduNivora</span><ExternalLink size={17}/></a></div>
      </section>
        {eduRepositories.length > 0 && <div className="mghal-ip-links">{eduRepositories.map((repository: any) => <a key={repository.id} href={repository.repository_url} target="_blank" rel="noopener noreferrer"><span>{en ? repository.product_name_en : repository.product_name_ar}</span><ExternalLink size={17}/></a>)}</div>}
      <footer className="mghal-ip-footer"><Link href="/"><BackArrow size={16}/>{t('العودة إلى الصفحة الرئيسية','Back to homepage')}</Link><span>M.GH.AL · INSTITUTIONS</span></footer>
    </div>
  </main>;
}
