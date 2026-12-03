'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, BookOpen, FolderKanban, House, Images } from 'lucide-react';

type Item = { href: string; labelAr: string; labelEn: string; icon: typeof House };

const items: Item[] = [
  { href: '/', labelAr: 'الرئيسية', labelEn: 'الرئيسية', icon: House },
  { href: '/diaries', labelAr: 'اليوميات', labelEn: 'اليوميات', icon: BookOpen },
  { href: '/certificates', labelAr: 'الشهادات', labelEn: 'الشهادات', icon: Award },
  { href: '/projects', labelAr: 'المشاريع', labelEn: 'المشاريع', icon: FolderKanban },
  { href: '/photos', labelAr: 'الصور', labelEn: 'الصور', icon: Images },
];

export default function MobileBottomNav({ isEn = false }: { isEn?: boolean }) {
  const pathname = usePathname() || '/';
  const normalized = pathname.startsWith('/en/') ? pathname.slice(3) : pathname === '/en' ? '/' : pathname;

  return (
    <nav className="mghal-mobile-bottom-nav" aria-label={isEn ? 'Mobile navigation' : 'التنقل السفلي'}>
      {items.map(({ href, labelAr, labelEn, icon: Icon }) => {
        const active = href === '/'
          ? normalized === '/'
          : href === '/certificates'
            ? normalized === '/certificates' || normalized.startsWith('/certificates/') || normalized === '/credentials'
            : normalized === href || normalized.startsWith(href + '/');
        return (
          <Link key={href} href={href} aria-current={active ? 'page' : undefined} className="mghal-mobile-bottom-nav-item">
            <Icon size={20} strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
            <span>{isEn ? labelEn : labelAr}</span>
          </Link>
        );
      })}
    </nav>
  );
}
