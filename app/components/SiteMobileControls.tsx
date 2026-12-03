'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Award,
  BookOpen,
  FolderKanban,
  Home,
  MoreHorizontal,
  Moon,
  Sun,
} from 'lucide-react';

type Theme = 'dark' | 'light';

export default function SiteMobileControls({ isEn }: { isEn: boolean }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [theme, setTheme] = useState<Theme>('dark');
  const [moreOpen, setMoreOpen] = useState(false);
  const previousPath = useRef(pathname);
  const hasInternalHistory = useRef(false);

  const isEnglishPath = pathname === '/en' || pathname.startsWith('/en/');
  const localePrefix = isEnglishPath ? '/en' : '';
  const normalizedPath = isEnglishPath && pathname.startsWith('/en/')
    ? pathname.slice(3)
    : pathname === '/en' ? '/' : pathname;
  const isHome = normalizedPath === '/';

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem('mghal-theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        setTheme(storedTheme);
        document.documentElement.setAttribute('data-mghal-theme', storedTheme);
      }
    } catch {
      // Storage may be disabled; the server-rendered dark theme remains usable.
    }
  }, []);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      hasInternalHistory.current = true;
      previousPath.current = pathname;
    }
    setMoreOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-mghal-theme', nextTheme);
    try {
      window.localStorage.setItem('mghal-theme', nextTheme);
    } catch {
      // The selected theme remains active for this page even if persistence is unavailable.
    }
  };

  const goBack = () => {
    let sameOriginReferrer = false;
    try {
      sameOriginReferrer = Boolean(
        document.referrer && new URL(document.referrer).origin === window.location.origin,
      );
    } catch {
      sameOriginReferrer = false;
    }

    if (hasInternalHistory.current || (window.history.length > 1 && sameOriginReferrer)) {
      router.back();
      return;
    }

    const segments = normalizedPath.split('/').filter(Boolean);
    const parentPath = segments.length > 1
      ? `/${segments.slice(0, -1).join('/')}`
      : '/';
    router.push(parentPath === '/' ? (localePrefix || '/') : `${localePrefix}${parentPath}`);
  };

  const primaryItems = [
    { href: localePrefix || '/', label: isEn ? 'Home' : 'الرئيسية', icon: Home, active: isHome },
    {
      href: `${localePrefix}/photos`,
      label: isEn ? 'Stories' : 'اليوميات/الصور',
      icon: BookOpen,
      active: normalizedPath === '/photos' || normalizedPath.startsWith('/photos/'),
    },
    {
      href: `${localePrefix}/projects`,
      label: isEn ? 'Projects' : 'المشاريع',
      icon: FolderKanban,
      active: normalizedPath === '/projects' || normalizedPath.startsWith('/projects/'),
    },
    {
      href: `${localePrefix}/credentials`,
      label: isEn ? 'Credentials' : 'الشهادات',
      icon: Award,
      active: normalizedPath === '/credentials' || normalizedPath.startsWith('/credentials/'),
    },
  ];

  const moreItems = [
    { href: `${localePrefix}/about`, label: isEn ? 'About' : 'نبذة عني' },
    { href: `${localePrefix}/skills`, label: isEn ? 'Skills' : 'المهارات' },
    { href: `${localePrefix}/labs`, label: isEn ? 'Labs' : 'المعامل' },
    { href: `${localePrefix}/research`, label: isEn ? 'Research' : 'الأبحاث' },
    { href: `${localePrefix}/contact`, label: isEn ? 'Contact' : 'التواصل' },
  ];

  const themeToggle = (
    <>
      {theme === 'dark'
        ? <Sun aria-hidden="true" size={18} />
        : <Moon aria-hidden="true" size={18} />}
      <span>
        {theme === 'dark'
          ? (isEn ? 'Light appearance' : 'الوضع الفاتح')
          : (isEn ? 'Dark appearance' : 'الوضع الداكن')}
      </span>
    </>
  );

  return (
    <>
    <div className="mghal-mobile-controls">
      {!isHome && (
        <button
          className="mghal-mobile-back"
          type="button"
          onClick={goBack}
          aria-label={isEn ? 'Go back' : 'رجوع'}
        >
          <ArrowLeft aria-hidden="true" size={18} />
          <span>{isEn ? 'Back' : 'رجوع'}</span>
        </button>
      )}

      <nav className="mghal-mobile-nav" aria-label={isEn ? 'Mobile navigation' : 'التنقل للجوال'}>
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              className="mghal-mobile-nav-item"
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
            >
              <Icon aria-hidden="true" size={19} strokeWidth={1.9} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          className="mghal-mobile-nav-item"
          type="button"
          aria-expanded={moreOpen}
          aria-controls="mghal-mobile-more"
          onClick={() => setMoreOpen((open) => !open)}
        >
          <MoreHorizontal aria-hidden="true" size={19} strokeWidth={1.9} />
          <span>{isEn ? 'More' : 'المزيد'}</span>
        </button>

        {moreOpen && (
          <div className="mghal-mobile-more" id="mghal-mobile-more">
            <nav aria-label={isEn ? 'More pages' : 'صفحات إضافية'}>
              {moreItems.map((item) => (
                <Link key={item.href} href={item.href}>{item.label}</Link>
              ))}
            </nav>
            <button
              className="mghal-mobile-theme"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark'
                ? (isEn ? 'Switch to light theme' : 'التبديل إلى الوضع الفاتح')
                : (isEn ? 'Switch to dark theme' : 'التبديل إلى الوضع الداكن')}
            >
              {themeToggle}
            </button>
          </div>
        )}
      </nav>
    </div>
    <button
      className="mghal-desktop-theme"
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark'
        ? (isEn ? 'Switch to light theme' : 'التبديل إلى الوضع الفاتح')
        : (isEn ? 'Switch to dark theme' : 'التبديل إلى الوضع الداكن')}
    >
      {themeToggle}
    </button>
    </>
  );
}
