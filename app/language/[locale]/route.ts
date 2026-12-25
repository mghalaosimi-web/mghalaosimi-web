import { NextRequest, NextResponse } from 'next/server';

const SUPPORTED_LOCALES = new Set(['ar', 'en']);
const CONTROL_CHARS_RE = /[\x00-\x1f\x7f]/;
const ENCODED_BACKSLASH_RE = /%5c/i;

function getSafeRedirectUrl(value: string | null, requestUrl: URL, fallbackPath: string): URL {
  const fallback = new URL(fallbackPath, requestUrl.origin);
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\') || ENCODED_BACKSLASH_RE.test(value) || CONTROL_CHARS_RE.test(value)) {
    return fallback;
  }

  let candidate = value;
  try {
    candidate = decodeURIComponent(value);
  } catch {
    return fallback;
  }

  // Reject single/encoded backslashes, protocol-relative forms, and control characters after decoding too.
  if (
    !candidate.startsWith('/') ||
    candidate.startsWith('//') ||
    candidate.includes('\\') ||
    ENCODED_BACKSLASH_RE.test(candidate) ||
    CONTROL_CHARS_RE.test(candidate)
  ) {
    return fallback;
  }

  try {
    const resolved = new URL(candidate, requestUrl.origin);
    if (resolved.origin !== requestUrl.origin || (resolved.protocol !== 'http:' && resolved.protocol !== 'https:')) {
      return fallback;
    }
    return new URL(`${resolved.pathname}${resolved.search}${resolved.hash}`, requestUrl.origin);
  } catch {
    return fallback;
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const requestUrl = new URL(request.url);
  if (!SUPPORTED_LOCALES.has(locale)) {
    return NextResponse.redirect(new URL('/', requestUrl.origin), 303);
  }

  const fallbackPath = locale === 'en' ? '/en' : '/';
  const destination = getSafeRedirectUrl(request.nextUrl.searchParams.get('next'), requestUrl, fallbackPath);
  const response = NextResponse.redirect(destination, 303);

  response.headers.set('Cache-Control', 'no-store');
  response.cookies.set('portfolio-locale', locale, {
    httpOnly: true,
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
    path: '/',
    maxAge: 60 * 60 * 24 * 365
  });

  return response;
}
