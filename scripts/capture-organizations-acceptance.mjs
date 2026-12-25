import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const playwrightModule = process.env.PLAYWRIGHT_MODULE;
if (!playwrightModule) throw new Error('PLAYWRIGHT_MODULE must point to the installed Playwright package entry.');
const { chromium } = await import(pathToFileURL(playwrightModule).href);
const baseURL = 'http://localhost:3000';
const outputDir = 'artifacts/organizations-acceptance';
await mkdir(outputDir, { recursive: true });
const server = spawn('npm', ['start', '--', '--hostname', '127.0.0.1'], { stdio: 'ignore', env: { ...process.env } });
let browser;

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
        const entry = {
          ok: true,
          status: response.status,
          contentType: response.headers.get('content-type') || 'application/octet-stream',
          body: Buffer.from(await response.arrayBuffer()),
        };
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
    if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
  }
  const entry = { ok: false, transient: true, error: String(lastError || 'transient failure') };
  externalImageCache.set(url, entry);
  externalTransientFailures.add(url);
  console.warn(`Warning: external GitHub image transiently unavailable in CI (${url}): ${entry.error}`);
  return entry;
}

async function installExternalImageRoute(context) {
  await context.route(/^https:\/\/(?:raw\.githubusercontent\.com|github\.com)\//, async (route) => {
    const url = route.request().url();
    const result = await fetchExternalAssetWithRetry(url);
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

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseURL + '/organizations');
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  if (!ready) throw new Error('Next.js production server did not become ready for Organizations acceptance.');

  browser = await chromium.launch({ headless: true });
  const locales = [
    { id: 'ar', heading: 'المنظمات', business: 'M.GH.AL للأنظمة التجارية', education: 'M.GH.AL للتعليم والتقنية' },
    { id: 'en', heading: 'Organizations', business: 'M.GH.AL Business Systems', education: 'M.GH.AL Education & Technology' },
  ];
  const themes = ['dark', 'light'];
  const viewports = [
    { id: '375', width: 375, height: 812 },
    { id: '1440', width: 1440, height: 900 },
  ];
  const organizations = [
    { slug: 'alaosimi-business-systems', id: 'business' },
    { slug: 'alaosimi-education-technology', id: 'education' },
  ];

  for (const locale of locales) {
    for (const theme of themes) {
      for (const viewport of viewports) {
        const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1 });
        await installExternalImageRoute(context);
        await context.addCookies([{ name: 'portfolio-locale', value: locale.id, url: baseURL, httpOnly: true, sameSite: 'Lax' }]);
        await context.addInitScript((value) => localStorage.setItem('mghal:theme', value), theme);
        const page = await context.newPage();
        await page.emulateMedia({ reducedMotion: 'reduce' });

        await page.goto(baseURL + '/organizations', { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('.org-page', { state: 'visible' });
        await page.waitForFunction((value) => document.documentElement.lang === value, locale.id);
        await page.waitForFunction((value) => document.documentElement.getAttribute('data-mghal-theme') === value, theme);
        assert.equal(await page.locator('html').getAttribute('data-mghal-theme'), theme, locale.id + ' directory theme did not apply');
        assert.ok((await page.locator('h1').first().textContent()).includes(locale.heading), locale.id + ' directory heading did not render');
        assert.equal(await page.locator('.org-branch-card').count(), 2, 'Exactly two organization branches must render');
        assert.equal(await page.locator('.org-branch-project').count(), 10, 'Exactly ten project cards must render');
        const directoryOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        assert.equal(directoryOverflow, false, locale.id + ' directory has horizontal overflow at ' + viewport.id + 'px');

        const logoImages = await page.locator('.org-branch-brand img').evaluateAll((nodes) => {
          nodes.forEach((node) => { node.loading = 'eager'; });
          return Promise.all(nodes.map((node) => node.decode().then(() => ({ src: node.currentSrc || node.src, ok: node.naturalWidth > 0 })).catch(() => ({ src: node.currentSrc || node.src, ok: false }))));
        });
        const brokenLogos = logoImages.filter((item) => !item.ok && !externalTransientFailures.has(item.src));
        assert.deepEqual(brokenLogos, [], locale.id + ' organization logos must load from the official .github assets');

        const search = page.getByRole('textbox', { name: locale.id === 'en' ? 'Search organization projects' : 'البحث في مشاريع المنظمات' });
        await search.fill('OpenS2P');
        assert.equal(await page.locator('.org-branch-project').count(), 1, 'Project search must return the matching product');
        await search.fill('');
        await page.locator('.org-filters button').nth(1).click();
        assert.equal(await page.locator('.org-branch-project').count(), 2, 'Category filter must return the two Retail & POS projects');
        await page.locator('.org-filters button').first().click();

        await page.locator('.org-action-primary').first().focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Shift+Tab');
        const focus = await page.locator('.org-action-primary').first().evaluate((node) => {
          const style = getComputedStyle(node);
          return { outlineStyle: style.outlineStyle, outlineWidth: parseFloat(style.outlineWidth) };
        });
        assert.notEqual(focus.outlineStyle, 'none', 'Primary action must expose a visible keyboard focus outline');
        assert.ok(focus.outlineWidth >= 2, 'Keyboard focus outline must be at least 2px');
        const motion = await page.locator('.org-action-primary').first().evaluate((node) => parseFloat(getComputedStyle(node).transitionDuration));
        assert.ok(motion < 0.001, 'Reduced-motion preference must disable non-essential transitions');

        await page.screenshot({ path: outputDir + '/organizations-' + locale.id + '-' + theme + '-' + viewport.id + '.png', fullPage: true, animations: 'disabled' });

        for (const organization of organizations) {
          const expectedName = organization.id === 'business' ? locale.business : locale.education;
          await page.goto(baseURL + '/organizations/' + organization.slug, { waitUntil: 'domcontentloaded' });
          await page.waitForSelector('.org-detail-page', { state: 'visible' });
          assert.equal(await page.locator('.org-detail-project').count(), 5, organization.slug + ' must render five classified projects');
          assert.ok((await page.locator('h1').first().textContent()).includes(expectedName), organization.slug + ' localized organization heading did not render');
          assert.equal(await page.locator('html').getAttribute('data-mghal-theme'), theme, organization.slug + ' detail theme did not apply');
          const detailOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
          assert.equal(detailOverflow, false, organization.slug + ' has horizontal overflow at ' + viewport.id + 'px');
          const sourceImages = await page.locator('.org-detail-brand img, .org-detail-project-image img').evaluateAll((nodes) => {
            nodes.forEach((node) => { node.loading = 'eager'; });
            return Promise.all(nodes.map((node) => node.decode().then(() => ({ src: node.currentSrc || node.src, ok: node.naturalWidth > 0 })).catch(() => ({ src: node.currentSrc || node.src, ok: false }))));
          });
          const brokenDetailImages = sourceImages.filter((item) => !item.ok && !externalTransientFailures.has(item.src));
          assert.deepEqual(brokenDetailImages, [], organization.slug + ' organization and documented project images must load');
          await page.screenshot({ path: outputDir + '/organization-' + organization.id + '-' + locale.id + '-' + theme + '-' + viewport.id + '.png', fullPage: true, animations: 'disabled' });
        }
        await context.close();
      }
    }
  }
  const screenshots = (await readdir(outputDir)).filter((name) => name.endsWith('.png'));
  assert.equal(screenshots.length, 24, 'Expected 24 organization screenshots (AR/EN × dark/light × 375/1440 × directory + two detail pages).');
  console.log('Organizations browser acceptance passed: 24 screenshots, 2 organizations, 10 projects, search/filter, images, dark/light, RTL/LTR, 375px/1440px, keyboard focus, and reduced motion.');
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}
