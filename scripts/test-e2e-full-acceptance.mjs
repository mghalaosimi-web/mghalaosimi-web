import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const playwrightModule = process.env.PLAYWRIGHT_MODULE;
const { chromium } = playwrightModule
  ? await import(pathToFileURL(playwrightModule).href)
  : await import('playwright');

const axePath = process.env.AXE_CORE_PATH || require.resolve('axe-core/axe.min.js');
const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:3000').replace(/\/+$/, '');
const STRICT_STATIC_FIRST = process.env.STRICT_STATIC_FIRST_CACHE === '1';
const REQUIRE_NEW_ROUTES = process.env.REQUIRE_NEW_ROUTES === '1';
const CWV_THRESHOLDS = { lcpMs: 2500, inpMs: 200, cls: 0.1 };

const CORE_ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/waynah',
  '/credentials',
  '/credentials/cisco-01',
  '/institutions',
  '/organizations',
  '/organizations/alaosimi-business-systems',
  '/edunivora',
  '/research',
  '/skills',
  '/labs',
  '/photos',
  '/diaries',
  '/posts',
  '/contact',
];

const NEW_CONTRACT_ROUTES = ['/timeline', '/cv', '/academic', '/surveys'];
const VIEWPORTS = [
  { id: '320', width: 320, height: 740, isMobile: true, hasTouch: true },
  { id: '375', width: 375, height: 812, isMobile: true, hasTouch: true },
  { id: '768', width: 768, height: 1024, isMobile: false, hasTouch: false },
  { id: '1024', width: 1024, height: 900, isMobile: false, hasTouch: false },
  { id: '1440', width: 1440, height: 900, isMobile: false, hasTouch: false },
];
const LOCALES = ['ar', 'en'];
const THEMES = ['dark', 'light'];

const externalImageCache = new Map();
const externalTransientFailures = new Set();
const FALLBACK_SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#172B4D"/><text x="64" y="70" fill="#D4AF37" font-family="sans-serif" font-size="18" text-anchor="middle">M.GH.AL</text></svg>');

async function fetchExternalAssetWithRetry(url) {
  if (externalImageCache.has(url)) return externalImageCache.get(url);
  let lastError = null;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(8000), redirect: 'follow' });
      if (response.ok) {
        const entry = { ok: true, contentType: response.headers.get('content-type') || 'application/octet-stream', body: Buffer.from(await response.arrayBuffer()) };
        externalImageCache.set(url, entry);
        return entry;
      }
      if (response.status === 404 || response.status === 410) {
        const entry = { ok: false, transient: false, status: response.status };
        externalImageCache.set(url, entry);
        return entry;
      }
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < 3) await new Promise((r) => setTimeout(r, 350 * attempt));
  }
  const entry = { ok: false, transient: true, error: String(lastError || 'transient') };
  externalImageCache.set(url, entry);
  externalTransientFailures.add(url);
  return entry;
}

async function installExternalImageRoute(context) {
  await context.route(/^https:\/\/(?:raw\.githubusercontent\.com|github\.com)\//, async (route) => {
    const result = await fetchExternalAssetWithRetry(route.request().url());
    if (result.ok) {
      await route.fulfill({ status: 200, contentType: result.contentType, body: result.body });
      return;
    }
    if (result.transient) {
      await route.fulfill({ status: 200, contentType: 'image/svg+xml; charset=utf-8', body: FALLBACK_SVG });
      return;
    }
    await route.fulfill({ status: result.status || 404, contentType: 'text/plain', body: 'Not found' });
  });
}

async function isServerUp() {
  try {
    const r = await fetch(`${BASE_URL}/`, { signal: AbortSignal.timeout(2000) });
    return r.status < 500;
  } catch {
    return false;
  }
}

let server = null;
if (!(await isServerUp())) {
  if (process.env.AUTO_START_SERVER === '0') {
    throw new Error(`No server listening at ${BASE_URL} and AUTO_START_SERVER=0`);
  }
  server = spawn('npm', ['start', '--', '--hostname', '127.0.0.1'], { stdio: 'ignore', env: { ...process.env } });
  let ready = false;
  for (let i = 0; i < 60; i += 1) {
    if (await isServerUp()) { ready = true; break; }
    await new Promise((r) => setTimeout(r, 1000));
  }
  if (!ready) {
    server.kill('SIGTERM');
    throw new Error(`Server at ${BASE_URL} failed to start within 60s`);
  }
}

let browser;
const failures = [];
const warnings = [];
const matrixResults = [];
const interactiveAxeResults = [];
const inpSamples = [];
const cacheObservations = [];

function fail(msg) { failures.push(msg); }
function warn(msg) { warnings.push(msg); }

try {
  // 1. Discover whether new contract routes exist yet
  const activeRoutes = [...CORE_ROUTES];
  for (const r of NEW_CONTRACT_ROUTES) {
    const probe = await fetch(`${BASE_URL}${r}`, { redirect: 'manual' });
    if (probe.status === 200) activeRoutes.push(r);
    else if (REQUIRE_NEW_ROUTES) fail(`Required new contract route missing or non-200: ${r} (HTTP ${probe.status})`);
  }

  // 2. Endpoint Cache, Security & Sitemap Header Assertions
  for (const path of ['/sitemap.xml', '/public-sitemap.xml', '/robots.txt']) {
    const r = await fetch(`${BASE_URL}${path}`, { redirect: 'manual' });
    if (r.status !== 200) fail(`${path}: expected 200, got ${r.status}`);
    if (path === '/public-sitemap.xml') {
      const cc = r.headers.get('cache-control') || '';
      if (!/public/i.test(cc) || /no-store/i.test(cc)) {
        fail(`/public-sitemap.xml: expected public Cache-Control, got ${JSON.stringify(cc)}`);
      }
      const xml = await r.text();
      if (!xml.includes('<urlset')) fail('/public-sitemap.xml: missing <urlset>');
    }
  }

  for (const privateApi of ['/api/admin/dashboard', '/api/public/followers/count', '/api/ready']) {
    const r = await fetch(`${BASE_URL}${privateApi}`, { redirect: 'manual' });
    const cc = r.headers.get('cache-control') || '';
    if (!/no-store/i.test(cc)) fail(`${privateApi}: must emit Cache-Control: no-store, got ${JSON.stringify(cc)}`);
  }

  if (STRICT_STATIC_FIRST) {
    const catalogRes = await fetch(`${BASE_URL}/api/public/projects?locale=en`, {
      headers: { Origin: BASE_URL },
    });
    if (catalogRes.status === 200) {
      const cc = catalogRes.headers.get('cache-control') || '';
      const vary = catalogRes.headers.get('vary') || '';
      if (!/s-maxage=300/i.test(cc)) fail(`/api/public/projects: expected s-maxage=300, got ${JSON.stringify(cc)}`);
      if (!/origin/i.test(vary)) fail(`/api/public/projects: expected Vary to include Origin, got ${JSON.stringify(vary)}`);
    }
  }

  browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });

  // 3. Full Matrix (Routes x Locales x Themes x Viewports) — Responsive, SEO, Cache, CWV (LCP/CLS), Theme & Overflow
  // Run full 5-viewport x 2-locale x 2-theme matrix across key representative + full route set
  const full5ViewportRoutes = new Set(['/', '/about', '/projects', '/credentials', '/organizations', '/labs', '/diaries', '/posts', '/contact', ...NEW_CONTRACT_ROUTES.filter((r) => activeRoutes.includes(r))]);

  for (const locale of LOCALES) {
    for (const theme of THEMES) {
      for (const viewport of VIEWPORTS) {
        const routesForPass = ['375', '1440'].includes(viewport.id)
          ? activeRoutes
          : activeRoutes.filter((r) => full5ViewportRoutes.has(r));

        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          isMobile: viewport.isMobile,
          hasTouch: viewport.hasTouch,
          deviceScaleFactor: 1,
        });
        await installExternalImageRoute(context);
        // Set cookie only when testing legacy middleware path; for STRICT_STATIC_FIRST on /en/*, do NOT set cookie to verify path-driven SSR!
        if (!STRICT_STATIC_FIRST || locale === 'ar') {
          await context.addCookies([{ name: 'portfolio-locale', value: locale, url: `${BASE_URL}/`, httpOnly: true, sameSite: 'Lax' }]);
        }
        await context.addInitScript((t) => {
          try { localStorage.setItem('mghal:theme', t); } catch {}
          window.__e2eVitals = { lcp: null, cls: 0, fcp: null, longTasks: 0, maxInp: 0 };
          try {
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) window.__e2eVitals.cls += entry.value;
              }
            }).observe({ type: 'layout-shift', buffered: true });
            new PerformanceObserver((list) => {
              const entries = list.getEntries();
              if (entries.length) window.__e2eVitals.lcp = entries[entries.length - 1].startTime;
            }).observe({ type: 'largest-contentful-paint', buffered: true });
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (entry.name === 'first-contentful-paint') window.__e2eVitals.fcp = entry.startTime;
              }
            }).observe({ type: 'paint', buffered: true });
            new PerformanceObserver((list) => {
              window.__e2eVitals.longTasks += list.getEntries().length;
            }).observe({ type: 'longtask', buffered: true });
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (entry.interactionId && entry.duration > window.__e2eVitals.maxInp) {
                  window.__e2eVitals.maxInp = entry.duration;
                }
              }
            }).observe({ type: 'event', durationThreshold: 16, buffered: true });
          } catch {}
        }, theme);

        for (const basePath of routesForPass) {
          const localizedPath = locale === 'en' ? `/en${basePath === '/' ? '' : basePath}` : basePath;
          const page = await context.newPage();
          const pageErrors = [];
          const staticChunkHeaders = [];
          let docHeaders = null;

          page.on('pageerror', (err) => pageErrors.push(err.message));
          page.on('response', (res) => {
            try {
              const u = new URL(res.url());
              if (u.origin !== new URL(BASE_URL).origin) return;
              if (u.pathname === localizedPath && res.request().resourceType() === 'document') {
                docHeaders = res.headers();
              } else if (u.pathname.startsWith('/_next/static/')) {
                staticChunkHeaders.push({ path: u.pathname, status: res.status(), cc: res.headers()['cache-control'] || '' });
              }
            } catch {}
          });

          const response = await page.goto(`${BASE_URL}${localizedPath}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
          const status = response?.status() ?? 0;
          if (status !== 200) {
            fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: expected 200, got ${status}`);
            await page.close();
            continue;
          }

          await page.waitForFunction((expected) => document.documentElement.getAttribute('data-mghal-theme') === expected, theme, { timeout: 5000 }).catch(() => {});
          await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1000))]));
          await page.waitForTimeout(450);

          const snap = await page.evaluate(() => {
            const nav = performance.getEntriesByType('navigation')[0];
            const html = document.documentElement;
            const title = document.title;
            const desc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
            const canonicals = [...document.querySelectorAll('link[rel="canonical"]')].map((l) => l.getAttribute('href'));
            const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => ({ lang: l.getAttribute('hreflang'), href: l.getAttribute('href') }));
            const brokenImages = [...document.images]
              .filter((img) => img.complete && img.naturalWidth === 0)
              .map((img) => img.currentSrc || img.src);

            return {
              lang: html.lang,
              dir: html.dir,
              theme: html.getAttribute('data-mghal-theme'),
              innerWidth: window.innerWidth,
              scrollWidth: html.scrollWidth,
              title,
              desc,
              canonicals,
              alternates,
              brokenImages,
              ttfbMs: nav?.responseStart ?? null,
              lcpMs: window.__e2eVitals?.lcp ?? null,
              cls: window.__e2eVitals?.cls ?? 0,
              fcpMs: window.__e2eVitals?.fcp ?? null,
              longTasks: window.__e2eVitals?.longTasks ?? 0,
            };
          });

          if (pageErrors.length) fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: pageerrors ${JSON.stringify(pageErrors)}`);
          if (snap.lang !== locale) fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: lang=${snap.lang}`);
          if (snap.dir !== (locale === 'ar' ? 'rtl' : 'ltr')) fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: dir=${snap.dir}`);
          if (snap.theme !== theme) fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: theme=${snap.theme}`);
          if (snap.scrollWidth > snap.innerWidth + 1) {
            fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: horizontal overflow ${snap.scrollWidth} > ${snap.innerWidth}`);
          }
          const realBroken = snap.brokenImages.filter((src) => !externalTransientFailures.has(src));
          if (realBroken.length) fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: broken images ${JSON.stringify(realBroken)}`);

          if (locale === 'en') {
            if (/[\u0600-\u06FF]/.test(snap.title)) fail(`${localizedPath}: English <title> contains Arabic script: ${snap.title}`);
            if (/[\u0600-\u06FF]/.test(snap.desc)) fail(`${localizedPath}: English meta description contains Arabic script`);
          }
          if (snap.canonicals.length !== 1) fail(`${localizedPath}: expected 1 canonical, got ${snap.canonicals.length}`);
          const altSet = new Set(snap.alternates.map((a) => a.lang));
          for (const reqLang of ['ar', 'en', 'x-default']) {
            if (!altSet.has(reqLang)) fail(`${localizedPath}: missing hreflang=${reqLang}`);
          }

          if (snap.lcpMs !== null && snap.lcpMs > CWV_THRESHOLDS.lcpMs) {
            fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: LCP ${snap.lcpMs.toFixed(1)}ms > ${CWV_THRESHOLDS.lcpMs}ms`);
          }
          if (snap.cls > CWV_THRESHOLDS.cls) {
            fail(`${locale}/${theme}/${viewport.id} ${localizedPath}: CLS ${snap.cls.toFixed(4)} > ${CWV_THRESHOLDS.cls}`);
          }

          if (docHeaders) {
            for (const sec of ['strict-transport-security', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']) {
              if (!docHeaders[sec]) fail(`${localizedPath}: missing security header ${sec}`);
            }
            if (STRICT_STATIC_FIRST && basePath !== '/contact') {
              if (docHeaders['set-cookie']) fail(`${localizedPath}: cacheable public route must not emit Set-Cookie`);
            }
            cacheObservations.push({ route: localizedPath, cc: docHeaders['cache-control'] || null, vary: docHeaders['vary'] || null });
          }

          for (const chunk of staticChunkHeaders) {
            if (chunk.status === 200 && !/immutable/i.test(chunk.cc) && !/max-age=0/i.test(chunk.cc)) {
              warn(`Static chunk unexpected Cache-Control: ${chunk.path} -> ${chunk.cc}`);
            }
          }

          // Run axe-core WCAG 2.2 AA + touch-target + Focus-Not-Obscured on 375 and 1440 (and 320 on /)
          if (['375', '1440'].includes(viewport.id) || (viewport.id === '320' && basePath === '/')) {
            await page.addScriptTag({ path: axePath });
            const axe = await page.evaluate(() => window.axe.run(document, {
              runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
            }));
            const severe = axe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
            if (severe.length) {
              fail(`WCAG axe severe violation on ${locale}/${theme}/${viewport.id} ${localizedPath}: ${JSON.stringify(severe.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })))}`);
            }

            if (viewport.id === '375') {
              const undersizedTargets = await page.evaluate(() => {
                const els = [...document.querySelectorAll('.mghal-mobile-bottom-nav a, .mghal-primary-nav a, button[aria-label]')];
                return els
                  .map((el) => {
                    const r = el.getBoundingClientRect();
                    return { text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) };
                  })
                  .filter((r) => r.w > 0 && r.h > 0 && (r.w < 24 || r.h < 24));
              });
              if (undersizedTargets.length) {
                fail(`WCAG 2.5.8 touch target <24px on ${locale}/${theme}/375 ${localizedPath}: ${JSON.stringify(undersizedTargets)}`);
              }
            }
          }

          matrixResults.push({
            route: localizedPath,
            locale,
            theme,
            viewport: viewport.id,
            status,
            lcpMs: snap.lcpMs,
            cls: snap.cls,
            fcpMs: snap.fcpMs,
            ttfbMs: snap.ttfbMs,
            longTasks: snap.longTasks,
          });
          await page.close();
        }
        await context.close();
      }
    }
  }

  // 4. Interactive Accessibility (Open Modals/Dialogs/Track Switch) + INP + Keyboard Focus-Not-Obscured + 200% Reflow
  for (const locale of LOCALES) {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await installExternalImageRoute(context);
    if (!STRICT_STATIC_FIRST || locale === 'ar') {
      await context.addCookies([{ name: 'portfolio-locale', value: locale, url: `${BASE_URL}/`, httpOnly: true, sameSite: 'Lax' }]);
    }
    await context.addInitScript(() => {
      window.__inpMax = 0;
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.interactionId && entry.duration > window.__inpMax) window.__inpMax = entry.duration;
          }
        }).observe({ type: 'event', durationThreshold: 16, buffered: true });
      } catch {}
    });

    const page = await context.newPage();
    const prefix = locale === 'en' ? '/en' : '';

    // 4a. SiteSearch modal interaction + INP + axe + focus restore
    try {
      await page.goto(`${BASE_URL}${prefix || '/'}`, { waitUntil: 'networkidle' });
      await page.addScriptTag({ path: axePath });
      const searchTrigger = page.locator('button.mghal-search-trigger');
      if ((await searchTrigger.count()) === 0) {
        fail(`${locale} SiteSearch trigger missing on ${prefix || '/'} (check if legacy static HTML rewrite is still active)`);
      } else {
        await searchTrigger.click({ timeout: 5000 });
        await page.locator('dialog.mghal-search-dialog[open]').waitFor({ state: 'visible', timeout: 5000 });
        await page.locator('dialog.mghal-search-dialog input').fill('WAYNAH');
        const searchAxe = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }));
        const searchSevere = searchAxe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
        if (searchSevere.length) fail(`${locale} SiteSearch open dialog axe severe: ${JSON.stringify(searchSevere.map((v) => v.id))}`);
        interactiveAxeResults.push({ flow: `${locale}:search-dialog`, violations: searchAxe.violations.length });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);
      }
    } catch (err) {
      fail(`${locale} SiteSearch flow error: ${err instanceof Error ? err.message : String(err)}`);
    }

    // 4b. Keyboard Tab Focus-Not-Obscured check against fixed 64px MobileBottomNav & sticky header
    try {
      await page.keyboard.press('Tab');
      for (let step = 0; step < 6; step += 1) {
        const focusState = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body) return { ok: true };
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          const nav = document.querySelector('.mghal-mobile-bottom-nav')?.getBoundingClientRect();
          const completelyBehindBottomNav = nav && nav.height > 0 && rect.top >= nav.top && rect.bottom <= nav.bottom && !el.closest('.mghal-mobile-bottom-nav');
          return {
            ok: !completelyBehindBottomNav,
            tag: el.tagName,
            outline: style.outlineStyle,
            completelyBehindBottomNav,
          };
        });
        if (!focusState.ok) fail(`${locale} WCAG 2.4.11 Focus-Not-Obscured failure: ${JSON.stringify(focusState)}`);
        await page.keyboard.press('Tab');
      }
    } catch (err) {
      fail(`${locale} keyboard focus-not-obscured error: ${err instanceof Error ? err.message : String(err)}`);
    }

    // 4c. 200% Zoom Reflow check (640px width = 1280px @ 200%) and 400% (320px width = 1280px @ 400%)
    for (const reflowWidth of [640, 320]) {
      await page.setViewportSize({ width: reflowWidth, height: 720 });
      await page.waitForTimeout(150);
      const reflow = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth }));
      if (reflow.scroll > reflow.inner + 1) fail(`${locale} reflow (${reflowWidth}px) horizontal overflow: ${JSON.stringify(reflow)}`);
    }
    await page.setViewportSize({ width: 375, height: 812 });

    // 4d. Labs modal + tabs interaction + INP + axe
    try {
      await page.goto(`${BASE_URL}${prefix}/labs`, { waitUntil: 'networkidle' });
      await page.addScriptTag({ path: axePath });
      await page.locator('.lx-lab-card').first().click({ timeout: 5000 });
      const labsModal = page.locator('.lx-modal[role="dialog"][aria-modal="true"]');
      await labsModal.waitFor({ state: 'visible', timeout: 5000 });
      await labsModal.locator('.lx-modal-tabs [role="tab"]').nth(1).click({ timeout: 5000 });
      const labsAxe = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }));
      const labsSevere = labsAxe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
      if (labsSevere.length) fail(`${locale} Labs open modal axe severe: ${JSON.stringify(labsSevere.map((v) => v.id))}`);
      interactiveAxeResults.push({ flow: `${locale}:labs-modal`, violations: labsAxe.violations.length });
      await page.keyboard.press('Escape');
    } catch (err) {
      fail(`${locale} Labs modal flow error: ${err instanceof Error ? err.message : String(err)}`);
    }

    // 4e. About track switch + INP + axe
    try {
      await page.goto(`${BASE_URL}${prefix}/about`, { waitUntil: 'networkidle' });
      await page.addScriptTag({ path: axePath });
      const journeyBtn = page.getByRole('button', { name: new RegExp(locale === 'en' ? 'My Journey' : 'مسيرتي الشخصية') });
      await journeyBtn.click({ timeout: 5000 });
      await page.locator('#ab2-personal').waitFor({ state: 'visible', timeout: 5000 });
      const aboutAxe = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }));
      const aboutSevere = aboutAxe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
      if (aboutSevere.length) fail(`${locale} About journey track axe severe: ${JSON.stringify(aboutSevere.map((v) => v.id))}`);
      interactiveAxeResults.push({ flow: `${locale}:about-journey`, violations: aboutAxe.violations.length });
    } catch (err) {
      fail(`${locale} About track flow error: ${err instanceof Error ? err.message : String(err)}`);
    }

    await page.waitForTimeout(250);
    const maxInp = await page.evaluate(() => window.__inpMax || 0);
    inpSamples.push({ locale, maxInpMs: maxInp });
    if (maxInp > CWV_THRESHOLDS.inpMs) {
      fail(`${locale} interactive INP ${maxInp}ms > ${CWV_THRESHOLDS.inpMs}ms`);
    }

    await context.close();
  }

  await mkdir('artifacts', { recursive: true });
  const summary = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    strictStaticFirst: STRICT_STATIC_FIRST,
    routesTested: activeRoutes.length,
    matrixVisits: matrixResults.length,
    interactiveAxeResults,
    inpSamples,
    maxLcpMs: Math.max(0, ...matrixResults.map((m) => m.lcpMs || 0)),
    maxCls: Math.max(0, ...matrixResults.map((m) => m.cls || 0)),
    maxInpMs: Math.max(0, ...inpSamples.map((s) => s.maxInpMs || 0)),
    externalTransientWarnings: [...externalTransientFailures],
    warnings,
    failures,
  };
  await writeFile('artifacts/e2e-full-acceptance.json', JSON.stringify({ ...summary, matrixResults, cacheObservations }, null, 2) + '\n');
  console.log(JSON.stringify(summary, null, 2));
  assert.equal(failures.length, 0, `Full E2E acceptance failed with ${failures.length} error(s):\n- ${failures.join('\n- ')}`);
} finally {
  if (browser) await browser.close();
  if (server) server.kill('SIGTERM');
}
