'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { products, sizes, money, priceFor, type Product } from '../lib/catalog';
import { useStore } from './store-provider';
import { Icon, Modal } from './ui';
import { ProductCard } from './product-card';

export function ProductDetail({ product }: { product: Product }) {
  const [size,setSize] = useState('Single');
  const [quantity,setQuantity] = useState(1);
  const [photo,setPhoto] = useState(0);
  const [tab,setTab] = useState('Overview');
  const [pin,setPin] = useState('');
  const [pinMessage,setPinMessage] = useState('');
  const [zoom,setZoom] = useState(false);
  const touch = useRef({x:0,y:0});
  const { addItem,buyNow,savedProducts,toggleSavedProduct } = useStore();
  const selectedSize = sizes.find(s => s.name === size)!;
  const price = priceFor(product,size);
  const oldPrice = Math.round(product.oldPrice * selectedSize.multiplier);
  const saved = savedProducts.includes(product.id);
  const related = products.filter(p => p.id !== product.id).slice(0,6);
  return <main id="main" className="market-main market-pdp">
    <div className="market-container">
      <nav className="market-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><Icon name="chevron" size={11}/><Link href="/shop">Shop</Link><Icon name="chevron" size={11}/><span>{product.name}</span></nav>
      <div className="market-pdp-layout">
        <div className="market-gallery">
          <div className="market-gallery-main" onTouchStart={e => { touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}; }} onTouchEnd={e => { const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y; if(Math.abs(dx)>60 && Math.abs(dy)<60) setPhoto(value => (value+(dx<0?1:-1)+product.gallery.length)%product.gallery.length); }}>
            <button className="market-gallery-enlarge" onClick={() => setZoom(true)} aria-label={`Enlarge ${product.name} image ${photo+1}`}><img src={product.gallery[photo]} alt={`${product.name} ${photo === 0 ? 'bedroom photograph from the Elastoflex brochure' : 'construction and material details'}`} width="988" height="988" fetchPriority="high"/></button>
            <button className={`market-save ${saved ? 'saved' : ''}`} aria-pressed={saved} aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} favourites`} onClick={() => toggleSavedProduct(product.id)}><Icon name="heart" size={21}/></button>
            <span className="market-gallery-counter">{photo+1} / {product.gallery.length}</span>
          </div>
          <div className="market-thumbnails" aria-label="Product photos">{product.gallery.map((src,i) => <button key={src} className={photo===i ? 'selected' : ''} aria-label={`View photo ${i+1}`} aria-pressed={photo===i} onClick={() => setPhoto(i)}><img src={src} alt="" width="70" height="70"/></button>)}</div>
          <p className="market-gallery-caption">Brochure photography · {product.category === 'Natural latex' ? 'Mattress listing; base and styling sold separately' : 'See what’s included below'}</p>
        </div>
        <div className="market-pdp-summary">
          <Link className="market-brand-link" href="/our-story">Visit the Elastoflex brand store<Icon name="chevron" size={12}/></Link>
          <h1>{product.name}{product.category === 'Natural latex' ? ' 100% Natural Latex Mattress' : ''}</h1>
          <p className="market-pdp-subtitle">{product.description}</p>
          <div className="market-pdp-labels"><span><Icon name={product.category==='Natural latex'?'leaf':'check'} size={14}/>{product.category === 'Natural latex' ? '100% natural latex' : product.category}</span><span>{product.badge}</span></div>
          <div className="market-pdp-price" aria-live="polite"><span>{Math.round((1-price/oldPrice)*100)}% off</span><s>{money(oldPrice)}</s><strong>{money(price)}</strong></div>
          <p className="market-sample-price">Sample price · {size} · Inclusive of applicable taxes</p>
          <div className="market-value-callout"><Icon name="shield" size={22}/><div><strong>Comfort, from the inside out.</strong><p>{product.category === 'Natural latex' ? '7-zone latex core and Climazone fabric.' : product.features.join(' · ')}</p></div></div>
          <fieldset className="market-size-picker"><legend>Selected size: <strong>{size}</strong><span>{selectedSize.dimensions}</span></legend><div>{sizes.map(s => <button key={s.name} className={size===s.name?'selected':''} aria-pressed={size===s.name} onClick={() => setSize(s.name)}><strong>{s.name}</strong><small>{s.dimensions}</small></button>)}</div></fieldset>
          <div className="market-pdp-feel"><span>Comfort feel</span><strong>{product.feel}</strong><small>{product.depth}</small></div>
          <div className="market-pdp-quantity"><span>Quantity</span><div className="quantity"><button aria-label="Decrease quantity" disabled={quantity===1} onClick={() => setQuantity(q => q-1)}><Icon name="minus" size={14}/></button><span aria-live="polite">{quantity}</span><button aria-label="Increase quantity" disabled={quantity===10} onClick={() => setQuantity(q => q+1)}><Icon name="plus" size={14}/></button></div></div>
          <div className="market-purchase-bar"><button className="market-add-button" onClick={() => addItem(product,size,product.feel,quantity)}><Icon name="bag" size={19}/>Add to cart</button><button className="market-buy-button" onClick={() => buyNow(product,size,product.feel,quantity)}>Buy now<small>at {money(price*quantity)}</small></button></div>
          <form className="market-delivery" onSubmit={e => { e.preventDefault(); setPinMessage(`PIN ${pin} saved. Please contact us to confirm delivery availability and charges.`); }}><label htmlFor="delivery-pin">Delivery location</label><div><Icon name="truck" size={18}/><input id="delivery-pin" aria-label="Delivery PIN code" value={pin} onChange={e => {setPin(e.target.value.replace(/\D/g,'').slice(0,6));setPinMessage('');}} pattern="[1-9][0-9]{5}" maxLength={6} required inputMode="numeric" placeholder="Enter PIN code" title="Enter a valid 6-digit Indian PIN code"/><button type="submit">Check</button></div><p role="status">{pinMessage || 'Delivery dates and charges confirmed before ordering.'}</p></form>
          <p className="market-pdp-help">Need help choosing? <a href="tel:+919447741642">Call +91 94477 41642</a></p>
        </div>
      </div>
      <section className="market-product-information" aria-labelledby="details-title"><h2 id="details-title">All details</h2><div role="tablist" aria-label="Product details">{['Overview','Specifications','Description','Guarantee'].map(t => <button key={t} role="tab" aria-selected={tab===t} id={`tab-${t}`} aria-controls="product-tab-panel" tabIndex={tab===t?0:-1} onKeyDown={e => {const list=['Overview','Specifications','Description','Guarantee'];let next=-1;if(e.key==='ArrowRight')next=(list.indexOf(t)+1)%4;if(e.key==='ArrowLeft')next=(list.indexOf(t)+3)%4;if(e.key==='Home')next=0;if(e.key==='End')next=3;if(next>=0){e.preventDefault();setTab(list[next]);document.getElementById('tab-'+list[next])?.focus();}}} onClick={() => setTab(t)}>{t}</button>)}</div>
        <div role="tabpanel" id="product-tab-panel" aria-labelledby={`tab-${tab}`} tabIndex={0}>
          {tab==='Overview' && <div className="market-detail-overview"><img src={product.gallery[1] ?? product.image} alt={`${product.name} material and construction details`} width="1476" height="1412" loading="lazy"/><div><span className="market-eyebrow">THE ELASTOFLEX DIFFERENCE</span><h3>{product.name}. Made for your comfort.</h3><p>{product.story}</p><ul>{product.layers.map(l => <li key={l.name}><Icon name="check" size={17}/><span><strong>{l.name}</strong>{l.description}</span></li>)}</ul></div></div>}
          {tab==='Specifications' && <><dl className="market-specifications">{[['Brand','Elastoflex'],['Model',product.name],['Product type',product.category],['Depth / profile',product.depth],['Comfort feel',product.feel],['Selected size',`${size} · ${selectedSize.dimensions}`],['Features',product.features.join(', ')],['In the box',product.included]].map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>{product.specificationNote && <p className="market-footnote">{product.specificationNote}</p>}</>}
          {tab==='Description' && <div className="market-text-panel"><h3>Meet {product.name}</h3><p>{product.story}</p><h3>What’s included</h3><p>{product.included}</p><p>Measure your bed frame before choosing a size. The brochure offers wrap and mitre finishes; availability and compatibility should be confirmed with our team.</p></div>}
          {tab==='Guarantee' && <div className="market-text-panel"><h3>Care and peace of mind</h3><p>The brochure describes a 10-year guarantee against faulty materials or workmanship for Elastoflex beds. Please confirm model coverage, exclusions and claim terms with Thomson Elastomers.</p><p>Delivery availability, returns and final product specifications are confirmed before placing a real order. This preview does not accept payments.</p><Link href="/contact" className="market-text-link">Ask about warranty and care<Icon name="chevron" size={15}/></Link></div>}
        </div>
      </section>
      <section className="market-shelf"><div className="market-section-heading"><h2>More comfort to explore</h2><Link href="/shop">View all<Icon name="chevron" size={15}/></Link></div><div className="market-related-grid">{related.map(p => <ProductCard key={p.id} product={p}/>)}</div></section>
    </div>
    {zoom && <Modal title={`${product.name} photo`} onClose={() => setZoom(false)} className="market-zoom-modal"><img src={product.gallery[photo]} alt={`${product.name} enlarged product photograph`} width="1476" height="1412"/></Modal>}
  </main>;
}
