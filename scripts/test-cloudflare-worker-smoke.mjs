import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const playwrightModule = process.env.PLAYWRIGHT_MODULE;
const origin = process.env.CLOUDFLARE_PREVIEW_ORIGIN ?? "http://127.0.0.1:8787";
const staticPath = process.env.CLOUDFLARE_PREVIEW_STATIC_PATH;

assert.ok(playwrightModule, "PLAYWRIGHT_MODULE must point to the installed Playwright module.");
assert.ok(staticPath?.startsWith("/_next/static/"), "CLOUDFLARE_PREVIEW_STATIC_PATH must be a generated Next.js static asset path.");

const { chromium } = await import(pathToFileURL(playwrightModule).href);
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();
const pageErrors = [];

page.on("pageerror", (error) => pageErrors.push(error.message));

try {
  const robots = await context.request.get(new URL("/robots.txt", origin).href);
  assert.equal(robots.status(), 200, "robots.txt should return HTTP 200.");
  assert.match(await robots.text(), /user-agent/i, "robots.txt should include a User-agent directive.");

  const staticAsset = await context.request.get(new URL(staticPath, origin).href);
  assert.equal(staticAsset.status(), 200, "A generated Next.js static asset should return HTTP 200.");
  assert.match(
    staticAsset.headers()["cache-control"] ?? "",
    /public,\\s*max-age=31536000,\\s*immutable/i,
    "Fingerprint-addressed Next.js assets should use immutable one-year caching.",
  );

  const openGraph = await context.request.get(new URL("/opengraph-image", origin).href);
  assert.equal(openGraph.status(), 200, "The Open Graph image route should return HTTP 200.");
  assert.match(openGraph.headers()["content-type"] ?? "", /image\\/png/i, "The Open Graph route should return PNG content.");
  const signature = (await openGraph.body()).subarray(0, 8).toString("hex");
  assert.equal(signature, "89504e470d0a1a0a", "The Open Graph route should return a valid PNG signature.");

  const notFound = await page.goto(new URL("/__mghal_cloudflare_worker_probe__", origin).href);
  assert.equal(notFound?.status(), 404, "An unknown route should return the Next.js HTTP 404 page.");

  assert.deepEqual(pageErrors, [], "The browser should not report uncaught page errors.");
  process.stdout.write("PASS Cloudflare workerd browser smoke: robots.txt, immutable static asset, Open Graph PNG, 404 route, and zero page errors.\\n");
} finally {
  await context.close();
  await browser.close();
}
