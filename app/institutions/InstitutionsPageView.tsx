import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, ExternalLink, GraduationCap } from 'lucide-react';
import './institutions.css';
import { localizedAlternates } from '../../lib/seo';

export function generateInstitutionsMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Educational Institutions' : 'المؤسسات التعليمية';
  const description = en
    ? 'Educational directory featuring independent initiatives such as EduNivora, Endlover, Al-Manar College for Science and Technology, and professional learning providers.'
    : 'دليل تعليمي يعرض المبادرات المستقلة مثل EduNivora وEndlover، وكلية المنار ومزودي التعلم والشهادات، مع توضيح طبيعة كل جهة.';
  const url = en ? '/en/institutions' : '/institutions';
  return {
    title,
    description,
    alternates: localizedAlternates('/institutions', locale),
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      siteName: 'M.GH.AL',
      images: [{ url: '/assets/og-image.svg', alt: 'M.GH.AL educational institutions' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/assets/og-image.svg'] },
  };
}

export default function InstitutionsPageView({ locale }: { locale: 'ar' | 'en' }) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const t = (ar: string, english: string) => (en ? english : ar);
  const BackArrow = en ? ArrowUpLeft : ArrowUpRight;

  return (
    <main id="main" className="mghal-institution-profile" dir={en ? 'ltr' : 'rtl'}>
      <div className="mghal-ip-shell">
        <div className="mghal-ip-breadcrumb">
          <Link href={en ? '/en' : '/'}>{t('الرئيسية', 'Home')}</Link>
          <span>/</span>
          <span>{t('المؤسسات التعليمية', 'Educational Institutions')}</span>
        </div>
        <header className="mghal-ip-hero">
          <div className="mghal-ip-mark">
            <GraduationCap size={42} />
            <span>MCST</span>
            <small>AL-MANAR COLLEGE</small>
          </div>
          <div className="mghal-ip-hero-copy">
            <span className="mghal-ip-kicker">M.GH.AL / INSTITUTIONAL DIRECTORY</span>
            <h1>{t('المؤسسات التعليمية', 'Educational Institutions')}</h1>
            <p>{t('دليل مستقل يوضح الجهات التعليمية والمبادرات وعلاقاتها دون دمج هوياتها', 'A directory of educational institutions and initiatives, preserving each entity’s independent identity')}</p>
          </div>
        </header>
        <section className="mghal-ip-section" id="endlover">
          <span className="mghal-ip-index">01 / {t('منظمة ومبادرة مشتركة مستقلة', 'INDEPENDENT JOINT ORGANIZATION & INITIATIVE')}</span>
          <h2>Endlover — {t('منظمة', 'Organization')}</h2>
          <p>
            {t(
              'Endlover منظمة ومبادرة مشتركة بين محمد غالب العصيمي وعرفات الكاملي. تُعرض هنا بصفتها كيانًا تعاونيًا مستقلاً، مع الحفاظ على هويتها المشتركة وعدم إدراجها ضمن المنظمات التقنية أو فروع منظومة M.GH.AL.',
              'Endlover is a joint organization and initiative between Mohammed Ghaleb Alaosimi and Arfat Alkamali. It is presented in this directory as an independent collaborative organization, preserving its shared identity and keeping it separate from the technology organizations directory and M.GH.AL branches.',
            )}
          </p>
        </section>
        <section className="mghal-ip-section mghal-ip-independent" id="edunivora">
          <span className="mghal-ip-index">02 / {t('مبادرة تعليمية وتقنية مستقلة', 'INDEPENDENT EDUCATION & TECHNOLOGY INITIATIVE')}</span>
          <h2>EduNivora</h2>
          <p>
            {t(
              'EduNivora مبادرة مشتركة في التعليم والتقنية، لها هوية ومساحة تطوير مستقلة، ولا تُعد فرعًا من فروع M.GH.AL أو جزءًا من دليل المنظمات التقنية.',
              'EduNivora is a collaborative education and technology initiative with its own identity and development space. It is not an M.GH.AL branch and is not part of the technology organizations directory.',
            )}
          </p>
          <div className="mghal-ip-links">
            <Link href={`${prefix}/edunivora`}>{t('عرض الملف المؤسسي الكامل', 'View full institutional profile')} <BackArrow size={16} /></Link>
            <a href="https://github.com/EduNivora" target="_blank" rel="noopener noreferrer">{t('منظمة EduNivora على GitHub', 'EduNivora on GitHub')} <ExternalLink size={16} /></a>
          </div>
        </section>
        <section className="mghal-ip-section" id="al-manar">
          <span className="mghal-ip-index">03 / {t('نبذة مؤسسية', 'INSTITUTIONAL OVERVIEW')}</span>
          <h2>{t('مؤسسة تعليمية في محافظة حجة', 'An educational institution in Hajjah')}</h2>
          <p>
            {t(
              'كلية المنار الجامعية للعلوم والتكنولوجيا مؤسسة تعليم عالٍ في اليمن، وأدرس فيها تخصص تقنية المعلومات ضمن مسيرتي الأكاديمية.',
              'Al-Manar University College for Science and Technology is a higher-education institution in Yemen. I study Information Technology there as part of my academic journey.',
            )}
          </p>
        </section>
        <section className="mghal-ip-facts">
          <article><span>{t('الاسم الرسمي', 'INSTITUTION')}</span><strong>{t('كلية المنار الجامعية للعلوم والتكنولوجيا', 'Al-Manar University College for Science and Technology')}</strong></article>
          <article><span>{t('الموقع', 'LOCATION')}</span><strong>{t('حجة، اليمن', 'Hajjah, Yemen')}</strong></article>
          <article><span>{t('الارتباط الأكاديمي', 'ACADEMIC AFFILIATION')}</span><strong>{t('طالب تقنية المعلومات — محمد غالب العصيمي', 'Information Technology student — Mohammed Ghaleb Alaosimi')}</strong></article>
          <article><span>ROR IDENTIFIER</span><strong>00fnphk74</strong></article>
        </section>
        <section className="mghal-ip-links">
          <a href="https://www.facebook.com/share/p/158YT1tDRPW/" target="_blank" rel="noopener noreferrer"><span>{t('منشور الكلية — الرابط الأول', 'College post — first link')}</span><ExternalLink size={17} /></a>
          <a href="https://www.facebook.com/share/19vRcWj8LD/" target="_blank" rel="noopener noreferrer"><span>{t('توثيق نشاط أكاديمي للكلية', 'College academic activity post')}</span><ExternalLink size={17} /></a>
          <a href="https://mus.edu.ye/" target="_blank" rel="noopener noreferrer"><span>{t('الموقع الرسمي للكلية', 'Official college website')}</span><ExternalLink size={17} /></a>
          <a href="https://ror.org/00fnphk74" target="_blank" rel="noopener noreferrer"><span>Research Organization Registry (ROR)</span><ExternalLink size={17} /></a>
        </section>
        <section className="mghal-ip-section" id="learning-providers">
          <span className="mghal-ip-index">04 / {t('مزودو التعلم والشهادات', 'LEARNING & CREDENTIAL PROVIDERS')}</span>
          <h2>{t('منصات وجهات التعلم المهني', 'Professional Learning Providers')}</h2>
          <p>
            {t(
              'جهات ومنصات أستفيد من برامجها التدريبية وشهاداتها المهنية. تُعرض هنا بصفتها مزودي تعلم واعتماد، لا كليات جامعية أو جهات مانحة لدرجة أكاديمية.',
              'Organizations and platforms whose training programs and credentials contribute to my professional learning. They are listed as learning and credential providers, not as universities or degree-awarding institutions.',
            )}
          </p>
          <div className="mghal-ip-facts">
            <article><span>CISCO</span><strong>{t('سيسكو — 16 شارة تقنية موثقة ضمن سجل الاعتمادات', 'Cisco — 16 technology badges listed in the credentials record')}</strong></article>
            <article><span>EDRAAK</span><strong>{t('إدراك — 6 شهادات إتمام', 'Edraak — 6 completion certificates')}</strong></article>
            <article><span>SHIRAA</span><strong>{t('شِراع — 10 شهادات إتمام', 'Shiraa — 10 completion certificates')}</strong></article>
          </div>
          <div className="mghal-ip-links">
            <a href="https://www.cisco.com/" target="_blank" rel="noopener noreferrer"><span>{t('موقع Cisco الرسمي', 'Cisco official website')}</span><ExternalLink size={17} /></a>
            <a href="https://www.edraak.org/" target="_blank" rel="noopener noreferrer"><span>{t('منصة إدراك', 'Edraak platform')}</span><ExternalLink size={17} /></a>
          </div>
        </section>
        <footer className="mghal-ip-footer">
          <Link href={en ? '/en' : '/'}><BackArrow size={16} />{t('العودة إلى الصفحة الرئيسية', 'Back to homepage')}</Link>
          <span>M.GH.AL · INSTITUTIONS</span>
        </footer>
      </div>
    </main>
  );
}
