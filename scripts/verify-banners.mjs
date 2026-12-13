import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';

const url = process.env.STORE_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'msedge' } : {}) });
const checks = [], errors = [], timings = [];
const ids = ['sleep', 'support', 'morning', 'detail'];
const pass = label => { checks.push(label); console.log('PASS ' + label); };
const overflow = async page => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No page overflow');
const swipe = async (session, from, to) => {
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y: 320 }] });
  for (let i = 1; i <= 10; i++) await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from + (to - from) * i / 10, y: 320 }] });
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
};
await mkdir('.qa', { recursive: true });
try {
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await phone.newPage();
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  const carousel = page.getByRole('region', { name: 'Elastoflex comfort campaigns', exact: true });
  await expect(carousel).toHaveAttribute('data-active-banner', 'sleep');
  await expect(page.locator('.banner-scene-sleep img')).toHaveAttribute('src', /sleeping-comfort-blue/);
  await expect(page.getByRole('button', { name: /Pause banners|Play banners/ })).toHaveCount(0);
  await expect(page.locator('.banner-scene-support img')).toHaveAttribute('src', /zoned-support/);
  await expect(page.locator('.home-campaign img[src*="floating-mattress"]')).toHaveCount(0);
  await page.waitForFunction(() => [...document.querySelectorAll('.banner-scene img')].every(img => img.complete && img.naturalWidth > 0));
  await page.locator('[data-banner-index="3"]').tap();
  await page.locator('[data-banner-index="0"]').tap();
  await expect(carousel).toHaveAttribute('data-rotating', 'true');
  let previousTime = Date.now();
  for (const id of ['support', 'morning', 'detail', 'sleep']) {
    await expect(carousel).toHaveAttribute('data-active-banner', id, { timeout: 4700 });
    const now = Date.now(); timings.push(now - previousTime); previousTime = now;
  }
  assert(timings.every(ms => ms >= 2300 && ms < 4700), 'Phone banners rotate at three-second intervals');
  pass('Real mobile context: sleeping woman first, new feature banner second, no pause/play control, complete automatic loop');

  const session = await phone.newCDPSession(page);
  await swipe(session, 330, 80);
  await expect(carousel).toHaveAttribute('data-active-banner', 'support');
  await expect(carousel).toHaveAttribute('data-active-banner', 'morning', { timeout: 4700 });
  await page.locator('[data-banner-index="0"]').tap();
  await swipe(session, 330, 80);
  await expect(carousel).toHaveAttribute('data-active-banner', 'support');
  await swipe(session, 80, 330);
  await expect(carousel).toHaveAttribute('data-active-banner', 'sleep');
  await page.locator('[data-banner-index="2"]').tap();
  await expect(carousel).toHaveAttribute('data-active-banner', 'morning');
  await page.getByRole('link', { name: 'Shop mattresses', exact: true }).tap();
  await expect(page).toHaveURL(/shop[?]category=Natural%20latex/);
  pass('Phone swipe continues into autoplay; reverse swiping and immediate first-tap shopping work');
  await phone.close();

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  desktop.on('pageerror', error => errors.push(error.message));
  await desktop.goto(url, { waitUntil: 'networkidle' });
  const desktopCarousel = desktop.locator('.home-campaign');
  await desktop.locator('[data-banner-index="3"]').click();
  await desktop.locator('[data-banner-index="0"]').click();
  await desktop.locator('.storefront-hero').hover();
  await expect(desktopCarousel).toHaveAttribute('data-rotating', 'true');
  await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'support', { timeout: 4700 });
  await desktopCarousel.focus(); await desktopCarousel.press('Home');
  await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'support', { timeout: 4700 });
  await desktop.locator('.comfort-craft').scrollIntoViewIfNeeded();
  await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'morning', { timeout: 4700 });
  pass('Autoplay continues during hover, keyboard focus and offscreen scrolling');

  for (const width of [320, 390, 700, 1440]) {
    await desktop.setViewportSize({ width, height: width > 700 ? 900 : 844 });
    for (let index = 0; index < ids.length; index++) {
      await desktop.locator(`[data-banner-index="${index}"]`).click();
      await expect(desktopCarousel).toHaveAttribute('data-active-banner', ids[index]);
      assert(await desktop.locator('h1').count() === 1, 'One primary heading');
      await overflow(desktop);
      const title = await desktop.locator('h1').boundingBox(), shop = await desktop.locator('.storefront-hero-shop').boundingBox();
      assert(title.y + title.height < shop.y, 'Headline stays clear of shopping controls');
      if (index === 1) {
        await expect(desktop.locator('.banner-feature-tags')).toContainText('7-zone support');
        await expect(desktop.locator('.banner-feature-tags')).toContainText('Climazone cover');
        const tags = await desktop.locator('.banner-feature-tags').boundingBox();
        assert(tags.y + tags.height < shop.y, 'Feature labels stay clear of shopping controls');
        await desktop.waitForTimeout(850);
        await desktop.screenshot({ path: `.qa/support-banner-${width}.png` });
      }
    }
  }
  await desktopCarousel.focus(); await desktopCarousel.press('Home');
  await desktopCarousel.press('ArrowLeft'); await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'detail');
  await desktopCarousel.press('ArrowRight'); await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'sleep');
  await desktopCarousel.press('End'); await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'detail');
  await desktop.getByRole('button', { name: 'Next banner', exact: true }).click();
  await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'sleep');
  await desktop.getByRole('button', { name: 'Previous banner', exact: true }).click();
  await expect(desktopCarousel).toHaveAttribute('data-active-banner', 'detail');
  pass('Four campaign layouts at four widths; feature labels, keyboard arrows/Home/End and previous/next buttons');

  const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await reduced.goto(url, { waitUntil: 'networkidle' });
  await reduced.waitForFunction(() => [...document.querySelectorAll('.banner-scene img')].every(img => img.complete && img.naturalWidth > 0));
  await reduced.locator('[data-banner-index="3"]').click();
  await reduced.locator('[data-banner-index="0"]').click();
  await expect(reduced.locator('.home-campaign')).toHaveAttribute('data-active-banner', 'support', { timeout: 4700 });
  await expect(reduced.locator('.banner-scene.is-active')).toHaveCSS('transform', 'none');
  await reduced.screenshot({ path: '.qa/support-banner-reduced.png' });
  assert.deepEqual(errors, []);
  pass('Reduced-motion view removes slide travel while automatic rotation continues; no browser errors');
  await writeFile('.qa/banner-results.json', JSON.stringify({ checks, timings, errors }, null, 2));
} finally { await browser.close(); }
