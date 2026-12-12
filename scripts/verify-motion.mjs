import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';

await mkdir('.qa', { recursive: true });
const browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'msedge' } : {}) });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const checks = [];
const errors = [];
page.on('pageerror', e => errors.push(e.message));
const passed = name => { checks.push(name); console.log(`PASS ${name}`); };
const url = process.env.STORE_URL || 'http://127.0.0.1:3000';

try {
  await page.goto(url, { waitUntil: 'networkidle' });
  await expect(page.locator('.hero-description')).toHaveCSS('opacity', '1');
  await expect(page.locator('.hero-title-line>span').last()).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  assert(await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('h1')).fontSize) >= 76));
  await page.screenshot({ path: '.qa/blue-hero-desktop.png' });
  passed('Hero entrance finishes and large display typography is visible');

  await page.mouse.wheel(0, 450);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(420);
  await page.waitForTimeout(900);
  const layers = await page.evaluate(() => {
    const y = selector => new DOMMatrix(getComputedStyle(document.querySelector(selector)).transform).m42;
    const badge = new DOMMatrix(getComputedStyle(document.querySelector('.hero-seal svg')).transform);
    return { scene: y('.hero-scene'), copy: y('.hero-copy'), card: y('.hero-comfort-layer'), badgeRotation: Math.atan2(badge.b, badge.a) * 180 / Math.PI };
  });
  assert(layers.scene > 35, 'Bedroom layer moves at a slower rate than the page');
  assert(layers.copy < -20, 'Headline drifts independently');
  assert(layers.card < layers.copy - 10, 'Comfort card moves at a different rate');
  assert(layers.badgeRotation > 60, 'Circular badge visibly rotates with scroll');
  await page.screenshot({ path: '.qa/blue-hero-scroll.png' });
  passed('Wheel scrolling drives three distinct parallax depths');

  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(900);
  await page.getByRole('link', { name: 'Find your comfort', exact: true }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(950);
  await page.waitForTimeout(800);
  const catalogTop = await page.locator('#mattresses').evaluate(el => el.getBoundingClientRect().top);
  assert(catalogTop >= 85 && catalogTop <= 150, `Catalog clears sticky navigation: ${catalogTop}`);
  passed('Smooth anchor navigation clears the sticky header');

  await page.getByRole('button', { name: 'Search mattresses' }).click();
  const lockedY = await page.evaluate(() => scrollY);
  await page.mouse.move(60, 160);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(300);
  assert(Math.abs(await page.evaluate(() => scrollY) - lockedY) < 2);
  await page.keyboard.press('Escape');
  passed('Dialogs stop background wheel scrolling');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.hero-scene')).toHaveCSS('transform', 'none');
  await expect(page.locator('.hero-copy')).toHaveCSS('transform', 'none');
  await expect(page.locator('.hero-seal svg')).toHaveCSS('transform', 'none');
  assert(!await page.locator('html').evaluate(el => el.classList.contains('lenis')));
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('h1')).toBeVisible();
  passed('Changing reduced-motion preference removes parallax and smooth-wheel interpolation');

  await page.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
  await page.screenshot({ path: '.qa/blue-desktop-full.png', fullPage: true });

  const mobile = await browser.newPage({ viewport: { width: 390, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  mobile.on('pageerror', e => errors.push(e.message));
  await mobile.goto(url, { waitUntil: 'networkidle' });
  await expect(mobile.locator('.hero-description')).toHaveCSS('opacity', '1');
  assert(!await mobile.locator('html').evaluate(el => el.classList.contains('lenis')));
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
  await mobile.screenshot({ path: '.qa/blue-hero-mobile.png' });
  await mobile.getByRole('button', { name: 'Select size for The Original', exact: true }).first().click();
  const mobileDialog = mobile.getByRole('dialog');
  await expect(mobileDialog).toBeVisible();
  const mobileY = await mobile.evaluate(() => scrollY);
  await mobileDialog.evaluate(el => { el.scrollTop = el.scrollHeight; });
  assert(await mobileDialog.evaluate(el => el.scrollTop > 0), 'Tall mobile product dialog scrolls');
  await expect(mobileDialog.getByRole('button', { name: 'Add to bag' })).toBeInViewport();
  assert.equal(await mobile.evaluate(() => scrollY), mobileY);
  await mobile.screenshot({ path: '.qa/blue-product-mobile.png' });
  await mobile.keyboard.press('Escape');
  passed('Touch devices retain native scrolling and tall product dialogs remain usable');

  const noJS = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 } });
  await noJS.goto(url, { waitUntil: 'networkidle' });
  await expect(noJS.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(noJS.locator('.hero-description')).toBeVisible();
  passed('Hero and product content remain visible without JavaScript');

  assert.deepEqual(errors, []);
  await writeFile('.qa/motion-results.json', JSON.stringify({ checks, layers, errors }, null, 2));
  console.log(`Verified ${checks.length} motion checks.`);
} finally { await browser.close(); }
