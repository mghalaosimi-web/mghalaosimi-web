import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { ArrowUpLeft, ArrowUpRight, ExternalLink, GraduationCap } from 'lucide-react';
import './institutions.css';
import { localizedAlternates } from '../../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const title = en ? 'Al-Manar College | Institutional Profile' : 'كلية المنار للعلوم والتكنولوجيا | الملف المؤسسي';
  const description = en
    ? 'Institutional profile of Al-Manar College for Science and Technology in Hajjah, Yemen, and its academic affiliation with Mohammed Ghaleb Alaosimi.'
    : 'الملف المؤسسي لكلية المنار للعلوم والتكنولوجيا في حجة، اليمن، والارتباط الأكاديمي بمحمد غالب العصيمي.';
  return { title, description, alternates: localizedAlternates('/institutions', en ? 'en' : 'ar') };
}

export default async function InstitutionsPage() {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const t = (ar: string, english: string) => en ? english : ar;
  const BackArrow = en ? ArrowUpLeft : ArrowUpRight;
  return <main className="mghal-institution-profile" dir={en ? 'ltr' : 'rtl'}>
    <div className="mghal-ip-shell">
      <div className="mghal-ip-breadcrumb"><Link href="/">{t('الرئيسية','Home')}</Link><span>/</span><span>{t('المؤسسات','Institutions')}</span></div>
      <header className="mghal-ip-hero">
        <div className="mghal-ip-mark"><GraduationCap size={42}/><span>MCST</span><small>AL-MANAR COLLEGE</small></div>
        <div className="mghal-ip-hero-copy"><span className="mghal-ip-kicker">12 / EDUCATIONAL INSTITUTION</span><h1>{t('كلية المنار للعلوم والتكنولوجيا','Al-Manar College for Science and Technology')}</h1><p>{t('الملف المؤسسي والارتباط الأكاديمي','Institutional profile & academic affiliation')}</p></div>
      </header>
      <section className="mghal-ip-section">
        <span className="mghal-ip-index">01 / {t('نبذة مؤسسية','INSTITUTIONAL OVERVIEW')}</span>
        <h2>{t('مؤسسة تعليمية في محافظة حجة','An educational institution in Hajjah')}</h2>
        <p>{t('كلية المنار للعلوم والتكنولوجيا مؤسسة تعليم عالٍ في محافظة حجة، اليمن. أدرس فيها تخصص تقنية المعلومات ضمن مسيرتي الأكاديمية.','Al-Manar College for Science and Technology is a higher-education institution in Hajjah, Yemen. I study Information Technology there as part of my academic journey.')}</p>
      </section>
      <section className="mghal-ip-facts">
        <article><span>{t('الاسم الرسمي','INSTITUTION')}</span><strong>{t('كلية المنار للعلوم والتكنولوجيا','Al-Manar College for Science and Technology')}</strong></article>
        <article><span>{t('الموقع','LOCATION')}</span><strong>{t('حجة، اليمن','Hajjah, Yemen')}</strong></article>
        <article><span>{t('الارتباط الأكاديمي','ACADEMIC AFFILIATION')}</span><strong>{t('طالب تقنية المعلومات — محمد غالب العصيمي','Information Technology student — Mohammed Ghaleb Alaosimi')}</strong></article>
        <article><span>ROR IDENTIFIER</span><strong>00fnphk74</strong></article>
      </section>
      <section className="mghal-ip-links">
        <a href="https://mus.edu.ye/" target="_blank" rel="noopener noreferrer"><span>{t('الموقع الرسمي للكلية','Official college website')}</span><ExternalLink size={17}/></a>
        <a href="https://ror.org/00fnphk74" target="_blank" rel="noopener noreferrer"><span>Research Organization Registry (ROR)</span><ExternalLink size={17}/></a>
      </section>
      <footer className="mghal-ip-footer"><Link href="/"><BackArrow size={16}/>{t('العودة إلى الصفحة الرئيسية','Back to homepage')}</Link><span>M.GH.AL · INSTITUTIONS</span></footer>
    </div>
  </main>;
}
