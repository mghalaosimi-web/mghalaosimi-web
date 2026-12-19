const SECURITY_HEADERS = Object.freeze({
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "no-store",
});

function responseWithSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const DEFAULT_API_ORIGIN = "https://mghalaosimi-web.vercel.app";

function resolveApiOrigin(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password ||
        url.search || url.hash || (url.pathname !== "/" && url.pathname !== "")) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function isTrustedAdminOrigin(requestUrl, originHeader, env) {
  if (!originHeader) return true;
  let origin;
  try {
    origin = new URL(originHeader).origin;
  } catch {
    return false;
  }
  if (origin === requestUrl.origin) return true;
  const configured = String(env.ADMIN_UI_ORIGINS || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  return configured.includes(origin);
}

async function proxyAdminApi(request, env, requestUrl) {
  const apiOrigin = resolveApiOrigin(env.API_ORIGIN || DEFAULT_API_ORIGIN);
  if (!apiOrigin) {
    return new Response(JSON.stringify({
      error: {
        code: "ADMIN_API_NOT_CONFIGURED",
        message: "The administration API origin is not configured as a valid HTTPS origin.",
      },
    }), {
      status: 503,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ...SECURITY_HEADERS,
      },
    });
  }

  // This Worker is the browser-facing same-origin boundary. Reject cross-site
  // requests before translating Origin for the private Vercel API. The API
  // still performs bearer-session authentication, authorization and CSRF
  // origin validation; no cookies or credentials are introduced here.
  if (!isTrustedAdminOrigin(requestUrl, request.headers.get("Origin"), env)) {
    return new Response(JSON.stringify({
      error: { code: "ORIGIN_DENIED", message: "Cross-origin administration requests are not allowed." },
    }), {
      status: 403,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ...SECURITY_HEADERS,
        Vary: "Origin",
      },
    });
  }

  const target = new URL(requestUrl.pathname + requestUrl.search, apiOrigin);
  const headers = new Headers(request.headers);
  // The Worker has already enforced the incoming UI origin allowlist. Present
  // the canonical API origin to the Vercel handler so its own strict origin
  // check remains enabled without requiring browser-side CORS.
  headers.set("Origin", apiOrigin);
  headers.set("Cache-Control", "no-store");
  headers.delete("Cookie");
  headers.delete("Cookie2");

  try {
    const upstreamRequest = new Request(target.toString(), {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
      redirect: "manual",
    });
    const upstream = await fetch(upstreamRequest);
    return responseWithSecurityHeaders(upstream);
  } catch {
    return new Response(JSON.stringify({
      error: { code: "ADMIN_API_UPSTREAM_UNAVAILABLE", message: "The administration API is temporarily unavailable." },
    }), {
      status: 502,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ...SECURITY_HEADERS,
      },
    });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Keep the admin API same-origin for the browser. The proxy target is a
    // fixed, HTTPS-only deployment origin supplied through the Worker binding;
    // request paths and query strings are preserved, never used as a host.
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      return proxyAdminApi(request, env, url);
    }

    const asset = await env.ASSETS.fetch(request);
    return responseWithSecurityHeaders(asset);
  },
};
