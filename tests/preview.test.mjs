import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

test('render the main flow at desktop and phone sizes', {timeout: 50000}, async t => {
  const port = 21000 + process.pid % 10000;
  const origin = 'http://127.0.0.1:' + port;
  const app = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort']);
  t.after(() => app.kill());
  for (let i = 0; i < 100; i++) {
    if (app.exitCode !== null) throw Error('Local server exited');
    if (await fetch(origin).then(r => r.ok).catch(() => false)) break;
    await sleep(100);
  }
  const browser = await chromium.launch({channel: 'chrome', args: ['--enable-unsafe-swiftshader']});
  t.after(() => browser.close());
  for (const width of [1280, 390]) {
    const page = await browser.newPage({viewport: {width, height: 860}, serviceWorkers: 'block'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const req = route.request();
      return req.method() === 'GET' && new URL(req.url()).origin === origin
        ? route.continue() : route.abort();
    });
    await page.goto(origin, {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => document.body.innerText.trim().length > 40, null, {timeout: 9000});
    for (const selector of ["#services", "#products-sale", "#request-appointment"]) {
      assert.ok(await page.locator(selector).count(), selector);
    }
    assert.ok(await page.locator('button').count() > 0);
    assert.deepEqual(errors, []);
    await page.close();
  }
});
