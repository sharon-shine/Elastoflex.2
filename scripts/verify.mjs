import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';

await mkdir('.qa', { recursive: true });
const browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'msedge' } : {}) });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const errors = [];
const requests = [];
page.on('pageerror', e => errors.push(e.message));
page.on('response', r => { if (r.status() >= 400) requests.push(`${r.status()} ${r.url()}`); });
const checks = [];
function passed(name) { checks.push(name); console.log(`PASS ${name}`); }
const url = process.env.STORE_URL || 'http://127.0.0.1:3000';

try {
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Better nights.Brighter days.');
  await page.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
  assert(await page.evaluate(() => document.fonts.check('500 16px "Plus Jakarta Sans"')));
  passed('Home, all local image assets and self-hosted font load');

  await expect(page.locator('.product-card')).toHaveCount(3);
  await page.getByRole('button', { name: 'Orthopedic', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(1);
  await expect(page.locator('.product-card h3')).toHaveText('Ortho Balance');
  await page.getByRole('button', { name: 'Hybrid', exact: true }).click();
  await expect(page.locator('.product-card h3')).toHaveText('Luxe Hybrid');
  await page.getByRole('button', { name: 'All mattresses', exact: true }).click();
  passed('Catalog category filters');

  await page.getByRole('button', { name: 'Shop The Original', exact: true }).click();
  let dialog = page.getByRole('dialog', { name: 'Make yourself comfortable' });
  await expect(dialog.getByRole('button', { name: /^Queen/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(dialog.locator('.detail-price strong')).toHaveText('₹ 22,499');
  await dialog.getByRole('button', { name: /^King/ }).click();
  await expect(dialog.locator('.detail-price strong')).toHaveText('₹ 26,248');
  await dialog.getByRole('button', { name: 'Medium firm', exact: true }).click();
  await dialog.getByRole('button', { name: 'Add to bag' }).click();
  dialog = page.getByRole('dialog');
  await expect(dialog.locator('.bag-item p')).toHaveText('King · Medium firm');
  await dialog.getByRole('button', { name: 'Increase The Original quantity' }).click();
  await expect(dialog.locator('.bag-total strong')).toHaveText('₹ 52,496');
  passed('Product size, firmness, add-to-bag and quantity totals');

  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open shopping bag, 2 items' }).click();
  dialog = page.getByRole('dialog');
  await expect(dialog.locator('.bag-total strong')).toHaveText('₹ 52,496');
  await dialog.getByRole('button', { name: 'Decrease The Original quantity' }).click();
  await expect(dialog.locator('.bag-total strong')).toHaveText('₹ 26,248');
  passed('Bag survives reload and quantities update');

  await dialog.getByRole('button', { name: 'Continue to demo checkout' }).click();
  await dialog.getByRole('button', { name: 'Complete demo checkout' }).click();
  await expect(dialog.getByLabel('Full name')).toBeVisible();
  await dialog.getByLabel('Full name').fill('Preview Shopper');
  await dialog.getByLabel('Email address').fill('preview@example.com');
  await dialog.getByLabel('Delivery address').fill('123 Sample Street');
  await dialog.getByLabel('City', { exact: true }).fill('Mumbai');
  await dialog.getByLabel('PIN code').fill('123');
  await dialog.getByRole('button', { name: 'Complete demo checkout' }).click();
  await expect(dialog.getByLabel('PIN code')).toBeVisible();
  await dialog.getByLabel('PIN code').fill('400001');
  await page.screenshot({ path: '.qa/checkout-desktop.png' });
  await dialog.getByRole('button', { name: 'Complete demo checkout' }).click();
  await expect(dialog.getByText('You’re all set for the preview.')).toBeVisible();
  assert(!await page.evaluate(() => JSON.stringify(localStorage).includes('preview@example.com')));
  await dialog.getByRole('button', { name: 'Keep exploring' }).click();
  passed('Demo checkout validates required fields/PIN, completes and saves no personal data');

  await page.getByRole('button', { name: 'Search mattresses' }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox', { name: 'Search products' }).fill('no-such-mattress');
  await expect(dialog.getByText('No matches just yet.')).toBeVisible();
  await dialog.getByRole('textbox', { name: 'Search products' }).fill('hybrid');
  await expect(dialog.locator('.search-results>button')).toHaveCount(1);
  await dialog.getByRole('button', { name: /Luxe Hybrid/ }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Luxe Hybrid' })).toBeVisible();
  await page.keyboard.press('Escape');
  passed('Search results, empty state and opening a product');

  await page.getByRole('button', { name: 'Search mattresses' }).click();
  for (let index = 0; index < 12; index++) {
    await page.keyboard.press('Tab');
    assert(await page.evaluate(() => !!document.activeElement?.closest('dialog')));
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Search mattresses' })).toBeFocused();
  passed('Modal focus trap, Escape dismissal and focus restoration');

  await page.getByRole('button', { name: 'Take the sleep quiz' }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'On my side', exact: true }).click();
  await dialog.getByRole('button', { name: 'Soft & cushioning', exact: true }).click();
  await dialog.getByRole('button', { name: 'The full upgrade', exact: true }).click();
  await expect(dialog.getByRole('heading', { name: 'Meet Luxe Hybrid.' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Take the quiz again' }).click();
  await dialog.getByRole('button', { name: 'On my back', exact: true }).click();
  await dialog.getByRole('button', { name: 'Somewhere in between', exact: true }).click();
  await dialog.getByRole('button', { name: 'Everyday essentials', exact: true }).click();
  await expect(dialog.getByRole('heading', { name: 'Meet Ortho Balance.' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Explore my match' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Ortho Balance' })).toBeVisible();
  await page.keyboard.press('Escape');
  passed('Quiz recommendations, restart and product handoff');

  await page.getByRole('button', { name: 'Compare mattresses', exact: true }).first().click();
  await expect(page.locator('.compare-grid>div')).toHaveCount(3);
  await page.getByRole('dialog').getByRole('button', { name: 'Choose Luxe Hybrid' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Luxe Hybrid' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByText('Which size should I choose?', { exact: true }).click();
  await expect(page.locator('details[open]')).toHaveCount(1);
  passed('Comparison and FAQ disclosure');

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(documentWidth <= width, `Horizontal overflow at ${width}: ${documentWidth}`);
  }
  passed('No horizontal overflow at 320, 390, 768, 1024 and 1440 px');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Mattresses', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Shop The Original', exact: true }).click();
  await page.screenshot({ path: '.qa/product-mobile.png' });
  await page.keyboard.press('Escape');
  passed('Mobile menu, catalog navigation and product selector');

  await page.getByRole('button', { name: 'Open shopping bag, 1 item' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Remove', exact: true }).click();
  await expect(page.getByRole('dialog').getByText('Good nights are waiting.')).toBeVisible();
  await page.keyboard.press('Escape');
  passed('Remove item and empty bag state');

  await page.locator('details[open] summary').click();
  await page.evaluate(() => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); });
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: '.qa/mobile.png', fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: '.qa/desktop.png', fullPage: true });
  await page.screenshot({ path: '.qa/hero-desktop.png' });
  assert.deepEqual(errors, [], 'Browser runtime errors');
  assert.deepEqual(requests, [], 'Failed resources');
  passed('Zero browser runtime errors or failed resources');
  await writeFile('.qa/results.json', JSON.stringify({ checks, errors, requests }, null, 2));
  console.log(`Verified ${checks.length} checks.`);
} finally { await browser.close(); }
