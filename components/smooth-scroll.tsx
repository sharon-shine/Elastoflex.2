'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './animation';

export function SmoothScroll({ locked }: { locked: boolean }) {
  const instance = useRef<Lenis | null>(null);
  const lockedRef = useRef(locked);
  lockedRef.current = locked;

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.085, smoothWheel: true, anchors: true, prevent: node => !!node.closest('dialog') });
      instance.current = lenis;
      if (lockedRef.current) lenis.stop();
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
        instance.current = null;
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    if (locked) instance.current?.stop();
    else instance.current?.start();
  }, [locked]);

  return null;
}
