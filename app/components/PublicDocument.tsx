import { OFFICIAL_PORTRAIT_SRC } from '../../lib/profile-portrait';
import type { Metadata } from 'next';
import Script from 'next/script';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../globals.css';
import '../mghal-portfolio.css';
import '../certificates/certificate-ui.css';
import '../site-experience-v1.css';
import '../ecosystem-redesign.css';
import '../accessibility-contrast-fixes.css';
import SiteHeader from './SiteHeader';
import SiteExperience from './SiteExperience';
import MobileBottomNav from './MobileBottomNav';
import { siteJsonLd } from '../../lib/structured-data';

const faviconIcon = '/favicon.png';
const profilePortrait = OFFICIAL_PORTRAIT_SRC;

export function buildRootMetadata(locale: 'ar' | 'en'): Metadata {
  const isEn = locale === 'en';
  const titleDefault = isEn
    ? 'M.GH.AL | Mohammed Ghaleb Alaosimi'
    : 'محمد غالب ناصر العصيمي | M.GH.AL';
  const description = isEn
    ? 'The official profile of Mohammed Ghaleb Alaosimi (محمد غالب ناصر العصيمي), professionally known as M.GH.AL — Full-Stack Developer | Software Engineer | IT Student.'
    : 'الموقع الرسمي لمحمد غالب ناصر العصيمي (Mohammed Ghaleb Alaosimi)، المعروف مهنياً باسم M.GH.AL — Full-Stack Developer | Software Engineer | IT Student.';
  const ogTitle = isEn
    ? 'Mohammed Ghaleb Alaosimi | M.GH.AL'
    : 'محمد غالب ناصر العصيمي | M.GH.AL';
  const ogDescription = isEn
    ? 'Official professional profile of Mohammed Ghaleb Alaosimi — Full-Stack Developer | Software Engineer | IT Student.'
    : 'الملف الشخصي الرسمي لمحمد غالب ناصر العصيمي — Full-Stack Developer | Software Engineer | IT Student';

  return {
    metadataBase: new URL('https://mghalaosimi-web.vercel.app'),
    title: { default: titleDefault, template: '%s | M.GH.AL' },
    description,
    applicationName: 'M.GH.AL',
    manifest: '/manifest.json',
    icons: {
      icon: [{ url: faviconIcon, type: 'image/png' }],
      shortcut: [{ url: faviconIcon, type: 'image/png' }],
      apple: [{ url: faviconIcon, type: 'image/png' }],
    },
    keywords: [
      'محمد غالب ناصر العصيمي',
      'محمد غالب العصيمي',
      'محمد العصيمي',
      'Mohammed Ghaleb Alaosimi',
      'Mohammed Alaosimi',
      'M.GH.AL',
      'M.GH.AL Technology Ecosystem',
      'Full-Stack Developer',
      'Software Engineer',
      'IT Student',
      'Information Technology',
      'مطور ويب متكامل',
      'مهندس برمجيات',
      'طالب تقنية معلومات',
      'هندسة البرمجيات',
      'تطوير الويب',
      'قواعد البيانات',
      'Software Architecture',
      'Database Engineering',
      'Next.js',
      'TypeScript',
      'React',
      'Node.js',
      'PostgreSQL',
      'Flutter',
      'OpenJS JSNAD',
      'Cisco Networking Academy',
      'WAYNAH',
      'EduNivora',
      'Al-Manar College',
      'كلية المنار',
      'M.GH.AL Business Systems',
      'M.GH.AL Education & Technology',
      'Yemen',
      'اليمن',
    ],
    authors: [{ name: 'Mohammed Ghaleb Alaosimi', url: 'https://mghalaosimi-web.vercel.app' }],
    alternates: { canonical: isEn ? '/en' : '/' },
    openGraph: {
      type: 'profile',
      locale: isEn ? 'en_US' : 'ar_YE',
      url: isEn ? 'https://mghalaosimi-web.vercel.app/en' : 'https://mghalaosimi-web.vercel.app',
      siteName: 'M.GH.AL',
      title: ogTitle,
      description: ogDescription,
      images: [{ url: profilePortrait, alt: isEn ? 'Official portrait of Mohammed Ghaleb Alaosimi — M.GH.AL' : 'الصورة الشخصية الحقيقية لمحمد غالب ناصر العصيمي — M.GH.AL' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [profilePortrait],
    },
    robots: { index: true, follow: true },
  };
}

export default function PublicDocument({
  locale,
  children,
}: {
  locale: 'ar' | 'en';
  children: React.ReactNode;
}) {
  const isEn = locale === 'en';
  const prefix = isEn ? '/en' : '';
  const homeHref = isEn ? '/en' : '/';
  const structuredData = JSON.stringify(siteJsonLd(locale)).replace(/</g, '\\u003c');

  return (
    <html lang={locale} dir={isEn ? 'ltr' : 'rtl'} data-mghal-theme="dark" suppressHydrationWarning>
      <Script src="/assets/theme-bootstrap.js" strategy="beforeInteractive" />
      <head>
        <link rel="stylesheet" href="/assets/design-tokens.css" />
        <link rel="stylesheet" href="/assets/social-engagement.css" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      </head>
      <body>
        <a className="skip-link" href="#main">{isEn ? 'Skip to content' : 'تجاوز إلى المحتوى'}</a>
        <SiteExperience />
        <SiteHeader isEn={isEn} />
        <div className="mghal-page-content pb-20 md:pb-0">{children}</div>
        <div id="mghal-engagement-slot" suppressHydrationWarning />
        <footer className="mghal-footer">
          <a className="mghal-logo" href={homeHref}>M.GH.AL<span>.</span></a>
          <p>© {new Date().getFullYear()} Mohammed Ghaleb Alaosimi · {isEn ? 'All rights reserved' : 'جميع الحقوق محفوظة'}</p>
          <nav className="mghal-footer-nav" aria-label={isEn ? 'Footer navigation' : 'روابط التذييل'}>
            <a href={`${prefix}/about`}>{isEn ? 'About' : 'نبذة عني'}</a>
            <a href={`${prefix}/cv`}>{isEn ? 'CV' : 'السيرة الذاتية'}</a>
            <a href={`${prefix}/skills`}>{isEn ? 'Skills' : 'المهارات'}</a>
            <a href={`${prefix}/projects`}>{isEn ? 'Projects' : 'المشاريع'}</a>
            <a href={`${prefix}/organizations`}>{isEn ? 'Organizations' : 'المنظمات'}</a>
            <a href={`${prefix}/institutions`}>{isEn ? 'Educational Institutions' : 'المؤسسات التعليمية'}</a>
            <a href={`${prefix}/edunivora`}>EduNivora</a>
            <a href={`${prefix}/academic`}>{isEn ? 'Academic' : 'المسار الأكاديمي'}</a>
            <a href={`${prefix}/labs`}>{isEn ? 'Labs' : 'المعامل'}</a>
            <a href={`${prefix}/research`}>{isEn ? 'Research' : 'الأبحاث'}</a>
            <a href={`${prefix}/timeline`}>{isEn ? 'Timeline' : 'الموجز الزمني'}</a>
            <a href={`${prefix}/posts`}>{isEn ? 'Posts' : 'المنشورات'}</a>
            <a href={`${prefix}/photos`}>{isEn ? 'Photo Gallery' : 'معرض الصور'}</a>
            <a href={`${prefix}/diaries`}>{isEn ? 'Daily Diaries' : 'اليوميات'}</a>
            <a href={`${prefix}/credentials`}>{isEn ? 'Credentials' : 'الشهادات'}</a>
            <a href={`${prefix}/surveys`}>{isEn ? 'Surveys' : 'الاستطلاعات'}</a>
            <a href={`${prefix}/contact`}>{isEn ? 'Contact' : 'التواصل'}</a>
          </nav>
          <div>
            <a href="https://github.com/mghalaosimi-web" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer">ORCID</a>
            <a href="https://www.linkedin.com/in/mohammed-alaosimi-038155443/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:m.gh.alaosimi@gmail.com">Email</a>
            <a href="https://github.com/M-GH-AL-Business-Systems" target="_blank" rel="noopener noreferrer">{isEn ? 'M.GH.AL Business Systems' : 'M.GH.AL للأنظمة التجارية'}</a>
            <a href="https://github.com/Alosimi-Education-Technology" target="_blank" rel="noopener noreferrer">{isEn ? 'M.GH.AL Education & Technology' : 'M.GH.AL للتعليم والتقنية'}</a>
          </div>
        </footer>
        <MobileBottomNav isEn={isEn} />
        {process.env.VERCEL === '1' ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
