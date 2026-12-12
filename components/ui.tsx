'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';

type IconName = 'bag' | 'search' | 'menu' | 'close' | 'chevron' | 'moon' | 'truck' | 'shield' | 'leaf' | 'check' | 'sun' | 'layers' | 'wind' | 'plus' | 'minus' | 'heart' | 'star' | 'flame' | 'pause' | 'play';
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    star: <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.45 1.08 6.28L12 17.16l-5.63 2.97 1.08-6.28L2.9 9.4l6.3-.9L12 2.8Z" fill="currentColor" strokeWidth="0"/>,
    flame: <><path d="M12 2.5c1.1 4-1.8 5.2-1 8 1.4-.4 2.4-1.7 2.7-3.2 2.8 2.3 4.8 4.5 4.8 7.8a6.5 6.5 0 0 1-13 0c0-4.1 3.5-6.3 6.5-12.6Z"/><path d="M12 13c.4 1.6-1.7 2-1.7 3.6a1.8 1.8 0 0 0 3.6 0c0-1.3-1.1-2.3-1.9-3.6Z"/></>,
    pause: <path d="M8 5v14M16 5v14"/>,
    play: <path d="m8 4 12 8-12 8V4Z"/>,
    bag: <><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
    search: <><circle cx="10.8" cy="10.8" r="7.1"/><path d="m16 16 4.7 4.7"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    moon: <path d="M20.7 13A8.8 8.8 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/>,
    truck: <><path d="M2 5h12v12H2V5Zm12 5h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9S4 17 4 12V6l8-3Z"/><path d="m8 12 3 3 5-6"/></>,
    leaf: <><path d="M20 3C8 2 2 8 5 16c8 5 15-1 15-13Z"/><path d="M3 21 15 9"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
    layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
    wind: <><path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h5a3 3 0 1 1-3 3"/></>,
    plus: <path d="M12 5v14M5 12h14"/>, minus: <path d="M5 12h14"/>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Brand({ light = false }: { light?: boolean }) {
  return <Link className={`brand ${light ? 'brand-light' : ''}`} href="/" aria-label="Elastoflex home">{light ? <span className="brand-word">elasto<span className="brand-flex">flex</span><small>100% natural latex</small></span> : <img className="market-official-logo" src="/images/brochure/logo.webp" alt="Elastoflex — 100% natural latex" width="478" height="146"/>}</Link>;
}

export function Modal({ title, children, onClose, drawer = false, className = '' }: { title: string; children: ReactNode; onClose: () => void; drawer?: boolean; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const el = dialog.current;
    el?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      el?.close();
      document.body.style.overflow = overflow;
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);
  return <dialog data-lenis-prevent ref={dialog} className={`modal ${drawer ? 'drawer' : ''} ${className}`} aria-label={title} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} onKeyDown={e => {
    if (e.key !== 'Tab') return;
    const targets = [...e.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input,textarea,select,[tabindex="0"]')].filter(el => el.offsetParent !== null);
    const first = targets[0];
    const last = targets[targets.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
  }}><div className="modal-inner"><div className="modal-heading"><h2>{title}</h2><button className="icon-button" aria-label={`Close ${title}`} onClick={onClose}><Icon name="close"/></button></div>{children}</div></dialog>;
}

