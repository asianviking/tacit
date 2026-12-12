import { strict as assert } from 'node:assert';
import { chromium } from 'playwright-core';

const origin = process.argv[2] || 'http://127.0.0.1:6006';
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1428, height: 867 }, colorScheme: 'dark' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
  const frame = page.frameLocator('iframe[title="Tacit navbar"]');
  const header = frame.locator('header.top');
  const stories = Object.keys((await (await fetch(origin + '/index.json')).json()).entries);
  assert.ok(stories.length >= 16);
  for (const id of stories) {
    await page.goto(origin + '/iframe.html?viewMode=story&id=' + id);
    const name = id.split('--')[1];
    const expected = { 'ethereum-address': '0xabcd…1234', 'tacit-id': 'tacit1qe…abcdef', 'signed-out': 'Sign in', locked: 'Open wallet', loading: '-', unavailable: '-', 'zero-balance': '$0', masked: '', 'with-activity': '$123,456' };
    await header.waitFor({ timeout: 5000 });
    await header.evaluate(async el => { await el.ownerDocument.fonts.ready; });
    assert.equal(await frame.locator('#wallet').innerText(), expected[name] ?? '$4,387', name);
    const menu = { wallet: '#acct-pop', more: '.sm-p', 'de-fi': '.sn-earn:not(.sn-pay) .sn-earn-links', pay: '.sn-pay .sn-earn-links' }[name];
    if (menu) assert.ok(await frame.locator(menu).isVisible(), name);
    if (name === 'connected') {
      await frame.locator('#wallet').press('Enter');
      assert.ok(await frame.locator('[data-acct="portfolio"]:focus').count());
      await page.keyboard.press('ArrowDown');
      assert.ok(await frame.locator('[data-acct="wallet"]:focus').count());
      await page.keyboard.press('Escape');
      const wallet = frame.locator('#wallet'), more = frame.locator('.sm > summary');
      const account = frame.locator('#acct-pop'), pages = frame.locator('.sm-p');
      assert.ok(await account.isHidden());
      await wallet.click();
      await page.waitForTimeout(240);
      const bounds = await account.boundingBox();
      await more.hover();
      await page.mouse.down();
      assert.ok(await account.isVisible());
      await page.mouse.up();
      assert.equal(await pages.evaluate(el => getComputedStyle(el).animationName), 'menu-height');
      await page.waitForTimeout(240);
      const expanded = await pages.boundingBox();
      assert.equal(expanded.x, bounds.x);
      assert.equal(expanded.y, bounds.y);
      assert.ok(expanded.height > bounds.height);
      await wallet.click();
      assert.equal(await account.evaluate(el => getComputedStyle(el).animationName), 'menu-height');
      await page.keyboard.press('Escape');
      await frame.locator('.sn-earn:not(.sn-pay) summary').hover();
      await frame.locator('.sn-pay summary').hover();
      assert.equal(await frame.locator('.sn-pay .sn-earn-links').evaluate(el => getComputedStyle(el).animationName), 'none');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await more.click();
      assert.equal(await pages.evaluate(el => getComputedStyle(el).animationDuration), '0s');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
    if (name.endsWith('-activity') || name === 'activity-dialog') {
      const dialog = frame.locator('#sheet-act');
      const mixed = name === 'activity-dialog';
      const history = name === 'with-activity';
      assert.equal(await frame.locator('#act-n').isVisible(), !history);
      if (!mixed) await frame.locator('#act').click();
      assert.ok(await dialog.isVisible());
      assert.equal(await dialog.locator('.actr').count(), mixed ? 4 : 2);
      assert.equal(await dialog.locator('.actr.fin').count(), history || mixed ? 2 : 0);
      if (mixed) {
        await dialog.locator('#act-clear').click();
        assert.equal(await dialog.locator('.actr').count(), 2);
        assert.equal(await frame.locator('#act-n').textContent(), '2');
      }
      await page.keyboard.press('Escape');
      assert.ok(await dialog.isHidden());
    }
    if (name === 'with-activity') {
      for (const width of [1428, 1092, 932, 931, 832, 712, 641, 640, 572, 571, 390, 320]) {
        await page.setViewportSize({ width, height: 867 });
        const overlaps = await header.evaluate(async el => {
          await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
          const controls = el.querySelectorAll('.brand,.sn>a,.sn-earn>summary,.sm>summary,#act,#hold-tot,#wallet');
          let right = 0;
          return [...controls].filter(control => {
            const box = control.getBoundingClientRect();
            if (!box.width) return false;
            const overlap = box.x < right - 1 || box.right > innerWidth;
            right = box.right;
            return overlap;
          }).map(control => control.id || control.className || control.tagName);
        });
        assert.deepEqual(overlaps, [], 'overlap at ' + width);
      }
      await page.setViewportSize({ width: 1428, height: 867 });
    }
    console.log('ok', name);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
