import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium,expect} from '@playwright/test';
await mkdir('.qa',{recursive:true});
const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const url=process.env.STORE_URL||'http://127.0.0.1:3000';
const errors=[],checks=[];page.on('pageerror',e=>errors.push(e.message));
const pass=name=>{checks.push(name);console.log('PASS '+name);};
try{
 await page.goto(url,{waitUntil:'networkidle'});
 await page.locator('.testimonials').scrollIntoViewIfNeeded();
 await page.getByRole('button',{name:'Pause reviews',exact:true}).click();
 await expect(page.locator('.testimonials')).toHaveCSS('background-image','none');
 await expect(page.locator('.testimonials-scene-space')).toHaveCount(0);
 pass('Testimonials have a plain background and no photo spacer');
 for(const width of [1920,1440,900,390,320]){
  await page.setViewportSize({width,height:1000});
  const layout=await page.locator('.testimonials').evaluate(el=>{
   const heading=el.querySelector('.testimonials-heading').getBoundingClientRect(),rows=el.querySelector('.testimonials-rows').getBoundingClientRect();
   return{gap:rows.top-heading.bottom,mask:getComputedStyle(el.querySelector('.testimonials-rows')).maskImage,before:getComputedStyle(el.querySelector('.testimonials-rows'),'::before').display,after:getComputedStyle(el.querySelector('.testimonials-rows'),'::after').display,background:getComputedStyle(el,'::before').backgroundImage};
  });
  assert(layout.gap>=0&&layout.gap<=40,`Compact heading gap at ${width}: ${layout.gap}`);
  assert.equal(layout.background,'none');
  assert.equal(layout.mask,'none');assert.equal(layout.before,'none');assert.equal(layout.after,'none');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow at ${width}`);
  assert(await page.locator('.testimonials').evaluate(el=>el.scrollHeight<=el.clientHeight+1),`No clipped section content at ${width}`);
  await expect(page.locator('.review-marquee:visible')).toHaveCount(width<=700?1:2);
  await expect(page.locator('.review-marquee-group:not(.marquee-copy) .review-card:visible')).toHaveCount(8);
  if([1440,900,390].includes(width)){
   await page.locator('.testimonials').scrollIntoViewIfNeeded();await page.waitForTimeout(1000);
   await page.evaluate(()=>{document.querySelector('.header').style.visibility='hidden';document.querySelector('.skip-link').style.visibility='hidden';document.activeElement?.blur();});
   await page.locator('.testimonials').screenshot({path:`.qa/testimonials-plain-${width}.png`});
   await page.evaluate(()=>{document.querySelector('.header').style.visibility='';document.querySelector('.skip-link').style.visibility='';});
  }
 }
 pass('Compact layouts at five widths, no edge fade or clipping, and all eight reviews available');
 await page.getByRole('button',{name:'Play reviews',exact:true}).click();await page.mouse.move(0,0);
 await expect(page.locator('.review-marquee-track').first()).toHaveCSS('animation-play-state','running');
 await page.locator('.review-marquee').first().hover();
 await expect(page.locator('.review-marquee-track').first()).toHaveCSS('animation-play-state','paused');
 pass('Review scrolling, Play/Pause and hover pause remain functional');
 await page.goto(url+'/our-story',{waitUntil:'networkidle'});
 await expect(page.locator('.testimonials-story')).toHaveCSS('background-image','none');
 assert.equal(await page.locator('.testimonials-story').evaluate(el=>getComputedStyle(el,'::before').backgroundImage),'none');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(page.locator('.review-marquee-track').first()).toHaveCSS('animation-name','none');
 await expect(page.locator('.marquee-copy').first()).toBeHidden();
 await expect(page.locator('.testimonials-rows')).toHaveCSS('mask-image','none');
 assert.deepEqual(errors,[]);
 pass('Our Story uses the same plain background and reduced motion works');
 await writeFile('.qa/testimonial-photo-results.json',JSON.stringify({checks,errors},null,2));
}finally{await browser.close();}
