'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { money } from '../lib/catalog';
import { useStore } from './store-provider';
import { Icon } from './ui';

export const campaignBanners = [
  {
    id: 'sleep', image: '/images/sleeping-comfort-blue.webp',
    alt: 'A woman sleeping peacefully on a softly quilted white mattress',
    eyebrow: 'THE NATURAL LATEX COLLECTION', title: 'Better sleep.', accent: 'By nature.',
    copy: 'Let the day drift away. Discover a naturally comfortable kind of rest.',
  },
  {
    id: 'support', image: '/images/banners/zoned-support.webp',
    alt: 'Campaign cutaway showing ventilated natural latex zones beneath a quilted mattress cover',
    eyebrow: '7-ZONE NATURAL LATEX SUPPORT', title: 'Better support.', accent: 'In every zone.',
    copy: 'Seven support zones, breathable natural latex and a Climazone cover. Thoughtful comfort, layer by layer.',
  },
  {
    id: 'morning', image: '/images/banners/morning-sanctuary.webp',
    alt: 'Campaign bedroom with a quilted white mattress, blue linen and soft morning light',
    eyebrow: 'MAKE ROOM FOR BETTER NIGHTS', title: 'Your room.', accent: 'Your retreat.',
    copy: 'Make a little space for slow mornings and exceptionally comfortable nights.',
  },
  {
    id: 'detail', image: '/images/banners/latex-detail.webp',
    alt: 'Campaign detail of a white quilted mattress cover and ventilated natural latex',
    eyebrow: 'THE BEAUTY IS IN THE DETAILS', title: 'Pure comfort.', accent: 'Inside out.',
    copy: 'Natural latex. Beautifully considered layers. Comfort in every little detail.',
  },
];

const ROTATION_MS = 3000;

export function HomeBanner() {
  const { startQuiz } = useStore();
  const region = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastSwipeAt = useRef(0);
  const recoveryTap = useRef<{ x: number; y: number; target: HTMLElement } | null>(null);
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [loaded, setLoaded] = useState<boolean[]>(campaignBanners.map(() => false));
  const banner = campaignBanners[active];
  const ready = loaded[active] && loaded[(active + 1) % campaignBanners.length];
  const rotating = ready && documentVisible;

  function select(index: number, travel = index >= active ? 1 : -1) {
    const next = (index + campaignBanners.length) % campaignBanners.length;
    if (next === active) return;
    setPrevious(active);
    setDirection(travel);
    setActive(next);
  }

  useEffect(() => {
    const updateVisibility = () => setDocumentVisible(document.visibilityState === 'visible');
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!rotating || !loaded[active] || !loaded[(active + 1) % campaignBanners.length]) return;
    const timeout = window.setTimeout(() => {
      setPrevious(active);
      setDirection(1);
      setActive((active + 1) % campaignBanners.length);
    }, ROTATION_MS);
    return () => window.clearTimeout(timeout);
  }, [active, loaded, rotating]);

  return <section ref={region} className="home-campaign" aria-roledescription="carousel" aria-label="Elastoflex comfort campaigns" tabIndex={0}
    data-active-banner={banner.id} data-rotating={rotating}
    onTouchStartCapture={event => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('a,button');
      const touch = event.touches.length === 1 ? event.touches[0] : null;
      recoveryTap.current = touch && target ? { x: touch.clientX, y: touch.clientY, target } : null;
    }}
    onTouchCancelCapture={() => { recoveryTap.current = null; }}
    onTouchEndCapture={event => {
      const tap = recoveryTap.current, touch = event.changedTouches[0];
      recoveryTap.current = null;
      // Chromium can suppress the first compatibility click after a swipe.
      // Forward only a stationary tap on its original control during that brief window.
      if (tap && touch && Date.now() - lastSwipeAt.current < 900 && Math.abs(touch.clientX - tap.x) < 10 && Math.abs(touch.clientY - tap.y) < 10 && tap.target.contains(event.target as Node)) {
        event.preventDefault(); tap.target.click();
      }
    }}
    onKeyDown={event => {
      const target = event.target as HTMLElement;
      if (target !== event.currentTarget && !target.closest('.banner-dot')) return;
      let next: number | null = null;
      if (event.key === 'ArrowRight') next = active + 1;
      if (event.key === 'ArrowLeft') next = active - 1;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = campaignBanners.length - 1;
      if (next !== null) {
        event.preventDefault(); select(next, event.key === 'ArrowLeft' ? -1 : 1);
        if (target.closest('.banner-dot')) region.current?.querySelector<HTMLButtonElement>(`[data-banner-index="${(next + campaignBanners.length) % campaignBanners.length}"]`)?.focus();
      }
    }}>
    <div className="storefront-hero" data-campaign={banner.id} data-direction={direction}
      onPointerDown={event => {
        if (event.pointerType !== 'touch' || (event.target as HTMLElement).closest('a,button')) return;
        touchStart.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerCancel={() => { touchStart.current = null; }}
      onPointerUp={event => {
        const start = touchStart.current; touchStart.current = null;
        if (!start) return;
        const dx = event.clientX - start.x, dy = event.clientY - start.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          lastSwipeAt.current = Date.now();
          select(active + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
        }
      }}>
      {campaignBanners.map((item, index) => <div key={item.id} className={`banner-scene banner-scene-${item.id} ${index === active ? 'is-active' : index === previous ? 'is-leaving' : ''}`} aria-hidden={index !== active}>
        <Image className="storefront-hero-art" src={item.image} alt={item.alt} width={1672} height={941}
          sizes="(max-width: 700px) 100vw, 75vw" preload={index === 0} loading={index === 0 ? undefined : 'eager'}
          onLoad={() => setLoaded(current => current[index] ? current : current.map((value, i) => i === index ? true : value))}/>
      </div>)}
      <div className="storefront-hero-content" key={banner.id}>
        <span className="storefront-eyebrow">{banner.eyebrow}</span>
        <h1 id="premium-home-title">{banner.title}<br/><span>{banner.accent}</span></h1>
        <p>{banner.copy}</p>
        {banner.id === 'support' && <div className="banner-feature-tags"><span><Icon name="layers" size={13}/>7-zone support</span><span><Icon name="leaf" size={13}/>Natural latex</span><span><Icon name="wind" size={13}/>Climazone cover</span></div>}
      </div>
      <div className="storefront-hero-shop">
        <div className="storefront-price"><span>Mattresses from</span><strong>{money(21890)}</strong><small>Single size · Sample price</small></div>
        <Link className="storefront-primary" href="/shop?category=Natural%20latex">Shop mattresses<Icon name="chevron" size={18}/></Link>
        <button className="storefront-hero-finder" onClick={startQuiz}>Find my perfect feel<Icon name="chevron" size={16}/></button>
      </div>
    </div>
    <div className="banner-controls">
      <span className="banner-position" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true"><strong>{String(active + 1).padStart(2, '0')}</strong><span>/ 04</span></span>
      <div className="banner-pagination" role="group" aria-label="Choose a campaign banner">{campaignBanners.map((item, index) => <button key={item.id} className="banner-dot" data-banner-index={index} aria-label={`Show banner ${index + 1}: ${item.title} ${item.accent}`} aria-current={index === active ? 'true' : undefined} onClick={() => select(index)}><span><i key={`${active}-${rotating}`} className={index === active && rotating ? 'is-counting' : ''}/></span></button>)}</div>
      <div className="banner-navigation">
        <button className="banner-previous" aria-label="Previous banner" onClick={() => select(active - 1, -1)}><Icon name="chevron" size={17}/></button>
        <button aria-label="Next banner" onClick={() => select(active + 1, 1)}><Icon name="chevron" size={17}/></button>
      </div>
    </div>
  </section>;
}
