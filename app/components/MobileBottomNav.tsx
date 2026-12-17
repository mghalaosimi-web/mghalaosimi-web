'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, BookOpen, FolderKanban, House, Images } from 'lucide-react';

type Item = { href: string; labelAr: string; labelEn: string; icon: typeof House };

const items: Item[] = [
  { href: '/', labelAr: 'الرئيسية', labelEn: 'Home', icon: House },
  { href: '/diaries', labelAr: 'اليوميات', labelEn: 'Diaries', icon: BookOpen },
  { href: '/credentials', labelAr: 'الشهادات', labelEn: 'Credentials', icon: Award },
  { href: '/projects', labelAr: 'المشاريع', labelEn: 'Projects', icon: FolderKanban },
  { href: '/photos', labelAr: 'الصور', labelEn: 'Photos', icon: Images },
];

export default function MobileBottomNav({ isEn = false }: { isEn?: boolean }) {
  const pathname = usePathname() || '/';
  const normalized = pathname.startsWith('/en/') ? pathname.slice(3) : pathname === '/en' ? '/' : pathname;
  const localizedHref = (href: string) => isEn ? `/en${href === '/' ? '' : href}` : href;

  return (
    <nav className="mghal-mobile-bottom-nav fixed bottom-0 inset-x-0 z-40 md:hidden" aria-label={isEn ? 'Mobile navigation' : 'التنقل السفلي'}>
      {items.map(({ href, labelAr, labelEn, icon: Icon }) => {
        const active = href === '/'
          ? normalized === '/'
          : href === '/credentials'
            ? normalized === '/credentials' || normalized.startsWith('/credentials/') || normalized === '/certificates' || normalized.startsWith('/certificates/')
            : normalized === href || normalized.startsWith(href + '/');
        return (
          <Link key={href} href={localizedHref(href)} aria-current={active ? 'page' : undefined} className="mghal-mobile-bottom-nav-item min-h-[44px]">
            <Icon size={20} strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
            <span>{isEn ? labelEn : labelAr}</span>
          </Link>
        );
      })}
    </nav>
  );
}
