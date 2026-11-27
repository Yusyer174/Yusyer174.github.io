import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';

const require = createRequire(join(process.env.AUDIT_TOOLS, 'package.json'));
const { chromium } = require('playwright');
const url = 'http://127.0.0.1:4173/';
const output = 'audit-results';
await mkdir(output, { recursive: true });
const report = { viewports: [], externalLinks: [], publicSite: null, errors: [] };
const browser = await chromium.launch({ headless: true });
const external = new Set();
try {
  for (const width of [320, 390, 768, 1024, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const result = { width, checks: {}, errors: [] };
    page.on('pageerror', err => result.errors.push(err.message));
    try {
      const response = await page.goto(url, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200);
      for (const id of ['home','projects','open-source','about','collaborate']) {
        assert.equal(await page.locator('#'+id).count(), 1);
      }
      result.checks.sections = true;
      const dimensions = await page.evaluate(() => ({ viewport: innerWidth, scroll: document.documentElement.scrollWidth }));
      assert.ok(dimensions.scroll <= dimensions.viewport + 1, JSON.stringify(dimensions));
      result.checks.noHorizontalScroll = true;
      for (const theme of ['dark','light']) {
        await page.evaluate(theme => {
          localStorage.setItem('theme', theme);
        }, theme);
        await page.reload({ waitUntil: 'networkidle' });
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
        await page.screenshot({ path: join(output, width+'-'+theme+'.png'), fullPage: true });
      }
      result.checks.themePersistence = true;
      await page.locator('#theme-toggle').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      result.checks.themeToggle = true;
      if (width <= 900) {
        const toggle = page.locator('#mobile-menu-toggle');
        await toggle.click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
        await page.keyboard.press('Escape');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
        await toggle.click();
        await page.locator('#mobile-menu a[href="/#projects"]').click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
        assert.equal(new URL(page.url()).hash, '#projects');
        result.checks.mobileMenu = true;
      }
      for (const href of await page.locator('a[href]').evaluateAll(nodes => nodes.map(n => n.href))) {
        const parsed = new URL(href);
        if (parsed.protocol === 'https:' && parsed.origin !== new URL(url).origin) external.add(href);
      }
      assert.deepEqual(result.errors, [], 'Browser script errors');
    } catch (err) {
      result.errors.push(String(err));
      report.errors.push(width+'px: '+String(err));
    } finally {
      report.viewports.push(result);
      await context.close();
    }
  }
} finally {
  await browser.close();
}
async function probe(href) {
  try {
    const response = await fetch(href, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Yus-Builds-Portfolio-Audit/1.0' } });
    await response.body?.cancel();
    return { url: href, status: response.status, finalUrl: response.url, classification: response.ok ? 'reachable' : [401,403,429].includes(response.status) ? 'access-limited' : 'review' };
  } catch (err) {
    return { url: href, classification: 'unverified', error: String(err) };
  }
}
for (const href of [...external].sort()) {
  report.externalLinks.push(await probe(href));
}
report.publicSite = await probe('https://yusyer174.github.io/');
await writeFile(join(output,'browser-audit.json'), JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
assert.deepEqual(report.errors, [], 'Browser checks failed; consult audit artifact');
