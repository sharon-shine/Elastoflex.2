'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Icon } from '../components/ui';
import { ProductCard } from '../components/product-card';
import { products, money } from '../lib/catalog';
import { useStore } from '../components/store-provider';
import { PremiumHomeStory, PremiumHomeClosing, PremiumHomeFinder, PremiumHomeBenefits } from '../components/premium-home';
import TestimonialMarquee from '../components/ui/marquee-01';

const promos = [
  { title: <>Better sleep.<br/><em>Naturally.</em></>, eyebrow: 'THE NATURAL LATEX COLLECTION', text: '7-zone support. Breathable comfort. Your kind of rest.', price: 21890, image: 'luminous', link: '/products/luminous' },
  { title: <>More comfort.<br/><em>Every night.</em></>, eyebrow: 'MEET POLARIS', text: '20 cm of natural latex with a balanced, medium feel.', price: 29000, image: 'polaris', link: '/products/polaris' },
  { title: <>Find your firm.<br/><em>Feel the difference.</em></>, eyebrow: 'MEET VEGA', text: 'Deep, responsive support in a reassuringly firmer feel.', price: 31900, image: 'vega', link: '/products/vega' },
];
export default function Home() {
  const [slide, setSlide] = useState(0);
  const { startQuiz, showCompare } = useStore();
  const promo = promos[slide];
  return <main id="main" className="market-main premium-home">
    <div className="market-container">
      <section className="premium-hero" aria-labelledby="premium-home-title">
        <img className="premium-hero-image" src="/images/sleeping-comfort-blue.webp" alt="A restful morning on a softly quilted mattress" width="1672" height="941" fetchPriority="high"/>
        <div className="premium-hero-shade" aria-hidden="true"/>
        <div className="premium-hero-copy"><span className="market-eyebrow">NATURAL COMFORT. THOUGHTFULLY MADE.</span><h1 id="premium-home-title">Better nights.<br/><em>Brighter days.</em></h1><p>Let the day drift away. Discover natural latex comfort, thoughtful support, and a mattress that feels like coming home.</p><div className="premium-hero-actions"><Link className="market-buy-button" href="/shop?category=Natural%20latex">Shop mattresses<Icon name="chevron" size={16}/></Link><button onClick={startQuiz}>Find my mattress<Icon name="chevron" size={14}/></button></div></div>
        <Link className="premium-hero-product" href="/products/luminous"><img src="/images/brochure/luminous.webp" alt="" width="70" height="70"/><span><small>100% NATURAL LATEX</small><strong>Comfort from {money(21890)}</strong><em>Explore Luminous · Sample price</em></span><Icon name="chevron" size={16}/></Link>
        <span className="premium-hero-caption">REST WELL. LIVE FULLY.</span>
      </section>
    <nav className="market-categories" aria-label="Shop by category">
      {[['luminous','All mattresses','/shop?category=Natural%20latex'],['universe','Firm comfort','/shop?feel=Firmer'],['polaris','Medium comfort','/shop?feel=Medium'],['sirius','Mattress & topper','/products/sirius'],['topper','Latex toppers','/shop?category=Toppers'],['adjustable','Adjustable beds','/shop?category=Adjustable%20beds'],['headboard','Headboards','/shop?category=Headboards']].map(([image,label,href]) => <Link key={label} href={href}><span><img src={`/images/brochure/${image}.webp`} width="110" height="85" alt=""/></span><strong>{label}</strong></Link>)}
    </nav>


      <section className="market-shelf" aria-labelledby="shop-title"><div className="market-section-heading"><div><h2 id="shop-title">Find your everyday comfort</h2><p>The natural latex collection. Pick your feel, choose your size.</p></div><Link href="/shop?category=Natural%20latex">View all<Icon name="chevron" size={16}/></Link></div><div className="market-grid market-home-grid">{products.slice(0,6).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>
      <section className="market-promotions" aria-label="Discover the Elastoflex collection">
        <div className="market-promo-primary">
          <div className="market-promo-copy"><span className="market-eyebrow">{promo.eyebrow}</span><h2>{promo.title}</h2><p>{promo.text}</p><div className="market-promo-bottom"><span>From <strong>{money(promo.price)}</strong><small>Sample price · Single</small></span><Link href={promo.link} className="market-buy-button">Shop now<Icon name="chevron" size={16}/></Link></div></div>
          <Link className="market-promo-photo" href={promo.link} aria-label={`Shop ${promo.image}`}><img key={promo.image} src={`/images/brochure/${promo.image}.webp`} alt="Elastoflex natural latex mattress collection in a contemporary bedroom" width="988" height="988" loading="lazy"/></Link>
          <div className="market-promo-pagination" aria-label="Featured collections">{promos.map((_,i) => <button key={i} aria-label={`Show collection ${i+1}`} aria-pressed={slide===i} onClick={() => setSlide(i)}/>)}</div>
        </div>
        <Link className="market-promo-secondary" href="/products/topper"><div><span className="market-eyebrow">THE COMFORT UPGRADE</span><h2>A little extra.<br/>A lot more ahh.</h2><p>Natural latex toppers</p><strong>From {money(8900)}</strong><span className="market-text-link">Explore toppers <Icon name="chevron" size={14}/></span></div><img src="/images/brochure/topper.webp" alt="Layered natural latex topper" width="475" height="369"/></Link>
      </section>
      <div className="market-benefit-strip"><span><Icon name="leaf" size={17}/>100% natural latex</span><span><Icon name="layers" size={17}/>7-zone support</span><span><Icon name="wind" size={18}/>Breathable Climazone fabric</span><span><Icon name="shield" size={18}/>10-year guarantee*</span></div>
      <PremiumHomeBenefits/>
      <PremiumHomeFinder onQuiz={startQuiz} onCompare={showCompare}/>

      <section className="market-shelf" aria-labelledby="extras-title"><div className="market-section-heading"><div><h2 id="extras-title">Make your bed, your way</h2><p>The finishing touches for your sleep space.</p></div><Link href="/shop">Explore all<Icon name="chevron" size={16}/></Link></div><div className="market-grid market-extras-grid">{products.slice(6).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>
      <PremiumHomeStory/>
      <section className="market-science" id="sleep-science"><div className="market-science-image"><img src="/images/brochure/latex-core.webp" alt="Elastoflex seven-zone latex core with different perforation patterns for zoned support" width="1477" height="1477" loading="lazy"/></div><div className="market-science-copy"><span className="market-eyebrow">WHAT’S INSIDE MATTERS</span><h2>Natural comfort.<br/>Thoughtful support.</h2><p>Made with 100% natural latex, Elastoflex mattresses combine responsive cushioning with seven zones of support.</p><ul><li><Icon name="check" size={17}/>Cushioning at the shoulders, support through the middle</li><li><Icon name="check" size={17}/>Open-cell latex for a breathable feel</li><li><Icon name="check" size={17}/>Climazone fabric for a comfortable sleeping climate</li></ul><Link href="/our-story" className="market-text-link">Discover the Elastoflex difference<Icon name="chevron" size={16}/></Link></div></section>
      <TestimonialMarquee/>
      <section className="market-faq" id="questions"><h2>A few things worth knowing</h2>{[['Which comfort should I choose?','Luminous and Polaris offer a medium feel; Universe, Vega and Pegasus offer a firmer feel. Sirius adds a 5 cm latex topper to a medium-feel mattress. Compare the collection or try our mattress finder.'],['Does the price include the whole bed?','Mattress listings are for the mattress only, except Sirius which includes a topper. Bed bases, headboards, linen and styling accessories shown in photographs are sold separately.'],['How do I choose the right size?','Measure the inside of your bed frame. The size selector lists mattress dimensions in centimetres. Confirm the dimensions with us before placing a real order.'],['What about the guarantee and delivery?','The brochure describes a 10-year guarantee against faulty materials or workmanship. Contact Thomson Elastomers for final terms, delivery service areas, pricing and availability.']].map(([q,a]) => <details key={q}><summary>{q}<Icon name="plus" size={17}/></summary><p>{a}</p></details>)}<p className="market-footnote">*Guarantee subject to final terms. Prices, reference MRPs and offers shown are illustrative for this preview.</p></section>
      <PremiumHomeClosing onQuiz={startQuiz}/>
    </div>
  </main>;
}
