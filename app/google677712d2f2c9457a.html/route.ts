export async function GET() {
  return new Response('google-site-verification: google677712d2f2c9457a.html', {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
