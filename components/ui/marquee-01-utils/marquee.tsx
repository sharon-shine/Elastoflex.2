import type { ReactNode } from 'react';

export function Marquee({ children, reverse = false, pauseOnHover = true, paused = false }: { children: ReactNode; reverse?: boolean; pauseOnHover?: boolean; paused?: boolean }) {
  return <div className={`review-marquee ${reverse ? 'marquee-reverse' : ''} ${pauseOnHover ? 'marquee-hover-pause' : ''}`} data-paused={paused} tabIndex={0} role="group" aria-label="Sample reviews; focus this row to pause scrolling">
    <div className="review-marquee-track">
      <div className="review-marquee-group">{children}</div>
      <div className="review-marquee-group marquee-copy" aria-hidden="true">{children}</div>
    </div>
  </div>;
}
