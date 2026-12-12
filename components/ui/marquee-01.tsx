'use client';

import { useState } from 'react';
import { Card, CardContent } from './card';
import { Marquee } from './marquee-01-utils/marquee';
import { sampleReviews, type SampleReview } from '../../lib/reviews';
import { RatingStars } from '../product-rating';
import { Icon } from '../ui';

const firstRow = sampleReviews;
const secondRow = sampleReviews.slice(4);

function ReviewCard({ review, mobileOnly = false }: { review: SampleReview; mobileOnly?: boolean }) {
  return <Card className={mobileOnly ? 'mobile-only-review' : ''}><CardContent>
    <div className="review-card-top"><div className="review-person"><span className="review-avatar" aria-hidden="true">{review.initials}</span><div><strong>{review.name}</strong><span>{review.location} · {review.product}</span></div></div><RatingStars value={review.score}/></div>
    <blockquote><strong>{review.title}</strong><p>{review.body}</p></blockquote>
    <span className="sample-review-label">Sample review · Illustrative content</span>
  </CardContent></Card>;
}

export default function TestimonialMarquee({ variant = 'home' }: { variant?: 'home' | 'story' }) {
  const [paused,setPaused] = useState(false);
  const headingId = variant === 'story' ? 'story-reviews-title' : 'home-reviews-title';
  return <section className={`testimonials testimonials-${variant}`} id={variant === 'story' ? 'story-reviews' : 'sleep-stories'} aria-labelledby={headingId}>
    <div className="testimonials-heading section-wrap">
      <div className="testimonials-intro">
        <span className="eyebrow">THE COMFORT CONVERSATION</span>
        <h2 id={headingId}>Good nights, <span>in their words.</span></h2>
        <p>A softer landing. A favourite new routine. A little more comfort.</p>
      </div>
      <div className="testimonials-controls">
        <span className="reviews-preview-label">Design preview · Sample reviews</span>
        <button type="button" className="reviews-pause" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
          <Icon name={paused?'play':'pause'} size={15}/>{paused?'Play reviews':'Pause reviews'}
        </button>
      </div>
    </div>
    <div className="testimonials-rows" aria-label="Illustrative mattress testimonials">
      <Marquee pauseOnHover paused={paused}>{firstRow.map((review,index) => <ReviewCard key={review.id} review={review} mobileOnly={index >= 4}/>)}</Marquee>
      <Marquee reverse pauseOnHover paused={paused}>{secondRow.map(review => <ReviewCard key={review.id} review={review}/>)}</Marquee>
    </div>
    <p className="reviews-disclosure section-wrap">These sample names, ratings and stories show the intended design. They are not published customer reviews.</p>
  </section>;
}
