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
          return Promise.all(nodes.map((node) => node.decode().then(() => node.naturalWidth > 0).catch(() => false)));
        });
        assert.ok(logoImages.every(Boolean), locale.id + ' organization logos must load from the official .github assets');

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
            return Promise.all(nodes.map((node) => node.decode().then(() => node.naturalWidth > 0).catch(() => false)));
          });
          assert.ok(sourceImages.every(Boolean), organization.slug + ' organization and documented project images must load');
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
