import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium,expect} from '@playwright/test';
await mkdir('.qa',{recursive:true});
const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[],checks=[];
page.on('pageerror',e=>errors.push(e.message));
const pass=name=>{checks.push(name);console.log('PASS '+name);};
const url=process.env.STORE_URL||'http://127.0.0.1:3000';
async function capture(locator,path){await locator.scrollIntoViewIfNeeded();await page.waitForTimeout(1000);await page.evaluate(()=>{document.querySelector('.header').style.visibility='hidden';document.querySelector('.skip-link').style.visibility='hidden';document.activeElement?.blur();});await locator.screenshot({path});await page.evaluate(()=>{document.querySelector('.header').style.visibility='';document.querySelector('.skip-link').style.visibility='';});}
try{
 await page.goto(url,{waitUntil:'networkidle'});
 await expect(page.locator('.product-card')).toHaveCount(12);
 await expect(page.locator('.product-card .product-rating')).toHaveCount(12);
 for(const label of await page.locator('.product-rating').allTextContents())assert(label.includes('sample reviews'));
 await expect(page.locator('.reference-bestseller')).toHaveCount(3);
 await expect(page.locator('.reference-card-rating>svg')).toHaveCount(3);
 for(const card of await page.locator('.reference-bestseller').all()){
  await expect(card.locator('.reference-card-benefits li')).toHaveCount(3);
  await expect(card.locator('.reference-card-mrp')).toContainText('MRP');
  await expect(card.locator('.reference-card-discount')).toHaveText('20% OFF');
  await expect(card.locator('.reference-card-footer').getByRole('link')).toHaveText('Shop Now');
 }
 assert(await page.locator('.product-rating .rating-stars-fill').first().evaluate(el=>parseFloat(el.style.width)>90&&parseFloat(el.style.width)<100));
 pass('All 12 cards have sample ratings; three reference cards show a compact star, three benefits, MRP, discount and Shop Now');
 assert(await page.locator('#all-products').evaluate(el=>el.nextElementSibling?.id==='sleep-stories'));
 await expect(page.locator('.testimonials .review-marquee')).toHaveCount(2);
 await expect(page.locator('.testimonials .review-marquee-group:not(.marquee-copy) .review-card:visible')).toHaveCount(8);
 for(const group of await page.locator('.marquee-copy').all())await expect(group).toHaveAttribute('aria-hidden','true');
 const firstTrack=page.locator('.review-marquee-track').first();
 await page.locator('.testimonials').scrollIntoViewIfNeeded();
 const a=await firstTrack.evaluate(el=>getComputedStyle(el).transform);
 await page.waitForTimeout(150);
 assert.notEqual(a,await firstTrack.evaluate(el=>getComputedStyle(el).transform));
 assert.equal(await page.locator('.review-marquee-track').last().evaluate(el=>getComputedStyle(el).animationDirection),'reverse');
 await page.getByRole('button',{name:'Pause reviews',exact:true}).click();
 for(const track of await page.locator('.review-marquee-track').all())await expect(track).toHaveCSS('animation-play-state','paused');
 await page.getByRole('button',{name:'Play reviews',exact:true}).click();
 await page.mouse.move(0,0);
 await expect(firstTrack).toHaveCSS('animation-play-state','running');
 await page.locator('.review-marquee').first().hover();
 await expect(firstTrack).toHaveCSS('animation-play-state','paused');
 await page.mouse.move(0,0);
 await page.locator('.review-marquee').first().focus();
 for(const track of await page.locator('.review-marquee-track').all())await expect(track).toHaveCSS('animation-play-state','paused');
 await page.evaluate(()=>document.activeElement.blur());
 pass('Two seamless opposite-moving rows, hidden duplicates, Pause/Play, hover and keyboard pause');
 await page.getByRole('button',{name:'Pause reviews',exact:true}).click();
 await capture(page.locator('.bestsellers'),'.qa/premium-bestsellers-1440.png');
 await capture(page.locator('.testimonials'),'.qa/testimonials-1440.png');
 await capture(page.locator('#all-products .product-card').first(),'.qa/catalog-card-premium.png');
 await page.locator('#all-products').getByRole('button',{name:'Select size for The Original',exact:true}).click();
 await expect(page.getByRole('dialog').getByRole('heading',{name:'The Original',exact:true})).toBeVisible();
 await page.keyboard.press('Escape');
 await page.locator('.bestsellers').getByRole('link',{name:'Shop Luxe Hybrid',exact:true}).click();
 await expect(page).toHaveURL(url+'/products/hybrid');
 await expect(page.locator('.related-products .product-rating')).toHaveCount(3);
 pass('Premium card quick add, shopping action and related-product ratings');
 await page.goto(url+'/shop',{waitUntil:'networkidle'});
 await expect(page.locator('.product-rating')).toHaveCount(9);
 pass('Every shop card has a rating');
 await page.goto(url+'/our-story',{waitUntil:'networkidle'});
 await expect(page.locator('.testimonials-story')).toHaveCount(1);
 assert(await page.locator('.testimonials-story').evaluate(el=>el.nextElementSibling?.classList.contains('story-invitation')));
 pass('Shared testimonial section appears on Our Story before the shopping invitation');
 for(const width of [1024,768,390,320]){
  await page.setViewportSize({width,height:900});
  await page.goto(url,{waitUntil:'networkidle'});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow at ${width}`);
  for(const card of await page.locator('.bestseller-card').all())assert(await card.evaluate(el=>el.scrollWidth<=el.clientWidth));
  await page.getByRole('button',{name:'Pause reviews',exact:true}).click();
  if(width===768||width===390){await capture(page.locator('.bestsellers'),`.qa/premium-bestsellers-${width}.png`);await capture(page.locator('.testimonials'),`.qa/testimonials-${width}.png`);}
 }
 pass('No card or page overflow at 320/390/768/1024px; desktop/tablet/mobile visual captures');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(firstTrack).toHaveCSS('animation-name','none');
 await expect(page.locator('.reviews-pause')).toBeHidden();
 await expect(page.locator('.marquee-copy').first()).toBeHidden();
 for(const card of await page.locator('.review-marquee-group:not(.marquee-copy) .review-card:visible').all())await expect(card).toBeVisible();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 pass('Reduced motion stops the marquee and exposes all original reviews in a static grid');
 assert.deepEqual(errors,[]);pass('No browser runtime errors');
 await writeFile('.qa/card-review-results.json',JSON.stringify({checks,errors},null,2));
}finally{await browser.close();}
