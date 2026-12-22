'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, House, Images, Newspaper, UserRound } from 'lucide-react';

type Item = { href: string; labelAr: string; labelEn: string; icon: typeof House };

const items: Item[] = [
  { href: '/', labelAr: 'الرئيسية', labelEn: 'Home', icon: House },
  { href: '/diaries', labelAr: 'اليوميات', labelEn: 'Diaries', icon: BookOpen },
  { href: '/posts', labelAr: 'المنشورات', labelEn: 'Posts', icon: Newspaper },
  { href: '/photos', labelAr: 'الصور', labelEn: 'Photos', icon: Images },
];

export default function MobileBottomNav({ isEn = false }: { isEn?: boolean }) {
  const pathname = usePathname() || '/';
  const normalized = pathname.startsWith('/en/') ? pathname.slice(3) : pathname === '/en' ? '/' : pathname;

  return (
    <nav className="mghal-mobile-bottom-nav fixed bottom-0 inset-x-0 z-40 md:hidden" aria-label={isEn ? 'Daily navigation' : 'التنقل اليومي'}>
      {items.map(({ href, labelAr, labelEn, icon: Icon }) => {
        const active = href === '/' ? normalized === '/' : normalized === href || normalized.startsWith(href + '/');
        return (
          <Link key={href} href={href} aria-current={active ? 'page' : undefined} className="mghal-mobile-bottom-nav-item min-h-[44px]">
            <Icon size={20} strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
            <span>{isEn ? labelEn : labelAr}</span>
          </Link>
        );
      })}
      <span className="mghal-mobile-bottom-nav-item is-coming-soon" aria-disabled="true" title={isEn ? 'Visitor account is not available yet' : 'حساب الزائر غير متاح بعد'}>
        <UserRound size={20} aria-hidden="true" />
        <span>{isEn ? 'Visitor' : 'حساب الزائر'}</span>
      </span>
    </nav>
  );
}
