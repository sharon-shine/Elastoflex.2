'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from './animation';

export function MotionCanvas({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 700px)', wide: '(min-width: 1101px)' }, context => {
      if (!context.conditions?.motion) return;
      root.current?.querySelectorAll('.section-heading,.science-heading,.science-details>div,.story-copy,.faq>div:first-child').forEach(element => {
        gsap.from(element, { y: 42, opacity: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 91%', once: true } });
      });
      gsap.from('.quiz-banner-copy,.quiz-banner-action', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.quiz-banner', start: 'top 85%', once: true } });
      gsap.to('.quiz-graphic', { rotation: 22, ease: 'none', scrollTrigger: { trigger: '.quiz-banner', start: 'top bottom', end: 'bottom top', scrub: 0.7 } });
      // Mid-scroll is exactly the approved pose; desktop movement stays vertical.
      gsap.to(context.conditions.mobile ? '.closing-mattress' : '.closing-bed-parallax', {
        y: context.conditions.mobile ? -84 : context.conditions.wide ? -32 : -12,
        ease: 'none',
        scrollTrigger: { trigger: '.closing-card', start: 'top bottom', end: 'bottom top', scrub: context.conditions.mobile ? 0.7 : true },
      });
    }, root);

    // Product filters, fonts and FAQ disclosures change page height.
    let refreshTimer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    if (root.current) observer.observe(root.current);
    return () => { clearTimeout(refreshTimer); observer.disconnect(); media.revert(); };
  }, { scope: root });

  return <main id="main" ref={root}>{children}</main>;
}
