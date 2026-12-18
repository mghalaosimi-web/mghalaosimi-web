/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Building2 } from 'lucide-react';

type Locale = 'ar' | 'en';

export default function EduNivoraInstitution({ locale = 'ar', institution, people = [], repositories = [] }: { locale?: Locale; institution?: any; people?: any[]; repositories?: any[] }) {
  const isEn = locale === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;
  const founders = people.filter((person) => person.relation_type === 'co_founder');
  return (
    <article className="edunivora-home" dir={isEn ? 'ltr' : 'rtl'} aria-labelledby={isEn ? 'edunivora-home-title-en' : 'edunivora-home-title-ar'}>
      <div className="edunivora-home-top"><span>12 / JOINT EDUCATION &amp; TECHNOLOGY INITIATIVE</span><Building2 size={18} aria-hidden="true"/></div>
      <div className="edunivora-home-grid">
        <div className="edunivora-home-copy">
          <span className="edunivora-home-kicker">{isEn ? 'JOINT INITIATIVE' : 'مبادرة مشتركة مستقلة'}</span>
          <h3 id={isEn ? 'edunivora-home-title-en' : 'edunivora-home-title-ar'}>{institution?.name_en || 'EduNivora'} <em>{isEn ? 'Education & Technology' : 'للتعليم والتقنية'}</em></h3>
          <p>{isEn
            ? 'An independent joint education and technology initiative co-founded by Arfat Alkamali and Mohammed Ghaleb Alaosimi. It is listed here alongside the academic institution, without being classified as a college or an M.GH.AL organization branch.'
            : 'مبادرة مستقلة مشتركة في التعليم والتقنية، أسسها عرفات الكاملي ومحمد غالب العصيمي. أُدرجت هنا بجانب المؤسسة التعليمية ضمن دليل المؤسسات، دون تصنيفها كليةً أو فرعًا من فروع منظومة M.GH.AL.'}</p>
          <div className="edunivora-home-founders">
            <div><img src="https://raw.githubusercontent.com/arfat-alkamly/arfat-alkamly-portfolio/portfolio/public/images/arfat-alkamali.jpg" alt="Arfat Alkamali" width={48} height={48} loading="lazy"/><span><b>{founders.find((person) => person.person_name_en?.toLowerCase().includes('arfat'))?.person_name_en || 'Arfat Al-Kamali'}</b><small>CO-FOUNDER</small></span></div>
            <i aria-hidden="true">×</i>
            <div><img src="https://raw.githubusercontent.com/arfat-alkamly/arfat-alkamly-portfolio/portfolio/public/images/mohammad-ghaleb-alaosimi.png" alt="Mohammed Ghaleb Alaosimi" width={48} height={48} loading="lazy"/><span><b>{founders.find((person) => person.person_name_en?.toLowerCase().includes('mohammed'))?.person_name_en || 'Mohammed Ghaleb Alaosimi'}</b><small>CO-FOUNDER</small></span></div>
          </div>
          <div className="edunivora-home-actions">
            <Link href="/edunivora">{isEn ? 'Open EduNivora profile' : 'فتح ملف EduNivora'} <Arrow size={16}/></Link>
            <a href={institution?.github_url || "https://github.com/EduNivora"} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="edunivora-home-mark" aria-hidden="true"><span>EN</span><small>EDUCATION<br/>×<br/>TECHNOLOGY</small></div>
      </div>
    </article>
  );
}
