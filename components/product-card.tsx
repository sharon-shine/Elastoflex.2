'use client';
import Link from 'next/link';
import Image from 'next/image';
import { money, type Product } from '../lib/catalog';
import { Icon } from './ui';
import { useStore } from './store-provider';

export function ProductCard({ product }: { product: Product; featured?: boolean }) {
  const { quickView, savedProducts, toggleSavedProduct } = useStore();
  const saved = savedProducts.includes(product.id);
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  return <article className="market-product">
    <div className="market-product-visual">
      <Link href={`/products/${product.id}`} aria-label={`View ${product.name}`}><Image src={product.image} alt={`${product.name} from the Elastoflex collection. Bedroom styling and base shown for illustration.`} width={988} height={988} sizes="(max-width: 700px) 50vw, (max-width: 1100px) 25vw, 330px"/></Link>
      <span className="market-product-badge">{product.tag === '100% NATURAL LATEX' ? <><Icon name="leaf" size={11}/>Natural latex</> : product.category}</span>
      <button className={`market-save ${saved ? 'saved' : ''}`} aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} favourites`} aria-pressed={saved} onClick={() => toggleSavedProduct(product.id)}><Icon name="heart" size={18}/></button>
    </div>
    <div className="market-product-copy">
      <span className="market-product-brand">ELASTOFLEX</span>
      <h3><Link href={`/products/${product.id}`}>{product.name}{product.category === 'Natural latex' ? ' Latex Mattress' : ''}</Link></h3>
      <p className="market-product-spec">{product.category === 'Natural latex' ? `${product.depth} · ${product.feel} · 7-zone support` : product.description}</p>
      <div className="market-product-price"><strong>{money(product.price)}</strong><s>{money(product.oldPrice)}</s><span>{discount}% off</span></div>
      <span className="market-product-note">{product.category === 'Headboards' ? 'Single width' : 'Single size'} · Sample price</span>
      <button className="market-card-action" onClick={() => quickView(product)} aria-label={`Select size for ${product.name}`}>Choose size<Icon name="chevron" size={13}/></button>
    </div>
  </article>;
}
