import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true });
try {
  for (const design of ['warm', 'broschuere']) {
    for (const width of [320, 375, 390, 600, 768, 1024, 1440, 1920]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        return url.hostname === '127.0.0.1' ? route.continue() : route.abort();
      });
      const suffix = design === 'broschuere' ? '#/?design=broschuere' : '#/';
      await page.goto('http://127.0.0.1:4173/andrea-wennecke/' + suffix, { waitUntil: 'domcontentloaded' });
      const root = page.locator(design === 'broschuere' ? '.brochure' : '.warm-home');
      await root.waitFor();
      await page.locator('#contact h2').waitFor();
      assert.equal(await page.locator('#contact a[href="tel:+494514704742"]').count(), 1);
      assert.equal(await page.getByText('Honorar ansehen', { exact: true }).count(), 0);
      assert.equal(await page.locator('#prices').count(), 1);
      assert.equal(await page.locator('#first-session').count(), 0);
      const overflow = async () => page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      let size = await overflow();
      assert.ok(size.scroll <= size.width + 1, design + ' ' + width + 'px overflow: ' + JSON.stringify(size));
      if (design === 'warm' && width < 1024) {
        const menu = page.getByRole('button', { name: 'Menü öffnen' });
        await menu.click();
        await page.locator('#mobile-menu').waitFor({ state: 'visible' });
        await page.getByRole('button', { name: 'Menü schließen' }).click();
      }
      if (design === 'warm') {
        const service = page.locator('#therapy button[aria-expanded]').first();
        await service.click();
        assert.equal(await service.getAttribute('aria-expanded'), 'true');
      } else {
        const service = page.locator('#therapy details').first();
        await service.locator('summary').click();
        assert.equal(await service.evaluate(el => el.open), true);
      }
      size = await overflow();
      assert.ok(size.scroll <= size.width + 1, design + ' ' + width + 'px expanded overflow: ' + JSON.stringify(size));
      console.log('PASS ' + design + ' ' + width + 'px: contact, viewport, therapy interaction');
      await page.close();
    }
  }
} finally {
  await browser.close();
}
