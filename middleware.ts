import { NextRequest, NextResponse } from 'next/server';

const NON_PAGE_PREFIXES = ['/api/', '/assets/', '/_next/', '/language/', '/profile-gallery/'];
const NON_PAGE_PATHS = new Set([
  '/admin',
  '/offline',
  '/sw.js',
  '/manifest.json',
  '/robots.txt',
  '/sitemap.xml',
  '/public-sitemap.xml',
  '/favicon.svg',
  '/favicon.png',
]);

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Test-only locale bypass for local About acceptance captures; normal requests are unaffected.
  if (pathname === '/about' && request.headers.get('x-mghal-about-acceptance') === 'mghal-about-v2-ci-only') {
    return NextResponse.next();
  }
  if (
    process.env.NEXT_PRIVATE_TEST_HEADERS === '1' &&
    request.headers.get('x-mghal-about-acceptance') === '1' &&
    pathname === '/about'
  ) {
    return NextResponse.next();
  }

  // The homepage is the single official profile. Retire legacy profile URLs without deleting their source assets.
  if (['/profile', '/profile/', '/profile.html', '/en/profile', '/en/profile/', '/en/profile.html'].includes(pathname)) {
    const destination = request.nextUrl.clone();
    const english = pathname.startsWith('/en/') || request.cookies.get('portfolio-locale')?.value === 'en';
    destination.pathname = english ? '/en' : '/';
    return NextResponse.redirect(destination, 301);
  }

  // Explicit /en/* routes are served directly by app/en/* without Set-Cookie or internal rewrites so CDN caching holds.
  if (pathname === '/en' || pathname === '/en/' || pathname.startsWith('/en/')) {
    return NextResponse.next();
  }

  // Redirect unprefixed public page GET/HEAD requests to /en/* only when portfolio-locale=en is explicitly persisted.
  const isReadMethod = request.method === 'GET' || request.method === 'HEAD';
  const locale = request.cookies.get('portfolio-locale')?.value;
  const excluded =
    NON_PAGE_PATHS.has(pathname) || NON_PAGE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  if (isReadMethod && locale === 'en' && !excluded) {
    const destination = request.nextUrl.clone();
    destination.pathname = '/en' + (pathname === '/' ? '' : pathname);
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = { matcher: ['/:path*'] };
