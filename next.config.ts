import type { NextConfig } from 'next';

const legacyStaticPageSlugs = ['achievements','education','knowledge','profile','resume','showcase'];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { cpus: 2 },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/projects/:slug/index.html', destination: '/projects/:slug', permanent: true },
      { source: '/projects/al-manar-university-schedule-system', destination: '/projects/manar-schedule-system', permanent: true },
      { source: '/en/projects/al-manar-university-schedule-system', destination: '/en/projects/manar-schedule-system', permanent: true },
      { source: '/en/projects/:slug/index.html', destination: '/en/projects/:slug', permanent: true },
      { source: '/projects/:slug.html', destination: '/projects/:slug', permanent: true },
      { source: '/en/projects/:slug.html', destination: '/en/projects/:slug', permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: '/admin', destination: '/admin/index.html' },
      { source: '/en', destination: '/en/index.html' },
      ...legacyStaticPageSlugs.flatMap((slug) => [
        { source: `/${slug}`, destination: `/${slug}.html` },
        { source: `/en/${slug}`, destination: `/en/${slug}.html` },
      ]),
    ];
  }
};

export default nextConfig;
