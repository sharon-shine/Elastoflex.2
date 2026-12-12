import type { HTMLAttributes } from 'react';

// Small local primitives for the supplied marquee, styled by the site's CSS.
export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`review-card ${className}`} {...props}/>;
}
export function CardContent({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`review-card-content ${className}`} {...props}/>;
}
