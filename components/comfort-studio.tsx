'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '../lib/catalog';
import { ProductCard } from './product-card';
import { Icon } from './ui';

export function ComfortShowcase() {
  const [feel,setFeel] = useState('All comfort');
  const mattresses = products.slice(0,4).filter(product => feel==='All comfort'||product.feel===feel);
  return <section className="market-shelf comfort-showcase" aria-labelledby="shop-title">
    <div className="market-section-heading"><div><span className="storefront-eyebrow">FIND YOUR KIND OF COMFORT</span><h2 id="shop-title">Made for your nights.</h2></div><Link href="/shop?category=Natural%20latex">View all<Icon name="chevron" size={17}/></Link></div>
    <div className="storefront-feels" role="group" aria-label="Choose mattress comfort">{['All comfort','Medium','Firmer'].map(option=><button key={option} aria-pressed={feel===option} aria-controls="home-comfort-products" onClick={()=>setFeel(option)}>{option}</button>)}<span aria-live="polite">{mattresses.length} mattresses</span></div>
    <div id="home-comfort-products" className="market-grid market-home-grid" role="region" aria-label="Natural latex mattress collection">{mattresses.map(product => <ProductCard key={product.id} product={product}/>)}</div>
    <Link className="storefront-collection-link" href="/shop?category=Natural%20latex">Explore all six mattresses<Icon name="chevron" size={17}/></Link>
  </section>;
}

const materials = [
  {id:'latex',label:'Natural latex',image:'/images/brochure/luminous-detail.webp',alt:'A close-up of the quilted Elastoflex mattress cover and upholstered edge',title:'A softer landing. A little natural lift.',copy:'Responsive natural latex follows your contours and gently springs back as you move. An easy, buoyant kind of comfort, from the moment you settle in.',note:'100% natural latex comfort',icon:'leaf' as const},
  {id:'zones',label:'7-zone support',image:'/images/brochure/latex-core.webp',alt:'Elastoflex seven-zone latex core showing different perforation patterns',title:'Support that knows where you need it.',copy:'Seven considered zones combine cushioning at the shoulders with support through the middle. Different perforations make room for different parts of you.',note:'Seven zones. One considered core.',icon:'layers' as const},
  {id:'climate',label:'Breathable cover',image:'/images/brochure/polaris-detail.webp',alt:'The textured Climazone fabric on an Elastoflex mattress',title:'A little more room to breathe.',copy:'An open-cell latex core makes space for airflow. Climazone fabric completes the surface, helping maintain a comfortable sleeping climate through the night.',note:'Open-cell latex + Climazone fabric',icon:'wind' as const},
];
export function ComfortCraft() {
  const [selected,setSelected] = useState(0);
  const material=materials[selected];
  return <section className="market-science comfort-craft" data-material={material.id} id="sleep-science" aria-labelledby="comfort-craft-title">
    <div className="market-science-image"><Image key={material.id} src={material.image} alt={material.alt} width={1006} height={618} sizes="(max-width: 700px) 100vw, 45vw"/><span><Icon name={material.icon} size={16}/>{material.note}</span></div>
    <div className="market-science-copy"><span className="market-eyebrow">FEEL THE DIFFERENCE</span><h2 id="comfort-craft-title">The difference is<br/>in the details.</h2><div className="studio-material-tabs" role="tablist" aria-label="Explore mattress materials">{materials.map((m,i) => <button key={m.id} role="tab" id={`material-tab-${m.id}`} aria-controls="material-story" aria-selected={selected===i} tabIndex={selected===i?0:-1} onClick={()=>setSelected(i)} onKeyDown={event=>{let next=-1;if(event.key==='ArrowRight')next=(i+1)%materials.length;if(event.key==='ArrowLeft')next=(i+materials.length-1)%materials.length;if(event.key==='Home')next=0;if(event.key==='End')next=materials.length-1;if(next>=0){event.preventDefault();setSelected(next);document.getElementById('material-tab-'+materials[next].id)?.focus();}}}>{m.label}</button>)}</div><div id="material-story" role="tabpanel" aria-labelledby={`material-tab-${material.id}`} tabIndex={0}><h3>{material.title}</h3><p>{material.copy}</p></div><Link href="/our-story" className="market-text-link">Discover the Elastoflex difference<Icon name="chevron" size={16}/></Link></div>
  </section>;
}
