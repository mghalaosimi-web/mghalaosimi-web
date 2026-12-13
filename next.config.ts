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
      { source: '/projects/al-manar-university-schedule-system', destination: '/projects/academicos', permanent: true },
      { source: '/en/projects/al-manar-university-schedule-system', destination: '/en/projects/academicos', permanent: true },
      { source: '/projects/abdulmalik-erp', destination: '/projects/fixtrack', permanent: true },
      { source: '/en/projects/abdulmalik-erp', destination: '/en/projects/fixtrack', permanent: true },
      { source: '/projects/academic-os2', destination: '/projects/campusos', permanent: true },
      { source: '/en/projects/academic-os2', destination: '/en/projects/campusos', permanent: true },
      { source: '/projects/almanar-schedule-system', destination: '/projects/academicos', permanent: true },
      { source: '/en/projects/almanar-schedule-system', destination: '/en/projects/academicos', permanent: true },
      { source: '/projects/manar-schedule-system', destination: '/projects/academicos', permanent: true },
      { source: '/en/projects/manar-schedule-system', destination: '/en/projects/academicos', permanent: true },
      { source: '/projects/ramzei-erp', destination: '/projects', permanent: true },
      { source: '/en/projects/ramzei-erp', destination: '/en/projects', permanent: true },
      { source: '/projects/mghal-official-website', destination: '/', permanent: true },
      { source: '/en/projects/mghal-official-website', destination: '/', permanent: true },
      { source: '/projects/cryptolab-x', destination: '/projects', permanent: true },
      { source: '/en/projects/cryptolab-x', destination: '/en/projects', permanent: true },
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
