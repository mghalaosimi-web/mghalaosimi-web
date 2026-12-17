import type { Metadata, Viewport } from 'next';
import {cookies} from 'next/headers';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import './mghal-portfolio.css';
import './certificates/certificate-ui.css';
import './site-experience-v1.css';
import SiteHeader from './components/SiteHeader';
import SiteExperience from './components/SiteExperience';
import MobileBottomNav from './components/MobileBottomNav';
import {siteJsonLd} from '../lib/structured-data';

const profilePortrait='/profile-gallery/mghal-official-portrait-2026.png';

export const metadata: Metadata = {
  metadataBase: new URL('https://mghalaosimi-web.vercel.app'),
  title: { default: 'محمد غالب ناصر العصيمي | M.GH.AL', template: '%s | M.GH.AL' },
  description: 'الموقع الرسمي لمحمد غالب ناصر العصيمي (Mohammed Ghaleb Alaosimi)، المعروف مهنياً باسم M.GH.AL — Full-Stack Developer | Software Engineer | IT Student.',
  applicationName: 'M.GH.AL',
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: profilePortrait, type: 'image/png' }],
    shortcut: [{ url: profilePortrait, type: 'image/png' }],
    apple: [{ url: profilePortrait, type: 'image/png' }],
  },
  keywords: ['محمد غالب ناصر العصيمي','محمد غالب العصيمي','محمد العصيمي','Mohammed Ghaleb Alaosimi','Mohammed Alaosimi','M.GH.AL','Full-Stack Developer','Software Engineer','IT Student','Information Technology','Yemen'],
  authors: [{ name: 'Mohammed Ghaleb Alaosimi', url: 'https://mghalaosimi-web.vercel.app' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'ar_YE',
    url: 'https://mghalaosimi-web.vercel.app',
    siteName: 'M.GH.AL',
    title: 'محمد غالب ناصر العصيمي | M.GH.AL',
    description: 'الملف الشخصي الرسمي لمحمد غالب ناصر العصيمي — Full-Stack Developer | Software Engineer | IT Student',
    images: [{url:profilePortrait,alt:'الصورة الشخصية الحقيقية لمحمد غالب ناصر العصيمي — M.GH.AL'}]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'محمد غالب ناصر العصيمي | M.GH.AL',
    description: 'الملف الشخصي الرسمي لمحمد غالب ناصر العصيمي.',
    images: [profilePortrait],
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1220'
};

export default async function RootLayout({children}:{children:React.ReactNode}) {
  const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';
  const isEn=locale==='en';
  const localizedPath=(path:string)=>isEn?`/en${path==='/'?'':path}`:path;
  const structuredData=JSON.stringify(siteJsonLd(isEn?'en':'ar')).replace(/</g,'\\u003c');

  return (
    <html lang={locale} dir={isEn?'ltr':'rtl'} data-mghal-theme="dark">
      <head>
        <link rel="stylesheet" href="/assets/design-tokens.css"/>
        <link rel="stylesheet" href="/assets/social-engagement.css"/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData}}/>
      </head>
      <body>
        <a className="skip-link" href="#main">{isEn?'Skip to content':'تجاوز إلى المحتوى'}</a>
        <SiteExperience/>
        <SiteHeader isEn={isEn}/>
        <div className="pb-20 md:pb-0">{children}</div>
        <div id="mghal-engagement-slot" suppressHydrationWarning />
        <footer className="mghal-footer">
          <a className="mghal-logo" href={localizedPath('/')}>M.GH.AL<span>.</span></a>
          <p>© {new Date().getFullYear()} Mohammed Ghaleb Alaosimi · {isEn?'All rights reserved':'جميع الحقوق محفوظة'}</p>
          <nav className="mghal-footer-nav">
            <a href={localizedPath('/about')}>{isEn?'About':'نبذة عني'}</a>
            <a href={localizedPath('/skills')}>{isEn?'Skills':'المهارات'}</a>
            <a href={localizedPath('/projects')}>{isEn?'Projects':'المشاريع'}</a>
            <a href={localizedPath('/organizations')}>{isEn?'Organizations':'المنظمات'}</a>
            <a href={localizedPath('/labs')}>{isEn?'Labs':'المعامل'}</a>
            <a href={localizedPath('/research')}>{isEn?'Research':'الأبحاث'}</a>
            <a href={localizedPath('/photos')}>{isEn?'Photo Gallery':'معرض الصور'}</a>
            <a href={localizedPath('/diaries')}>{isEn?'Daily Diaries':'اليوميات'}</a>
            <a href={localizedPath('/credentials')}>{isEn?'Credentials':'الشهادات'}</a>
            <a href={localizedPath('/contact')}>{isEn?'Contact':'التواصل'}</a>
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
        <MobileBottomNav isEn={isEn}/>
        <SpeedInsights />
      </body>
    </html>
  );
}
