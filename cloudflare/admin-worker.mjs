export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Static assets are served directly by Cloudflare before this Worker runs.
    // Unmatched paths (including API paths) are rejected; all authenticated
    // data operations stay on the existing Vercel Node API and Neon database.
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return new Response('Not Found', {
        status: 404,
        headers: {
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
          'x-robots-tag': 'noindex, nofollow, noarchive',
        },
      });
    }

    const asset = await env.ASSETS.fetch(request);
    const headers = new Headers(asset.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('X-Frame-Options', 'DENY');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('Cache-Control', 'no-store');

    return new Response(asset.body, {
      status: asset.status,
      statusText: asset.statusText,
      headers,
    });
  },
};
