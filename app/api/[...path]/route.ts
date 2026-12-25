import { handleMghalApiRequest } from '@/lib/mghal-api-runtime.mjs';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 15;

type RouteContext = { params: Promise<{ path: string[] }> };

const PUBLIC_CACHEABLE_CATALOG_RESOURCES = new Set([
  "identity",
  "education",
  "skills",
  "technologies",
  "projects",
  "certificates",
  "achievements",
  "organizations",
  "organization_repositories",
  "institutions",
  "institution_people",
  "institution_repositories",
  "resume_sections",
  "profile_links",
  "learning_progress",
  "credly_skill_wallet",
]);
const PUBLIC_CATALOG_CACHE_CONTROL =
  "public, max-age=0, s-maxage=300, stale-while-revalidate=60";

async function dispatch(request: Request, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  const response = await handleMghalApiRequest(request, { path });

  // Only the exact, allow-listed public catalog GET endpoints are shared-cacheable.
  // Locale query parameters remain part of the CDN URL cache key. Every other
  // API path (visitor state, writes, auth, media lifecycle, admin, health) keeps
  // the backend's original no-store policy.
  if (
    request.method === "GET" &&
    path.length === 2 &&
    path[0] === "public" &&
    PUBLIC_CACHEABLE_CATALOG_RESOURCES.has(path[1]) &&
    response.status === 200
  ) {
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", PUBLIC_CATALOG_CACHE_CONTROL);
    headers.set("Vary", "Origin, Accept-Encoding");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  if (request.method === "HEAD") {
    return new Response(null, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  return response;
}

export const GET = dispatch;
export const HEAD = dispatch;
export const POST = dispatch;
export const PATCH = dispatch;
export const DELETE = dispatch;
export const OPTIONS = dispatch;
