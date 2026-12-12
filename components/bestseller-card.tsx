import Link from 'next/link';
import { money, type Product } from '../lib/catalog';
import { Icon } from './ui';
import { ProductRating } from './product-rating';

export function BestSellerCard({ product }: { product: Product }) {
  const discount = Math.round((1-product.price/product.oldPrice)*100);
  const benefits = product.featuredBenefits ?? [...product.features, `${product.depth} of layered comfort`];
  return <article className="product-card bestseller-card reference-bestseller">
    <Link className="bestseller-editorial-image" href={`/products/${product.id}`} aria-label={`Explore ${product.name}`}>
      <img src={product.featuredImage ?? product.image} alt={product.featuredImageAlt ?? `${product.name} mattress`} width="1200" height="900" loading="lazy"/>
    </Link>
    <div className="reference-card-copy">
      <ProductRating productId={product.id} compact/>
      <h3><Link href={`/products/${product.id}`}>{product.name} Mattress</Link></h3>
      <ul className="reference-card-benefits">{benefits.map(benefit => <li key={benefit}><Icon name="check" size={17}/><span>{benefit}</span></li>)}</ul>
      <div className="reference-card-footer">
        <div className="reference-card-price">
          <div className="reference-card-mrp"><span>MRP <s>{money(product.oldPrice)}</s></span><span className="reference-card-discount">{discount}% OFF</span></div>
          <div className="reference-card-sale"><strong>{money(product.price)}</strong><small>(Incl. of all taxes)</small></div>
          <span className="reference-card-size">Starting price · Single size</span>
        </div>
        <Link className="reference-shop-button" href={`/products/${product.id}`} aria-label={`Shop ${product.name}`}>Shop Now</Link>
      </div>
    </div>
  </article>;
}
