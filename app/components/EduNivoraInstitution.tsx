/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Building2 } from 'lucide-react';

type Locale = 'ar' | 'en';

export default function EduNivoraInstitution({ locale = 'ar' }: { locale?: Locale }) {
  const isEn = locale === 'en';
  const Arrow = isEn ? ArrowUpRight : ArrowUpLeft;
  return (
    <section className="edunivora-home" dir={isEn ? 'ltr' : 'rtl'} aria-labelledby={isEn ? 'edunivora-home-title-en' : 'edunivora-home-title-ar'}>
      <div className="edunivora-home-top"><span>JOINT INSTITUTION / EDUCATION × TECHNOLOGY</span><Building2 size={18} aria-hidden="true"/></div>
      <div className="edunivora-home-grid">
        <div className="edunivora-home-copy">
          <span className="edunivora-home-kicker">CO-FOUNDED INSTITUTION</span>
          <h2 id={isEn ? 'edunivora-home-title-en' : 'edunivora-home-title-ar'}>EduNivora <em>{isEn ? 'Education & Technology' : 'للتعليم والتقنية'}</em></h2>
          <p>{isEn
            ? 'An independent joint initiative co-founded by Arfat Alkamali and Mohammed Ghaleb Alaosimi, focused on digital products and institutional solutions for education and technology.'
            : 'مبادرة مستقلة مشتركة أسسها عرفات الكاملي ومحمد غالب العصيمي، وتركّز على المنتجات الرقمية والحلول المؤسسية في التعليم والتقنية.'}</p>
          <div className="edunivora-home-founders">
            <div><img src="https://raw.githubusercontent.com/arfat-alkamly/arfat-alkamly-portfolio/portfolio/public/images/arfat-alkamali.jpg" alt="Arfat Alkamali" width={48} height={48} loading="lazy"/><span><b>Arfat Alkamali</b><small>CO-FOUNDER</small></span></div>
            <i aria-hidden="true">×</i>
            <div><img src="https://raw.githubusercontent.com/arfat-alkamly/arfat-alkamly-portfolio/portfolio/public/images/mohammad-ghaleb-alaosimi.png" alt="Mohammed Ghaleb Alaosimi" width={48} height={48} loading="lazy"/><span><b>Mohammed Ghaleb Alaosimi</b><small>CO-FOUNDER</small></span></div>
          </div>
          <div className="edunivora-home-actions">
            <Link href={isEn ? '/en/organizations/edunivora' : '/organizations/edunivora'}>{isEn ? 'Explore institutional profile' : 'استكشف الملف المؤسسي'} <Arrow size={16}/></Link>
            <a href="https://github.com/EduNivora" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="edunivora-home-mark" aria-hidden="true"><span>EN</span><small>EDUCATION<br/>×<br/>TECHNOLOGY</small></div>
      </div>
    </section>
  );
}
