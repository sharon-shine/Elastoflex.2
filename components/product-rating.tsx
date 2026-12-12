import { sampleProductRatings } from '../lib/reviews';
import { Icon } from './ui';

export function RatingStars({ value }: { value: number }) {
  const stars = Array.from({ length: 5 }, (_, index) => <Icon key={index} name="star" size={14}/>);
  return <span className="rating-stars" aria-hidden="true"><span className="rating-stars-base">{stars}</span><span className="rating-stars-fill" style={{ width: `${Math.max(0,Math.min(5,value))/5*100}%` }}><span>{stars}</span></span></span>;
}

export function ProductRating({ productId, compact = false }: { productId: string; compact?: boolean }) {
  const rating = sampleProductRatings[productId];
  if (!rating) return null;
  if (compact) return <div className="product-rating reference-card-rating" role="img" aria-label={`${rating.score} out of 5 stars, ${rating.count} sample reviews. Illustrative ratings.`}><Icon name="star" size={19}/><span>{rating.score.toFixed(1)} <span>({rating.count} sample reviews)</span></span></div>;
  return <div className="product-rating" role="img" aria-label={`${rating.score} out of 5 stars, ${rating.count} sample reviews. Illustrative ratings.`}><RatingStars value={rating.score}/><strong>{rating.score.toFixed(1)}</strong><span>({rating.count} sample reviews)</span></div>;
}
