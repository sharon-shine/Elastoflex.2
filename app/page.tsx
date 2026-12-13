'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '../components/ui';
import { ProductCard } from '../components/product-card';
import { products, money } from '../lib/catalog';
import { useStore } from '../components/store-provider';
import { PremiumHomeStory, PremiumHomeClosing, PremiumHomeFinder, PremiumHomeBenefits } from '../components/premium-home';
import TestimonialMarquee from '../components/ui/marquee-01';
import { ComfortShowcase, ComfortCraft } from '../components/comfort-studio';
import { HomeBanner } from '../components/home-banner';

const promos = [
  { title: <>Better sleep.<br/><em>Naturally.</em></>, eyebrow: 'THE NATURAL LATEX COLLECTION', text: '7-zone support. Breathable comfort. Your kind of rest.', price: 21890, image: 'luminous', link: '/products/luminous' },
  { title: <>More comfort.<br/><em>Every night.</em></>, eyebrow: 'MEET POLARIS', text: '20 cm of natural latex with a balanced, medium feel.', price: 29000, image: 'polaris', link: '/products/polaris' },
  { title: <>Find your firm.<br/><em>Feel the difference.</em></>, eyebrow: 'MEET VEGA', text: 'Deep, responsive support in a reassuringly firmer feel.', price: 31900, image: 'vega', link: '/products/vega' },
];
export default function Home() {
  const [slide, setSlide] = useState(0);
  const { startQuiz, showCompare } = useStore();
  const promo = promos[slide];
  return <main id="main" className="market-main premium-home storefront-home">
    <div className="market-container">
      <HomeBanner/>
      <div className="storefront-assurance" aria-label="Elastoflex comfort features"><span><Icon name="leaf" size={19}/>100% natural latex</span><span><Icon name="layers" size={19}/>7-zone support</span><span><Icon name="shield" size={19}/>10-year guarantee*</span></div>
      <ComfortShowcase/>

      <nav className="storefront-categories" aria-label="Shop by category">
        {[['topper','A little extra comfort','Latex toppers','/shop?category=Toppers'],['adjustable','Rest at your own angle','Adjustable beds','/shop?category=Adjustable%20beds'],['headboard','Make it your space','Headboards','/shop?category=Headboards']].map(([image,caption,label,href]) => <Link key={label} href={href}><span className="storefront-category-image"><Image src={`/images/brochure/${image}.webp`} width={475} height={369} sizes="(max-width: 700px) 30vw, 30vw" alt=""/></span><span className="storefront-category-copy"><small>{caption}</small><strong>{label}</strong><Icon name="chevron" size={18}/></span></Link>)}
      </nav>

      <section className="market-promotions" aria-label="Discover the Elastoflex collection">
        <div className="market-promo-primary">
          <div className="market-promo-copy"><span className="market-eyebrow">{promo.eyebrow}</span><h2>{promo.title}</h2><p>{promo.text}</p><div className="market-promo-bottom"><span>From <strong>{money(promo.price)}</strong><small>Sample price · Single</small></span><Link href={promo.link} className="market-buy-button">Shop now<Icon name="chevron" size={16}/></Link></div></div>
          <Link className="market-promo-photo" href={promo.link} aria-label={`Shop ${promo.image}`}><Image key={promo.image} src={`/images/brochure/${promo.image}.webp`} alt="Elastoflex natural latex mattress collection in a contemporary bedroom" width={988} height={988} sizes="(max-width: 700px) 40vw, 25vw"/></Link>
          <div className="market-promo-pagination" aria-label="Featured collections">{promos.map((_,i) => <button key={i} aria-label={`Show collection ${i+1}`} aria-pressed={slide===i} onClick={() => setSlide(i)}/>)}</div>
        </div>
        <Link className="market-promo-secondary" href="/products/topper"><div><span className="market-eyebrow">THE COMFORT UPGRADE</span><h2>A little extra.<br/>A lot more ahh.</h2><p>Natural latex toppers</p><strong>From {money(8900)}</strong><span className="market-text-link">Explore toppers <Icon name="chevron" size={14}/></span></div><Image src="/images/brochure/topper.webp" alt="Layered natural latex topper" width={475} height={369} sizes="(max-width: 700px) 35vw, 15vw"/></Link>
      </section>
      <div className="market-benefit-strip"><span><Icon name="leaf" size={17}/>100% natural latex</span><span><Icon name="layers" size={17}/>7-zone support</span><span><Icon name="wind" size={18}/>Breathable Climazone fabric</span><span><Icon name="shield" size={18}/>10-year guarantee*</span></div>
      <PremiumHomeBenefits/>
      <PremiumHomeFinder onQuiz={startQuiz} onCompare={showCompare}/>

      <section className="market-shelf" aria-labelledby="extras-title"><div className="market-section-heading"><div><h2 id="extras-title">Make your bed, your way</h2><p>The finishing touches for your sleep space.</p></div><Link href="/shop">Explore all<Icon name="chevron" size={16}/></Link></div><div className="market-grid market-extras-grid">{products.slice(6).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>
      <PremiumHomeStory/>
      <ComfortCraft/>

      <TestimonialMarquee/>
      <section className="market-faq" id="questions"><h2>A few things worth knowing</h2>{[['Which comfort should I choose?','Luminous and Polaris offer a medium feel; Universe, Vega and Pegasus offer a firmer feel. Sirius adds a 5 cm latex topper to a medium-feel mattress. Compare the collection or try our mattress finder.'],['Does the price include the whole bed?','Mattress listings are for the mattress only, except Sirius which includes a topper. Bed bases, headboards, linen and styling accessories shown in photographs are sold separately.'],['How do I choose the right size?','Measure the inside of your bed frame. The size selector lists mattress dimensions in centimetres. Confirm the dimensions with us before placing a real order.'],['What about the guarantee and delivery?','The brochure describes a 10-year guarantee against faulty materials or workmanship. Contact Thomson Elastomers for final terms, delivery service areas, pricing and availability.']].map(([q,a]) => <details key={q}><summary>{q}<Icon name="plus" size={17}/></summary><p>{a}</p></details>)}<p className="market-footnote">*Guarantee subject to final terms. Prices, reference MRPs and offers shown are illustrative for this preview.</p></section>
      <PremiumHomeClosing onQuiz={startQuiz}/>
    </div>
  </main>;
}
