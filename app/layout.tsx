import {canonicalIdentity} from '../lib/identity';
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

const profilePortrait=canonicalIdentity.portrait;

export const metadata: Metadata = {
  metadataBase: new URL(canonicalIdentity.website),
  title: { default: `${canonicalIdentity.names.ar} | M.GH.AL`, template: '%s | M.GH.AL' },
  description: `الموقع الرسمي لـ${canonicalIdentity.names.ar} (${canonicalIdentity.names.en})، المعروف مهنياً باسم M.GH.AL — ${canonicalIdentity.role}.`,
  applicationName: 'M.GH.AL',
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: profilePortrait, type: 'image/png' }],
    shortcut: [{ url: profilePortrait, type: 'image/png' }],
    apple: [{ url: profilePortrait, type: 'image/png' }],
  },
  keywords: [...canonicalIdentity.alternateNames,canonicalIdentity.role,'Information Technology','Yemen'],
  authors: [{ name: canonicalIdentity.names.en, url: canonicalIdentity.website }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'ar_YE',
    url: 'https://mghalaosimi-web.vercel.app',
    siteName: 'M.GH.AL',
    title: `${canonicalIdentity.names.ar} | M.GH.AL`,
    description: canonicalIdentity.descriptions.ar,
    images: [{url:profilePortrait,alt:`الصورة الشخصية الحقيقية لـ${canonicalIdentity.names.ar} — M.GH.AL`}]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${canonicalIdentity.names.ar} | M.GH.AL`,
    description: canonicalIdentity.descriptions.ar,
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
          <a className="mghal-logo" href="/">M.GH.AL<span>.</span></a>
          <p>© {new Date().getFullYear()} Mohammed Ghaleb Alaosimi · {isEn?'All rights reserved':'جميع الحقوق محفوظة'}</p>
          <nav className="mghal-footer-nav">
            <a href="/about">{isEn?'About':'نبذة عني'}</a>
            <a href="/skills">{isEn?'Skills':'المهارات'}</a>
            <a href="/projects">{isEn?'Projects':'المشاريع'}</a>
            <a href="/organizations">{isEn?'Organizations':'المنظمات'}</a>
            <a href="/labs">{isEn?'Labs':'المعامل'}</a>
            <a href="/research">{isEn?'Research':'الأبحاث'}</a>
            <a href={isEn?'/en/photos':'/photos'}>{isEn?'Photo Gallery':'معرض الصور'}</a>
            <a href={isEn?'/en/diaries':'/diaries'}>{isEn?'Daily Diaries':'اليوميات'}</a>
            <a href="/credentials">{isEn?'Credentials':'الشهادات'}</a>
            <a href="/contact">{isEn?'Contact':'التواصل'}</a>
          </nav>
          <div>
            <a href={canonicalIdentity.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={canonicalIdentity.links.orcid} target="_blank" rel="noopener noreferrer">ORCID</a>
            <a href={canonicalIdentity.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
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
