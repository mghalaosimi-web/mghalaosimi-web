'use client';
import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import styles from './SiteHeader.module.css';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import SiteSearch from './SiteSearch';

type SiteHeaderProps = { isEn: boolean };
const links = [
  { href: '/', ar: 'الرئيسية', en: 'Home' },
  { href: '/about', ar: 'نبذة عني', en: 'About' },
  { href: '/projects', ar: 'المشاريع', en: 'Projects' },
  { href: '/credentials', ar: 'الشهادات', en: 'Credentials' },
  { href: '/institutions', ar: 'المؤسسات التعليمية', en: 'Educational Institutions' },
  { href: '/organizations', ar: 'المنظمات', en: 'Organizations' },
  { href: '/edunivora', ar: 'EduNivora', en: 'EduNivora' },
  { href: '/research', ar: 'الأبحاث', en: 'Research' },
  { href: '/skills', ar: 'المهارات', en: 'Skills' },
  { href: '/labs', ar: 'المعامل', en: 'Labs' },
];
const primaryRoutes = ['/', '/about', '/projects', '/credentials', '/institutions', '/organizations', '/edunivora', '/research', '/skills', '/labs'];
const swipeLinks = links.filter((item) => primaryRoutes.includes(item.href));

export default function SiteHeader({ isEn }: SiteHeaderProps) {
  const pathname = usePathname() || '/';
  const localePathname = pathname === '/en' || pathname === '/en/'
    ? '/'
    : pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
  const router = useRouter();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('mghal:theme');
      const next = stored === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-mghal-theme', next);
      setTheme(next);
    } catch {
      document.documentElement.setAttribute('data-mghal-theme', 'dark');
    }
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-mghal-theme', next);
    setTheme(next);
    try { window.localStorage.setItem('mghal:theme', next); } catch { /* Storage may be disabled. */ }
  }

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const activeLink = document.querySelector<HTMLElement>('.mghal-primary-nav a[aria-current="page"]');
    if (!activeLink) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    activeLink.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [localePathname]);

  useEffect(() => {
    // Page swipes are limited to top-level routes; nested project/detail pages keep their context.
    const currentIndex = swipeLinks.findIndex((item) => localePathname === item.href);
    if (currentIndex < 0) return;

    let startX = 0;
    let startY = 0;
    let startedAt = 0;
    let startTarget: EventTarget | null = null;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) { startTarget = null; return; }
      const target = event.target as HTMLElement | null;
      if (!target || !target.closest('main, #main, [data-swipe-page]')) { startTarget = null; return; }
      if (target.closest('a,button,input,textarea,select,video,audio,canvas,img,dialog,[role="dialog"],[contenteditable="true"],[data-no-swipe],[data-horizontal-scroll],.mghal-primary-nav,.project-modal-backdrop,.project-modal,.portfolio-archive-filters,.portfolio-waynah-gallery')) {
        startTarget = null; return;
      }
      let ancestor: HTMLElement | null = target;
      while (ancestor && !ancestor.matches('main, #main, [data-swipe-page]')) {
        const style = window.getComputedStyle(ancestor);
        if ((style.overflowX === 'auto' || style.overflowX === 'scroll') && ancestor.scrollWidth > ancestor.clientWidth + 1) {
          startTarget = null;
          return;
        }
        ancestor = ancestor.parentElement;
      }
      const touch = event.touches[0];
      if (touch.clientX < 20 || touch.clientX > window.innerWidth - 20) { startTarget = null; return; }
      startX = touch.clientX;
      startY = touch.clientY;
      startedAt = Date.now();
      startTarget = target;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!startTarget || event.changedTouches.length !== 1) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      const elapsed = Date.now() - startedAt;
      startTarget = null;
      if (elapsed > 700 || Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 1.35) return;

      const logicalNext = isEn ? dx < 0 : dx > 0;
      const nextIndex = currentIndex + (logicalNext ? 1 : -1);
      if (nextIndex < 0 || nextIndex >= swipeLinks.length) return;
      router.push(isEn ? (swipeLinks[nextIndex].href === '/' ? '/en' : '/en' + swipeLinks[nextIndex].href) : swipeLinks[nextIndex].href);
    };

    const onTouchCancel = () => { startTarget = null; };
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('touchcancel', onTouchCancel, { passive: true });
    // Expose a deterministic hydration/readiness signal for real browser acceptance tests.
    document.documentElement.dataset.mghalPageSwipeReady = 'true';
    return () => {
      if (document.documentElement.dataset.mghalPageSwipeReady === 'true') {
        delete document.documentElement.dataset.mghalPageSwipeReady;
      }
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('touchcancel', onTouchCancel);
    };
  }, [localePathname, isEn, router]);

  const localizeHref = (href: string) => (isEn ? (href === '/' ? '/en' : '/en' + href) : href);
  const arDestination = localePathname;
  const enDestination = localePathname === '/' ? '/en' : '/en' + localePathname;

  return (
    <header className={"mghal-header " + styles.header} data-site-header data-menu-open={isMenuOpen}>
      <Link className="mghal-logo" href={localizeHref('/')} aria-label="M.GH.AL home">M.GH.AL<span>.</span></Link>
      <button type="button" className={"mghal-menu-toggle " + styles.menuToggle} aria-controls="mghal-primary-navigation" aria-expanded={isMenuOpen} aria-label={isMenuOpen ? (isEn ? "Close navigation" : "إغلاق القائمة") : (isEn ? "Open navigation" : "فتح القائمة")} onClick={() => setIsMenuOpen((open) => !open)}>{isMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}</button>
      <nav id="mghal-primary-navigation" className="mghal-primary-nav" aria-label={isEn ? 'Main navigation' : 'التنقل الرئيسي'} data-horizontal-scroll>
        {links.filter((item) => primaryRoutes.includes(item.href)).map((item) => {
          const active = localePathname === item.href || (item.href !== '/' && localePathname.startsWith(item.href + '/'));
          return <Link key={item.href} href={localizeHref(item.href)} aria-current={active ? 'page' : undefined} onClick={() => setIsMenuOpen(false)}>{isEn ? item.en : item.ar}</Link>;
        })}
      </nav>
      <div className={styles.search}><SiteSearch isEn={isEn}/></div>
      <button type="button" className={"mghal-theme-toggle " + styles.themeToggle} onClick={toggleTheme}
        aria-label={theme === 'dark' ? (isEn ? 'Switch to light mode' : 'التبديل إلى الوضع الفاتح') : (isEn ? 'Switch to dark mode' : 'التبديل إلى الوضع الداكن')}
        aria-pressed={theme === 'light'}
        title={theme === 'dark' ? (isEn ? 'Light mode' : 'الوضع الفاتح') : (isEn ? 'Dark mode' : 'الوضع الداكن')}>
        {theme === 'dark' ? <Sun size={17} aria-hidden="true"/> : <Moon size={17} aria-hidden="true"/>}
        <span>{theme === 'dark' ? (isEn ? 'Light' : 'فاتح') : (isEn ? 'Dark' : 'داكن')}</span>
      </button>
      <div className={"mghal-language " + styles.language} aria-label={isEn ? 'Language' : 'اللغة'}>
        <a href={`/language/ar?next=${encodeURIComponent(arDestination)}`} aria-current={!isEn ? 'page' : undefined} lang="ar">AR</a>
        <span aria-hidden="true">/</span>
        <a href={`/language/en?next=${encodeURIComponent(enDestination)}`} aria-current={isEn ? 'page' : undefined} lang="en">EN</a>
      </div>
      <button type="button" className={"mghal-header-cta mghal-header-google-follow " + styles.headerCta} data-mghal-header-google-follow>{isEn ? 'Follow with Google' : 'تابعني عبر Google'}</button>
      <a className={"mghal-header-cta " + styles.headerCta} href="https://github.com/mghalaosimi-web" target="_blank" rel="noreferrer">GitHub ↗</a>
    </header>
  );
}
