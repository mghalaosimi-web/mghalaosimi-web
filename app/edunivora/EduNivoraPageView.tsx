import { OFFICIAL_PORTRAIT_SRC } from '../../lib/profile-portrait';
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import '../organizations/edunivora/edunivora.css';
import { localizedAlternates } from '../../lib/seo';

export function generateEduNivoraMetadata(locale: 'ar' | 'en'): Metadata {
  return locale === 'en'
    ? {
        title: 'EduNivora | Education & Technology',
        description: 'EduNivora is a collaborative education and technology initiative building digital products and institutional solutions.',
        alternates: localizedAlternates('/edunivora', 'en'),
        openGraph: { title: 'EduNivora | Education & Technology', description: 'Building thoughtful digital solutions for education and institutions.' },
      }
    : {
        title: 'EduNivora | التعليم والتقنية',
        description: 'EduNivora مبادرة مؤسسية مشتركة في التعليم والتقنية، تعمل على تطوير منتجات رقمية وحلول مؤسسية.',
        alternates: localizedAlternates('/edunivora', 'ar'),
        openGraph: { title: 'EduNivora | التعليم والتقنية', description: 'حلول رقمية مدروسة للتعليم والمؤسسات.' },
      };
}

const products = [
  {
    id: '01',
    name: 'AcademicOS',
    kind: 'ACADEMIC PRODUCTIVITY',
    ar: 'منصة إنتاجية أكاديمية تساعد على تنظيم التجربة الدراسية والأعمال الأكاديمية.',
    en: 'An academic productivity platform designed to support the organization of study and academic workflows.',
    repo: 'https://github.com/EduNivora/AcademicOS',
    mark: 'AOS',
    className: 'academic',
  },
  {
    id: '02',
    name: 'Al-Manar College Portal',
    kind: 'INSTITUTIONAL WEB PORTAL',
    ar: 'بوابة ويب مؤسسية مخصصة لكلية المنار، بهوية ونطاق عمل مستقلين.',
    en: 'An institutional web portal dedicated to Al-Manar College, with its own defined scope and identity.',
    repo: 'https://github.com/EduNivora/almanar-college-portal',
    mark: 'MP',
    className: 'portal',
  },
  {
    id: '03',
    name: 'Yemen Universities Student System',
    kind: 'STUDENT INFORMATION SYSTEM',
    ar: 'نظام لإدارة معلومات الطلاب والجداول والصلاحيات والإشعارات ضمن نطاقه الحالي.',
    en: 'A student information system covering student records, schedules, permissions and notifications within its current scope.',
    repo: 'https://github.com/EduNivora/yemen-universities-student-system',
    mark: 'YU',
    className: 'universities',
  },
];

export default function EduNivoraPageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const t = (ar: string, english: string) => (en ? english : ar);

  return (
    <main id="main" className="edunivora-page" dir={en ? 'ltr' : 'rtl'}>
      <div className="edunivora-shell">
        <div className="edunivora-overline">
          <span>EDUNIVORA</span>
          <i />
          {t('ملف المؤسسة', 'INSTITUTIONAL PROFILE')}
          <span className="overline-year">EST. DIGITAL INITIATIVE</span>
        </div>
        <section className="identity-frame" aria-labelledby="edunivora-title">
          <div className="identity-corner corner-tl" />
          <div className="identity-corner corner-tr" />
          <div className="identity-corner corner-bl" />
          <div className="identity-corner corner-br" />
          <div className="identity-emblem" aria-hidden="true">
            <span>E</span>
            <b>N</b>
            <small>EDU · TECH</small>
          </div>
          <p className="identity-kicker">EDUCATION <span>×</span> TECHNOLOGY</p>
          <h1 id="edunivora-title">EduNivora</h1>
          <p className="identity-tagline">{t('نبني حلولًا رقمية تُثري التعليم وتدعم تطور المؤسسات.', 'Building digital solutions that enrich education and advance institutions.')}</p>
          <div className="identity-rule"><span /><b>INSTITUTIONAL IDENTITY</b><span /></div>
          <p className="identity-note">{t('مبادرة مشتركة في التعليم والتقنية', 'A collaborative education & technology initiative')}</p>
        </section>
        <section className="founder-bridge" aria-label={t('المؤسسون', 'Founders')}>
          <div className="bridge-caption">{t('قيادة التأسيس', 'FOUNDING LEADERSHIP')}</div>
          <svg className="founder-arrows" viewBox="0 0 900 116" role="img" aria-label={t('سهمان يربطان هوية المؤسسة بالمؤسسين', 'Two branches connect the institutional identity to its founders')}>
            <path d="M450 0 V28 H225 V91 M450 28 H675 V91" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M216 81 L225 94 L234 81 M666 81 L675 94 L684 81" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="450" cy="28" r="4" fill="currentColor" />
            <circle cx="225" cy="28" r="3" fill="currentColor" />
            <circle cx="675" cy="28" r="3" fill="currentColor" />
          </svg>
          <div className="founders-frame">
            <div className="founders-heading"><span>01 / 02</span><h2>{t('المؤسسون', 'The Founders')}</h2><span>{t('شراكة تأسيسية', 'FOUNDING PARTNERSHIP')}</span></div>
            <div className="founders-pair">
              <article className="founder-profile">
                <div className="founder-photo-wrap">
                  <img src="https://raw.githubusercontent.com/arfat-alkamly/arfat-alkamly-portfolio/portfolio/public/images/arfat-alkamali.jpg" alt={t('الصورة الشخصية لعرفات الكاملي', 'Portrait of Arfat Alkamali')} width={240} height={240} loading="lazy" />
                  <span className="photo-index">01</span>
                </div>
                <div className="founder-copy">
                  <span className="founder-role">CO-FOUNDER</span>
                  <h3>Arfat Alkamali</h3>
                  <p>{t('عرفات عبدالله حسين الكاملي', 'Arfat Abdullah Hussein Alkamli')}</p>
                  <a href="https://github.com/arfat-alkamly" target="_blank" rel="noreferrer">GITHUB ↗</a>
                </div>
              </article>
              <div className="founder-divider" aria-hidden="true"><span>×</span></div>
              <article className="founder-profile">
                <div className="founder-photo-wrap">
                  <img src={OFFICIAL_PORTRAIT_SRC} alt={t('الصورة الشخصية لمحمد غالب العصيمي', 'Portrait of Mohammed Ghaleb Alaosimi')} width={240} height={240} loading="lazy" />
                  <span className="photo-index">02</span>
                </div>
                <div className="founder-copy">
                  <span className="founder-role">CO-FOUNDER</span>
                  <h3>Mohammed Ghaleb Alaosimi</h3>
                  <p>{t('محمد غالب العصيمي', 'Mohammed Ghaleb Alaosimi')}</p>
                  <a href="https://github.com/mghalaosimi-web" target="_blank" rel="noreferrer">GITHUB ↗</a>
                </div>
              </article>
            </div>
            <div className="founders-equality">{t('شراكة تأسيسية متساوية', 'EQUAL FOUNDING PARTNERSHIP')}</div>
          </div>
        </section>
        <section className="institution-section about-institution" id="about">
          <div className="section-index">02 <span> / </span> INSTITUTIONAL OVERVIEW</div>
          <div className="section-title-row"><div><p className="section-kicker">{t('من نحن', 'WHO WE ARE')}</p><h2>{t('رؤية تقنية تنطلق من احتياجات التعليم', 'Technology shaped around the needs of education')}</h2></div><span className="section-side-mark">EN / 02</span></div>
          <p className="institution-lead">{t('EduNivora مبادرة مشتركة تجمع بين التعليم والتقنية، وتركّز على بناء منتجات رقمية وحلول مؤسسية تعالج احتياجات عملية بوضوح واهتمام بالتجربة والجودة.', 'EduNivora is a collaborative education and technology initiative focused on building digital products and institutional solutions around practical needs, with attention to experience and quality.')}</p>
          <div className="principle-strip">
            <div><b>01</b><strong>{t('فهم الاحتياج', 'Understand')}</strong><span>{t('الانطلاق من مشكلة واقعية', 'Start with a real need')}</span></div>
            <div><b>02</b><strong>{t('هندسة الحل', 'Engineer')}</strong><span>{t('تصميم حلول قابلة للتطوير', 'Build with room to evolve')}</span></div>
            <div><b>03</b><strong>{t('تحسين مستمر', 'Improve')}</strong><span>{t('التطوير بناءً على التحقق', 'Iterate with evidence')}</span></div>
          </div>
        </section>
        <section className="institution-section products-section" id="products">
          <div className="section-index">03 <span> / </span> PRODUCTS & SOLUTIONS</div>
          <div className="section-title-row"><div><p className="section-kicker">{t('المنتجات والحلول', 'OUR WORK')}</p><h2>{t('منتجات رقمية ضمن رؤية واحدة', 'Distinct products. One shared direction.')}</h2><p className="section-intro">{t('ثلاثة مستودعات أساسية ضمن مساحة العمل المؤسسية، لكل منتج نطاقه الخاص.', 'Three core repositories within the organization, each with its own defined scope.')}</p></div><span className="section-side-mark">03 / 03</span></div>
          <div className="product-list">
            {products.map((product) => (
              <article className={`product-card ${product.className}`} key={product.id}>
                <div className="product-art">
                  <div className="product-art-grid" />
                  <span className="product-art-index">{product.id}</span>
                  <div className="product-monogram">{product.mark}</div>
                  <span className="product-art-caption">EDUNIVORA / DIGITAL SYSTEMS</span>
                </div>
                <div className="product-info">
                  <span className="product-kind">{product.kind}</span>
                  <h3>{product.name}</h3>
                  <p>{en ? product.en : product.ar}</p>
                  <div className="product-meta">
                    <span>{t('مستودع رسمي', 'OFFICIAL REPOSITORY')}</span>
                    <Link href={product.repo} target="_blank" rel="noreferrer">{t('استعراض المستودع', 'VIEW REPOSITORY')} <b>↗</b></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="institution-section approach-section" id="approach">
          <div className="section-index">04 <span> / </span> ENGINEERING APPROACH</div>
          <div className="section-title-row"><div><p className="section-kicker">{t('منهجية العمل', 'OUR APPROACH')}</p><h2>{t('الجدية في التفاصيل قبل الوعود', 'Substance before claims')}</h2></div><span className="section-side-mark">04 / 04</span></div>
          <div className="approach-grid">
            <article><span>01</span><h3>{t('وضوح النطاق', 'Defined scope')}</h3><p>{t('تحديد ما يقدمه كل منتج وما لا يزال ضمن التطوير.', 'Making current capabilities and future work clearly distinguishable.')}</p></article>
            <article><span>02</span><h3>{t('جودة هندسية', 'Engineering quality')}</h3><p>{t('الاهتمام ببنية قابلة للصيانة، وتجربة استخدام متماسكة، وتوثيق مناسب.', 'Prioritizing maintainability, coherent user experience and useful documentation.')}</p></article>
            <article><span>03</span><h3>{t('تطوير مسؤول', 'Responsible delivery')}</h3><p>{t('عرض الإنجازات بناءً على ما يمكن التحقق منه، دون مبالغة تسويقية.', 'Presenting work through verifiable progress rather than inflated claims.')}</p></article>
          </div>
        </section>
        <section className="institution-section technology-section" id="technology">
          <div className="section-index">05 <span> / </span> TECHNOLOGY & GITHUB</div>
          <div className="technology-panel">
            <div>
              <p className="section-kicker">{t('الهندسة والتطوير', 'ENGINEERING & DEVELOPMENT')}</p>
              <h2>{t('مساحة تطوير موحدة، ومنتجات مستقلة', 'A shared engineering space. Independent products.')}</h2>
              <p>{t('تُدار المنتجات عبر مستودعات منفصلة تحت منظمة EduNivora، بما يحافظ على وضوح الملكية التقنية ونطاق كل منتج.', 'Products are maintained in separate repositories under the EduNivora organization, keeping technical ownership and product scope clear.')}</p>
            </div>
            <a href="https://github.com/EduNivora" target="_blank" rel="noreferrer" className="github-cta"><span>GITHUB ORGANIZATION</span><b>EduNivora ↗</b></a>
          </div>
        </section>
        <section className="institution-section official-section" id="official">
          <div className="official-lockup"><span className="official-symbol">EN</span><div><b>EduNivora</b><small>EDUCATION × TECHNOLOGY</small></div></div>
          <div className="official-copy"><h2>{t('نحو حلول رقمية أكثر فائدة', 'Toward more meaningful digital solutions')}</h2><p>{t('تابعوا أعمال المؤسسة ومستودعاتها الرسمية عبر GitHub.', 'Explore the organization and its official repositories on GitHub.')}</p></div>
          <a href="https://github.com/EduNivora" target="_blank" rel="noreferrer" className="official-link">{t('الحضور الرسمي', 'OFFICIAL PRESENCE')} <b>↗</b></a>
        </section>
        <footer className="edunivora-footer">
          <span>EDUNIVORA · EDUCATION × TECHNOLOGY</span>
          <span>{t('ملف تعريفي مؤسسي', 'INSTITUTIONAL PROFILE')}</span>
          <a href={en ? '/language/ar?next=/edunivora' : '/language/en?next=/edunivora'}>{en ? 'العربية' : 'ENGLISH'} ↗</a>
        </footer>
      </div>
    </main>
  );
}
