import assert from 'node:assert/strict';
import { mkdir,writeFile } from 'node:fs/promises';
import { chromium,expect } from '@playwright/test';

const url=process.env.STORE_URL||'http://127.0.0.1:3000';
await mkdir('.qa',{recursive:true});
const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
const context=await browser.newContext();
const page=await context.newPage();
const errors=[],failedImages=[],checks=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('response',r=>{if(r.url().includes('/images/brochure/') && r.status()>=400)failedImages.push(r.url());});
const pass=label=>{checks.push(label);console.log('PASS '+label);};
const visit=async path=>{await page.goto(url+path,{waitUntil:'networkidle'});};
const closeDialog=async()=>{await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);};
const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Page must not scroll horizontally: ${page.url()} at ${(await page.viewportSize()).width}px`);
try {
 for(const width of (process.env.SHOPPING_SKIP_LAYOUT ? [] : [1440,900,700,430,390,360,320])){
  await page.setViewportSize({width,height:width>700?1000:844});
  for(const [path,name] of [['/','home'],['/shop','shop'],['/products/luminous','product'],['/our-story','story'],['/contact','contact']]){
   await visit(path);await noOverflow();
   assert(await page.locator('h1').count()===1,'One page heading');
   if(name==='home'){
    await expect(page.locator('.market-home-grid .market-product')).toHaveCount(4);
    const firstPrice=await page.locator('.storefront-hero-shop').boundingBox();
    if([1440,390].includes(width))assert(firstPrice.y+firstPrice.height<(width>700?900:844),'Hero product price and shopping link visible on first screen');
    if(width<=700){
     const card=await page.locator('.market-home-grid .market-product').first().boundingBox();
     assert(card.y<760,'Mattress photographs begin on the first mobile screen');
     assert.equal(await page.locator('.market-home-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),2);
    }
   }
   if(name==='shop')await expect(page.locator('.market-catalog-grid .market-product')).toHaveCount(9);
   if(width<=700 && name==='shop'){
    assert.equal(await page.locator('.market-catalog-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),2);
   }
   if(width<=700 && name==='product'){
    assert.equal(await page.locator('.market-purchase-bar').evaluate(el=>getComputedStyle(el).position),'fixed');
    const bar=await page.locator('.market-purchase-bar').boundingBox();assert(bar.y+bar.height<=845);
   }
   if([1440,390].includes(width))await page.screenshot({path:`.qa/shopping-${name}-${width}.png`});
  }
 }
 if(!process.env.SHOPPING_SKIP_LAYOUT)pass('Home, listing, product, story and contact layouts at seven widths; first-screen prices and two-column mobile listings');
 await page.setViewportSize({width:1440,height:1000});await visit('/');
 await page.getByRole('button',{name:'Show collection 2',exact:true}).click();
 await expect(page.locator('.market-promo-copy h2')).toContainText('More comfort.');
 await page.getByRole('button',{name:'Show collection 1',exact:true}).click();
 await expect(page.getByRole('heading',{level:1})).toContainText(/Better sleep\.|Better support\.|Your room\.|Pure comfort\./);
 for(const selector of ['.premium-benefits','.premium-finder','.premium-story','.market-science','.testimonials','.premium-closing'])await expect(page.locator(selector)).toBeVisible();
 await page.getByRole('button',{name:'Pause reviews',exact:true}).click();
 await expect(page.locator('.review-marquee-track').first()).toHaveCSS('animation-play-state','paused');
 await page.getByRole('button',{name:'Play reviews',exact:true}).click();
 await expect(page.locator('.review-marquee-track').first()).toHaveCSS('animation-play-state','running');
 await page.locator('.premium-closing').getByRole('button',{name:'Help me find my mattress',exact:true}).click();
 await expect(page.getByRole('dialog')).toBeVisible();await closeDialog();
 pass('Premium hero, restored story, benefits, finder, reviews and closing section; pause/play and quiz controls');
 await page.getByRole('textbox',{name:'Search products, comfort and more'}).fill('Vega');
 await page.locator('.market-search').getByRole('button',{name:'Search products',exact:true}).click();
 await page.waitForURL('**/shop?q=Vega');await expect(page.locator('.market-catalog-grid .market-product')).toHaveCount(1);
 pass('Promotion controls and header search navigate to the correct products');
 await visit('/shop?category=Natural%20latex&feel=Firmer');
 await expect(page.locator('.market-catalog-grid .market-product')).toHaveCount(3);
 await page.getByRole('combobox',{name:'Sort products'}).selectOption('price-high');
 assert((await page.locator('.market-catalog-grid h3').first().innerText()).startsWith('Pegasus'));
 await page.getByRole('textbox',{name:'Search this collection'}).fill('zzzzzz');
 await expect(page.getByRole('heading',{name:'No products found'})).toBeVisible();
 await page.getByRole('button',{name:'Clear filters',exact:true}).click();
 await expect(page.locator('.market-catalog-grid .market-product')).toHaveCount(9);
 pass('Combined category, feel, sorting and search filters, plus empty-state recovery');
 await visit('/shop');
 await page.getByRole('button',{name:'Save Luminous to favourites',exact:true}).click();await page.reload({waitUntil:'networkidle'});
 await expect(page.getByRole('button',{name:'Remove Luminous from favourites',exact:true})).toHaveAttribute('aria-pressed','true');
 pass('Favourites persist across reloads');
 await page.getByRole('button',{name:'Select size for Luminous',exact:true}).click();
 const quick=page.getByRole('dialog');await expect(quick).toBeVisible();
 await quick.getByRole('button',{name:'Double 135 × 190 cm',exact:true}).click();
 await quick.getByRole('button',{name:'Add to cart',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('Luminous');
 await expect(page.getByRole('dialog')).toContainText('Double');
 await expect(page.getByRole('dialog')).toContainText('27,363');
 await closeDialog();await page.reload({waitUntil:'networkidle'});
 await page.getByRole('button',{name:'Open shopping cart, 1 item',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('Double');
 await page.getByRole('button',{name:'Increase Luminous quantity',exact:true}).click();
 await expect(page.locator('.bag-total')).toContainText('54,726');
 await page.getByRole('button',{name:'Remove',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('Your cart is empty');await closeDialog();
 pass('Quick size selection, exact size pricing, persistent cart, quantity totals and removal');
 await visit('/products/universe');
 await page.getByRole('button',{name:'Add to cart',exact:true}).click();await closeDialog();
 await visit('/products/luminous');
 await page.getByRole('button',{name:'View photo 2',exact:true}).click();
 await expect(page.locator('.market-gallery-main img')).toHaveAttribute('src','/images/brochure/luminous-detail.webp');
 await page.getByRole('button',{name:'Enlarge Luminous image 2',exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();await closeDialog();
 await page.getByRole('tab',{name:'Specifications',exact:true}).click();
 await expect(page.getByRole('tabpanel')).toContainText('15 cm');
 await page.getByRole('tab',{name:'Specifications',exact:true}).press('ArrowRight');
 await expect(page.getByRole('tab',{name:'Description',exact:true})).toHaveAttribute('aria-selected','true');
 await page.getByRole('textbox',{name:'Delivery PIN code'}).fill('686012');await page.getByRole('button',{name:'Check',exact:true}).click();
 await expect(page.locator('.market-delivery [role=status]')).toContainText('confirm delivery availability');
 await page.getByRole('button',{name:'King 150 × 200 cm',exact:true}).click();
 await expect(page.locator('.market-pdp-price')).toContainText('32,835');
 await page.getByRole('button',{name:'Increase quantity',exact:true}).click();
 await expect(page.locator('.market-purchase-bar')).toContainText('65,670');
 await page.getByRole('button',{name:/^Buy now/}).click();
 await expect(page.getByRole('dialog')).toContainText('Demo checkout');
 await expect(page.getByRole('dialog')).toContainText('65,670');
 await expect(page.locator('.market-checkout-products')).not.toContainText('Universe');
 await page.getByRole('textbox',{name:'Full name',exact:true}).fill('Demo Shopper');
 await page.getByRole('textbox',{name:'Email address',exact:true}).fill('demo@example.com');
 await page.getByRole('textbox',{name:'Delivery address',exact:true}).fill('123 Preview Street');
 await page.getByRole('textbox',{name:'City',exact:true}).fill('Kottayam');
 await page.getByRole('textbox',{name:'PIN code',exact:true}).fill('686012');
 await page.getByRole('button',{name:'Complete demo checkout',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('No order was placed');await closeDialog();
 pass('Gallery and zoom, keyboard tabs, delivery PIN entry, live price, Buy now without changing the existing cart, and complete demo checkout');
 await page.setViewportSize({width:390,height:844});await visit('/shop');
 await page.getByRole('button',{name:'Filters',exact:true}).click();
 await page.getByRole('dialog').getByRole('radio',{name:'Natural latex',exact:true}).check();
 await page.getByRole('dialog').getByRole('radio',{name:'Firmer',exact:true}).check();
 await page.getByRole('dialog').getByRole('button',{name:'Show 3 products',exact:true}).click();
 await expect(page.locator('.market-catalog-grid .market-product')).toHaveCount(3);await noOverflow();
 await page.getByRole('button',{name:'Open navigation',exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();await closeDialog();
 await page.getByRole('button',{name:'Find my mattress',exact:true}).first().click();
 for(const option of ['On my side','Soft & cushioning','The full upgrade'])await page.getByRole('dialog').getByRole('button',{name:option,exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('Sirius');await closeDialog();
 pass('Mobile filter sheet, navigation and mattress finder work');
 await visit('/');
 const comfortChoices=page.getByRole('group',{name:'Choose mattress comfort',exact:true});
 await comfortChoices.getByRole('button',{name:'Medium',exact:true}).click();
 await expect(page.locator('.market-home-grid .market-product')).toHaveCount(2);
 await expect(page.locator('.market-home-grid')).toContainText('Luminous');
 await expect(page.locator('.market-home-grid')).toContainText('Polaris');
 await comfortChoices.getByRole('button',{name:'Firmer',exact:true}).click();
 await expect(page.locator('.market-home-grid .market-product')).toHaveCount(2);
 await expect(page.locator('.market-home-grid')).toContainText('Universe');
 await comfortChoices.getByRole('button',{name:'All comfort',exact:true}).click();
 await expect(page.locator('.market-home-grid .market-product')).toHaveCount(4);
 await page.getByRole('tab',{name:'7-zone support',exact:true}).click();
 await expect(page.locator('.comfort-craft img')).toHaveAttribute('src',/latex-core\.webp/);
 await expect(page.locator('#material-story')).toContainText('Support that knows');
 await page.getByRole('tab',{name:'7-zone support',exact:true}).press('ArrowRight');
 await expect(page.getByRole('tab',{name:'Breathable cover',exact:true})).toHaveAttribute('aria-selected','true');
 await expect(page.locator('#material-story')).toContainText('Climazone');
 await page.getByRole('tab',{name:'Breathable cover',exact:true}).press('Home');
 await expect(page.getByRole('tab',{name:'Natural latex',exact:true})).toHaveAttribute('aria-selected','true');
 await expect(page.locator('.comfort-craft img')).toBeVisible();
 pass('Homepage comfort filters show the correct products; material imagery, copy and accessible tabs update together');
 for(const width of [320,390,700]){
  await page.setViewportSize({width,height:844});await visit('/shop');
  const toggle=page.getByRole('button',{name:'Open product search',exact:true});await toggle.click();
  const search=page.getByRole('textbox',{name:'Search products, comfort and more',exact:true});
  await expect(search).toBeFocused();await noOverflow();
  await search.press('Escape');await expect(toggle).toBeFocused();await expect(search).toBeHidden();
  await toggle.click();await search.fill('Polaris');await search.press('Enter');
  await page.waitForURL('**/shop?q=Polaris');
  await expect(page.locator('.market-catalog-grid .market-product')).toHaveCount(1);
  await expect(page.getByRole('button',{name:'Open product search',exact:true})).toHaveAttribute('aria-expanded','false');
  await noOverflow();
 }
 pass('Mobile search opens with focus, closes with Escape, returns focus and navigates at 320, 390 and 700 px');
 await page.setViewportSize({width:390,height:844});await visit('/products/luminous');
 await page.getByRole('button',{name:'King 150 × 200 cm',exact:true}).click();
 await page.getByRole('button',{name:/^Buy now/}).click();
 await expect(page.getByRole('dialog')).toContainText('32,835');await noOverflow();
 const checkoutButton=page.getByRole('button',{name:'Complete demo checkout',exact:true});
 await checkoutButton.scrollIntoViewIfNeeded();await expect(checkoutButton).toBeInViewport();await closeDialog();
 pass('Mobile Buy now carries the selected size price into a usable checkout sheet');
 for(const id of ['luminous','universe','polaris','vega','sirius','pegasus','topper','adjustable','headboard']){
  await visit('/products/'+id);
  for(const src of await page.locator('.market-thumbnails img').evaluateAll(imgs=>imgs.map(i=>i.getAttribute('src')))){
   const response=await context.request.get(url+src);assert(response.ok(),'Gallery asset '+src);
  }
 }
 pass('All nine product pages and every brochure gallery asset load');
 await page.emulateMedia({reducedMotion:'reduce'});await visit('/');await noOverflow();
 await expect(page.locator('.review-marquee-track').first()).toHaveCSS('animation-name','none');
 await expect(page.getByRole('heading',{level:1})).toBeVisible();
 const touchContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  const touchPage=await touchContext.newPage();
  await touchPage.goto(url,{waitUntil:'networkidle'});
  const touchFeel=touchPage.getByRole('group',{name:'Choose mattress comfort',exact:true}).getByRole('button',{name:'Medium',exact:true});
  await touchFeel.tap();
  await expect(touchPage.locator('.market-home-grid .market-product')).toHaveCount(2);
  await touchPage.locator('.market-home-grid').getByRole('link',{name:'View Luminous',exact:true}).tap();
  await expect(touchPage.locator('h1')).toContainText('Luminous');
  await touchPage.getByRole('button',{name:/^Buy now/}).tap();
  await expect(touchPage.getByRole('dialog')).toContainText('Demo checkout');
  assert(await touchPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  pass('Native phone touch: choose comfort, open a product and Buy now without page overflow');
 } finally {await touchContext.close();}
 assert.deepEqual(errors,[]);assert.deepEqual(failedImages,[]);
 await writeFile('.qa/shopping-results.json',JSON.stringify({checks,errors,failedImages},null,2));
 pass('Reduced motion, no browser errors and no missing brochure images');
} finally {await browser.close();}
