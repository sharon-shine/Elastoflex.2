'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from './animation';

export function Hero({ onQuiz }: { onQuiz: () => void }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ desktop: '(min-width: 801px)', motion: '(prefers-reduced-motion: no-preference)' }, context => {
      if (!context.conditions?.motion) return;
      const desktop = context.conditions.desktop;

      // Entrance uses inner elements; parallax uses their outer containers.
      // This avoids two animations competing for the same transform.
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
      entrance.from('.hero-scene-image', { scale: 1.07, duration: 1.7 }, 0)
        .from('.hero-title-line>span', { yPercent: 110, duration: 1.25, stagger: 0.13 }, 0.15)
        .from('.hero-description,.hero-actions,.hero-note', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, 0.35)
        .from('.hero-comfort-card,.hero-seal', { opacity: 0, y: 18, duration: 1, stagger: 0.1 }, 0.65);

      const parallax = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.65, invalidateOnRefresh: true },
      });
      parallax.to('.hero-scene', { yPercent: desktop ? 19 : 9, scale: 1.035 }, 0)
        .to('.hero-copy', { y: desktop ? -100 : -40, opacity: 0.2 }, 0)
        .to('.hero-comfort-layer', { y: desktop ? -165 : -50 }, 0)
        .to('.hero-ease-layer', { xPercent: -8, y: -60, opacity: 0 }, 0)
        .to('.hero-seal svg', { rotation: 360, transformOrigin: '50% 50%' }, 0);

      // Short lived compositor hints only while the hero is nearby.
      return () => entrance.kill();
    }, root);
    return () => media.revert();
  }, { scope: root });

  return <section className="hero blue-hour-hero hero-product-focus" ref={root} aria-label="Elastoflex mattress comfort">
    <div className="hero-scene">
      <img className="hero-scene-image" src="/images/sleeping-comfort-blue.webp" alt="A woman sleeping with a relaxed smile directly on an uncovered quilted mattress" fetchPriority="high" width="1672" height="941"/>
    </div>
    <div className="hero-shade" aria-hidden="true"/>
    <div className="hero-copy">
      <h1><span className="hero-title-line"><span>Better nights.</span></span><span className="hero-title-line"><span>Brighter days.</span></span></h1>
      <p className="hero-description">Let the day drift away. Discover thoughtful comfort, deeper rest, and a mattress that feels like coming home.</p>
      <div className="hero-actions"><a className="button primary" href="#mattresses">Find your comfort <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a><button className="text-button" onClick={onQuiz}>Take the sleep quiz <span aria-hidden="true">↗</span></button></div>
      <div className="hero-note"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M20.7 13A8.8 8.8 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/></svg><span>Good things take time.<br/><strong>Make yourself at home for 100 nights.</strong></span></div>
    </div>
    <div className="hero-ease-layer" aria-hidden="true">
    <div className="hero-seal-layer"><div className="hero-seal"><svg viewBox="0 0 120 120"><defs><path id="sleep-circle" d="M60,60m-44,0a44,44 0 1,1 88,0a44,44 0 1,1 -88,0"/></defs><text><textPath href="#sleep-circle" startOffset="3%">SLOWER NIGHTS · SOFTER MORNINGS · </textPath></text><path d="M72 64a18 18 0 0 1-20-20 18 18 0 1 0 20 20Z" fill="none" stroke="currentColor" strokeWidth="1.3"/><path d="M75 38v10m-5-5h10" stroke="currentColor" strokeWidth="1"/></svg></div></div>
    <div className="hero-whisper">ease in…</div>
    </div>
    <div className="hero-comfort-layer"><div className="hero-comfort-card"><span className="comfort-layer-icon" aria-hidden="true"><span/><span/><span/></span><div><span className="eyebrow">YOUR EVERY-NIGHT RESET</span><strong>A softer place to land.</strong><small>Comfort in every layer.</small></div></div></div>
    <div className="hero-cloud-edge" aria-hidden="true"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 62C270 95 445 12 720 28s470 65 720 12v40H0Z" fill="currentColor"/></svg></div>
  </section>;
}
