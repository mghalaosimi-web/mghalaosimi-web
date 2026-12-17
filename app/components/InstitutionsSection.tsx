import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Building2, GraduationCap } from 'lucide-react';

type Locale = 'ar' | 'en';

export default function InstitutionsSection({ locale = 'ar' }: { locale?: Locale }) {
  const isEn = locale === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;

  return (
    <section className="mghal-institutions" aria-labelledby={isEn ? 'mghal-institutions-title-en' : 'mghal-institutions-title-ar'} dir={isEn ? 'ltr' : 'rtl'}>
      <div className="mghal-institutions-heading">
        <div>
          <span className="mghal-institutions-kicker">M.GH.AL / INSTITUTIONS</span>
          <h2 id={isEn ? 'mghal-institutions-title-en' : 'mghal-institutions-title-ar'}>
            {isEn ? <>Institutions <em>&amp; Academic Connections</em></> : <>المؤسسات <em>والارتباطات الأكاديمية</em></>}
          </h2>
          <p>{isEn
            ? 'Educational and collaborative institutions connected to my academic and technology work, presented separately from organization branches.'
            : 'المؤسسات التعليمية والارتباطات الأكاديمية والمبادرات المشتركة، مع فصلها عن فروع المنظمات والمشاريع.'}</p>
        </div>
      </div>

      <div className="mghal-institutions-grid">
        <article className="mghal-institution-card mghal-institution-college">
          <div className="mghal-institution-top"><span>01 / EDUCATIONAL INSTITUTION</span><GraduationCap size={19} aria-hidden="true"/></div>
          <div className="mghal-institution-body">
            <div className="mghal-institution-mark" aria-hidden="true"><span>MCST</span><small>AL-MANAR<br/>COLLEGE</small></div>
            <div className="mghal-institution-copy">
              <span className="mghal-institution-kicker">{isEn ? 'ACADEMIC AFFILIATION' : 'المؤسسة التعليمية'}</span>
              <h3>{isEn ? 'Al-Manar College for Science and Technology' : 'كلية المنار للعلوم والتكنولوجيا'}</h3>
              <p>{isEn
                ? 'A higher-education institution in Hajjah, Yemen. I study Information Technology at the college.'
                : 'مؤسسة تعليم عالٍ في محافظة حجة، اليمن، وأدرس فيها تخصص تقنية المعلومات.'}</p>
              <div className="mghal-institution-meta">
                <span>{isEn ? 'Hajjah, Yemen' : 'حجة، اليمن'}</span>
                <span>ROR: 00fnphk74</span>
              </div>
              <div className="mghal-institution-actions">
                <a href="https://mus.edu.ye/" target="_blank" rel="noopener noreferrer">{isEn ? 'Official college website' : 'الموقع الرسمي للكلية'} <Arrow size={15}/></a>
                <a href="https://ror.org/00fnphk74" target="_blank" rel="noopener noreferrer">ROR <Arrow size={14}/></a>
              </div>
            </div>
          </div>
        </article>

        <article className="mghal-institution-card mghal-institution-joint">
          <div className="mghal-institution-top"><span>02 / JOINT EDUCATION &amp; TECHNOLOGY INITIATIVE</span><Building2 size={19} aria-hidden="true"/></div>
          <div className="mghal-institution-body">
            <div className="mghal-institution-mark mghal-institution-mark-en" aria-hidden="true"><span>EN</span><small>EDUCATION<br/>&amp; TECHNOLOGY</small></div>
            <div className="mghal-institution-copy">
              <span className="mghal-institution-kicker">{isEn ? 'INDEPENDENT CO-FOUNDED INITIATIVE' : 'مبادرة مشتركة مستقلة'}</span>
              <h3>EduNivora <em>{isEn ? 'Education & Technology' : 'للتعليم والتقنية'}</em></h3>
              <p>{isEn
                ? 'An independent joint initiative co-founded by Mohammed Ghaleb Alaosimi and Arfat Alkamali, focused on digital products and institutional solutions for education and technology.'
                : 'مبادرة مستقلة مشتركة أسسها محمد غالب العصيمي وعرفات الكاملي، وتركّز على المنتجات الرقمية والحلول المؤسسية في التعليم والتقنية.'}</p>
              <div className="mghal-institution-meta">
                <span>{isEn ? 'Joint founders' : 'الشريكان المؤسسان'}</span>
                <span>MOHAMMED × ARFAT</span>
              </div>
              <div className="mghal-institution-actions">
                <Link href={isEn ? '/en/organizations/edunivora' : '/organizations/edunivora'}>{isEn ? 'Institutional profile' : 'الملف المؤسسي'} <Arrow size={15}/></Link>
                <a href="https://github.com/EduNivora" target="_blank" rel="noopener noreferrer">GitHub <Arrow size={14}/></a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
