import { ArrowUpLeft, ArrowUpRight, GraduationCap } from 'lucide-react';

type Locale = 'ar' | 'en';

export default function InstitutionsSection({ locale = 'ar' }: { locale?: Locale }) {
  const isEn = locale === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;

  return (
    <section id="institutions" className="mghal-institutions" aria-labelledby={isEn ? 'mghal-institutions-title-en' : 'mghal-institutions-title-ar'} dir={isEn ? 'ltr' : 'rtl'}>
      <div className="mghal-institutions-heading">
        <div>
          <span className="mghal-institutions-kicker">12 / EDUCATIONAL INSTITUTIONS</span>
          <h2 id={isEn ? 'mghal-institutions-title-en' : 'mghal-institutions-title-ar'}>
            {isEn ? <>Educational Institutions</> : <>المؤسسات التعليمية</>}
          </h2>
          <p>{isEn
            ? 'A focused directory for my academic institution and independent education initiatives, with each identity clearly distinguished.'
            : 'قسم يجمع مؤسستي التعليمية ومبادرات التعليم المستقلة، مع الحفاظ على الهوية المستقلة لكل جهة.'}</p>
        </div>
      </div>

      <div className="mghal-institutions-grid">
        <article className="mghal-institution-card mghal-institution-college">
          <div className="mghal-institution-top"><span>12 / EDUCATIONAL INSTITUTION</span><GraduationCap size={19} aria-hidden="true"/></div>
          <div className="mghal-institution-body">
            <div className="mghal-institution-mark" aria-hidden="true"><span>MCST</span><small>AL-MANAR<br/>COLLEGE</small></div>
            <div className="mghal-institution-copy">
              <span className="mghal-institution-kicker">{isEn ? 'MY ACADEMIC INSTITUTION' : 'مؤسستي التعليمية'}</span>
              <h3>{isEn ? 'Al-Manar College for Science and Technology' : 'كلية المنار للعلوم والتكنولوجيا'}</h3>
              <p>{isEn
                ? 'A higher-education institution in Hajjah, Yemen, where I study Information Technology.'
                : 'مؤسسة تعليم عالٍ في محافظة حجة، اليمن، أدرس فيها تخصص تقنية المعلومات.'}</p>
              <div className="mghal-institution-meta"><span>{isEn ? 'Hajjah, Yemen' : 'حجة، اليمن'}</span><span>ROR: 00fnphk74</span></div>
              <div className="mghal-institution-actions">
                <a href={(isEn ? '/en' : '') + '/institutions#al-manar'}>{isEn ? 'View profile in this directory' : 'عرض ملف الكلية في هذا الدليل'} <Arrow size={15}/></a>
                <a href="https://mus.edu.ye/" target="_blank" rel="noopener noreferrer">{isEn ? 'Official college website' : 'الموقع الرسمي للكلية'} <Arrow size={15}/></a>
                <a href="https://ror.org/00fnphk74" target="_blank" rel="noopener noreferrer">ROR <Arrow size={14}/></a>
              </div>
            </div>
          </div>
        </article>
        <article className="mghal-institution-card mghal-institution-edunivora">
          <div className="mghal-institution-top"><span>INDEPENDENT EDUCATION INITIATIVE</span><GraduationCap size={19} aria-hidden="true"/></div>
          <div className="mghal-institution-body">
            <div className="mghal-institution-mark" aria-hidden="true"><span>EN</span><small>EDU<br/>NIVORA</small></div>
            <div className="mghal-institution-copy">
              <span className="mghal-institution-kicker">{isEn ? 'INDEPENDENT COLLABORATIVE INITIATIVE' : 'مبادرة تعليمية وتقنية مستقلة'}</span>
              <h3>EduNivora</h3>
              <p>{isEn ? 'A collaborative education and technology initiative, independently founded and maintained outside the M.GH.AL organization branches.' : 'مبادرة مشتركة في التعليم والتقنية، بهوية مستقلة عن فروع منظومة M.GH.AL والمنظمات التقنية التابعة لها.'}</p>
              <div className="mghal-institution-actions">
                <a href={(isEn ? '/en' : '') + '/edunivora'}>{isEn ? 'View institutional profile' : 'عرض ملف المؤسسة'} <Arrow size={15}/></a>
                <a href="https://github.com/EduNivora" target="_blank" rel="noopener noreferrer">{isEn ? 'GitHub organization' : 'منظمة GitHub'} <Arrow size={15}/></a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
