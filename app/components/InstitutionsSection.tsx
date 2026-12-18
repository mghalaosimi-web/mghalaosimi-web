import { ArrowUpLeft, ArrowUpRight, GraduationCap } from 'lucide-react';
import EduNivoraInstitution from './EduNivoraInstitution';

type Locale = 'ar' | 'en';

export default function InstitutionsSection({ locale = 'ar', initialInstitutions = [], initialPeople = [], initialRepositories = [] }: { locale?: Locale; initialInstitutions?: any[]; initialPeople?: any[]; initialRepositories?: any[] }) {
  const isEn = locale === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;
  const college = initialInstitutions.find((row) => row.slug === 'al-manar-college');
  const eduNivora = initialInstitutions.find((row) => row.slug === 'edunivora');
  const eduNivoraId = eduNivora?.id;

  return (
    <section id="institutions" className="mghal-institutions" aria-labelledby={isEn ? 'mghal-institutions-title-en' : 'mghal-institutions-title-ar'} dir={isEn ? 'ltr' : 'rtl'}>
      <div className="mghal-institutions-heading">
        <div>
          <span className="mghal-institutions-kicker">12 / INSTITUTIONS</span>
          <h2 id={isEn ? 'mghal-institutions-title-en' : 'mghal-institutions-title-ar'}>
            {isEn ? <>Institutions <em>&amp; Academic Affiliations</em></> : <>المؤسسات <em>والارتباطات الأكاديمية</em></>}
          </h2>
          <p>{isEn
            ? 'A dedicated directory bringing the academic institution and the independent EduNivora initiative together, separate from the organizations directory.'
            : 'قسم مستقل يجمع المؤسسة التعليمية ومبادرة EduNivora في دليل واحد، منفصل تمامًا عن قسم المنظمات.'}</p>
        </div>
      </div>

      <div className="mghal-institutions-grid">
        <article className="mghal-institution-card mghal-institution-college">
          <div className="mghal-institution-top"><span>12 / EDUCATIONAL INSTITUTION</span><GraduationCap size={19} aria-hidden="true"/></div>
          <div className="mghal-institution-body">
            <div className="mghal-institution-mark" aria-hidden="true"><span>MCST</span><small>AL-MANAR<br/>COLLEGE</small></div>
            <div className="mghal-institution-copy">
              <span className="mghal-institution-kicker">{isEn ? 'MY ACADEMIC INSTITUTION' : 'مؤسستي التعليمية'}</span>
              <h3>{isEn ? (college?.name_en || 'Al-Manar College for Science and Technology') : (college?.name_ar || 'كلية المنار للعلوم والتكنولوجيا')}</h3>
              <p>{isEn
                ? 'A higher-education institution in Hajjah, Yemen, where I study Information Technology.'
                : 'مؤسسة تعليم عالٍ في محافظة حجة، اليمن، أدرس فيها تخصص تقنية المعلومات.'}</p>
              <div className="mghal-institution-meta"><span>{isEn ? (college?.location_en || 'Hajjah, Yemen') : (college?.location_ar || 'حجة، اليمن')}</span><span>ROR: {college?.ror_identifier || '00fnphk74'}</span></div>
              <div className="mghal-institution-actions">
                <a href="/institutions#al-manar">{isEn ? 'View profile in this directory' : 'عرض ملف الكلية في هذا الدليل'} <Arrow size={15}/></a>
                <a href={college?.website_url || "https://mus.edu.ye/"} target="_blank" rel="noopener noreferrer">{isEn ? 'Official college website' : 'الموقع الرسمي للكلية'} <Arrow size={15}/></a>
                <a href={college?.ror_identifier ? "https://ror.org/" + college.ror_identifier : "https://ror.org/00fnphk74"} target="_blank" rel="noopener noreferrer">ROR <Arrow size={14}/></a>
              </div>
            </div>
          </div>
        </article>
      </div>
      <div className="mghal-institutions-secondary">
        <EduNivoraInstitution locale={locale} institution={eduNivora} people={initialPeople.filter((row) => row.institution_id === eduNivoraId)} repositories={initialRepositories.filter((row) => row.institution_id === eduNivoraId)}/>
      </div>
    </section>
  );
}
