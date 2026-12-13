'use client';
import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Icon, Brand, Modal } from './ui';
import { products, bestSellers, sizes, money, itemPrice, type Product, type BagItem } from '../lib/catalog';

type StoreActions = {
  startQuiz: () => void;
  openProduct: (product: Product) => void;
  quickView: (product: Product) => void;
  addItem: (product: Product, size: string, feel: string, quantity?: number) => void;
  buyNow: (product: Product, size: string, feel: string, quantity?: number) => void;
  showCompare: () => void;
  showInfo: (title: string) => void;
  savedProducts: string[];
  toggleSavedProduct: (productId: string) => void;
};
const StoreContext = createContext<StoreActions | null>(null);
export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used within StoreProvider');
  return value;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [selected, setSelected] = useState<Product | null>(null);
  const [size, setSize] = useState('Single');
  const [feel, setFeel] = useState('');
  const [bag, setBag] = useState<BagItem[]>([]);
  const [directPurchase, setDirectPurchase] = useState<BagItem[] | null>(null);
  const [savedProducts, setSavedProducts] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [mobileSearchOpen,setMobileSearchOpen] = useState(false);
  const mobileSearchInput = useRef<HTMLInputElement>(null);
  const mobileSearchToggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [info, setInfo] = useState<string | null>(null);
  const [checkout, setCheckout] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [storageMessage, setStorageMessage] = useState('');
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('elastoflex-bag-v1') || '[]');
      if (Array.isArray(saved)) setBag(saved.filter((i): i is BagItem => i && typeof i.key === 'string' && products.some(p => p.id === i.productId) && sizes.some(s => s.name === i.size) && typeof i.feel === 'string' && Number.isInteger(i.quantity) && i.quantity > 0 && i.quantity <= 10));
    } catch { /* A fresh bag is safe when browser storage is unavailable. */ }
  }, []);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('elastoflex-wishlist-v1') || '[]');
      if (Array.isArray(saved)) setSavedProducts([...new Set(saved.filter((id): id is string => typeof id === 'string' && products.some(product => product.id === id)))]);
    } catch { /* Favourites can still be saved for this visit. */ }
  }, []);

  function toggleSavedProduct(productId: string) {
    const next = savedProducts.includes(productId) ? savedProducts.filter(id => id !== productId) : [...savedProducts, productId];
    setSavedProducts(next);
    try { localStorage.setItem('elastoflex-wishlist-v1', JSON.stringify(next)); }
    catch { /* Keep the current visit usable without browser storage. */ }
  }

  function saveBag(next: BagItem[]) {
    setBag(next);
    try { localStorage.setItem('elastoflex-bag-v1', JSON.stringify(next)); }
    catch { setStorageMessage('Your bag is available for this visit. Browser storage is unavailable.'); }
  }
  function quickView(product: Product) { setSelected(product); setSize('Single'); setFeel(product.feel); setSearchOpen(false); setQuizOpen(false); setCompareOpen(false); }
  function openProduct(product: Product) { setSearchOpen(false); setQuizOpen(false); setCompareOpen(false); setMenuOpen(false); router.push('/products/' + product.id); }
  function addItem(product: Product, chosenSize: string, chosenFeel: string, quantity = 1) {
    const key = product.id + '-' + chosenSize + '-' + chosenFeel;
    const existing = bag.find(item => item.key === key);
    const next = existing ? bag.map(item => item.key === key ? { ...item, quantity: Math.min(item.quantity + quantity, 10) } : item) : [...bag, { key, productId: product.id, size: chosenSize, feel: chosenFeel, quantity: Math.min(quantity, 10) }];
    saveBag(next); setDirectPurchase(null); setSelected(null); setBagOpen(true); setCheckout(false); setCheckoutDone(false);
  }
  function buyNow(product: Product, chosenSize: string, chosenFeel: string, quantity = 1) {
    setDirectPurchase([{key: product.id + '-' + chosenSize + '-' + chosenFeel, productId: product.id, size: chosenSize, feel: chosenFeel, quantity}]);
    setSelected(null); setBagOpen(true); setCheckout(true); setCheckoutDone(false);
  }
  function addToBag() { if (selected) addItem(selected, size, feel); }
  function changeQuantity(key: string, delta: number) { saveBag(bag.map(i => i.key === key ? { ...i, quantity: Math.min(i.quantity + delta, 10) } : i).filter(i => i.quantity > 0)); }
  function startQuiz() { setQuizStep(0); setAnswers([]); setQuizOpen(true); setMenuOpen(false); }
  const count = bag.reduce((sum, item) => sum + item.quantity, 0);
  const checkoutItems = directPurchase ?? bag;
  const checkoutCount = checkoutItems.reduce((sum, item) => sum + item.quantity, 0);
  const checkoutTotal = checkoutItems.reduce((sum, item) => sum + itemPrice(item) * item.quantity, 0);
  const total = bag.reduce((sum, item) => sum + itemPrice(item) * item.quantity, 0);
  const recommended = answers[1] === 'Firm & supportive' || answers[0] === 'On my back' || answers[2] === 'More balanced support' ? products[1] : answers[2] === 'The full upgrade' ? products[4] : products[0];
  const quizQuestions = [
    { question: 'How do you usually drift off?', caption: 'Your favourite position is a good place to start.', options: ['On my side', 'On my back', 'A little of everything'] },
    { question: 'What feels most like comfort?', caption: 'There’s no wrong answer. This is your kind of sleep.', options: ['Soft & cushioning', 'Firm & supportive', 'Somewhere in between'] },
    { question: 'What are you looking for?', caption: 'Let’s find a comfortable fit for your budget, too.', options: ['Everyday essentials', 'More balanced support', 'The full upgrade'] },
  ];

  return <StoreContext.Provider value={{ startQuiz, openProduct, quickView, addItem, buyNow, showCompare: () => setCompareOpen(true), showInfo: setInfo, savedProducts, toggleSavedProduct }}>
    <Link className="skip-link" href="#main">Skip to content</Link>
    <div className="market-topline"><span><Icon name="leaf" size={13}/> Naturally better sleep. 100% natural latex.</span><span>Client preview · Sample prices & offers</span></div>
    <header className={`market-header ${mobileSearchOpen ? 'mobile-search-open' : ''}`}>
      <div className="market-header-inner">
        <button className="icon-button market-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Icon name="menu"/></button>
        <Brand/>
        <form id="site-product-search" className="market-search" role="search" onKeyDown={event => {if(event.key === "Escape"){setMobileSearchOpen(false);mobileSearchToggle.current?.focus();}}} onSubmit={event => { event.preventDefault(); setMobileSearchOpen(false); router.push('/shop' + (query.trim() ? '?q=' + encodeURIComponent(query.trim()) : '')); }}>
          <button type="submit" aria-label="Search products"><Icon name="search" size={21}/></button>
          <input ref={mobileSearchInput} aria-label="Search products, comfort and more" placeholder="Search mattresses, toppers and more" value={query} onChange={event => setQuery(event.target.value)}/>
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={17}/></button>}
        </form>
        <div className="market-header-actions">
          <button ref={mobileSearchToggle} className="market-mobile-search-toggle" aria-label={mobileSearchOpen ? 'Close product search' : 'Open product search'} aria-expanded={mobileSearchOpen} aria-controls="site-product-search" onClick={() => {setMobileSearchOpen(value => !value);if(!mobileSearchOpen)requestAnimationFrame(() => mobileSearchInput.current?.focus());}}><Icon name={mobileSearchOpen?'close':'search'} size={21}/></button>
          <Link className="market-help" href="/contact"><Icon name="heart" size={21}/><span>Need help?</span></Link>
          <button className="market-quiz-link" onClick={startQuiz}>Find my mattress<Icon name="chevron" size={14}/></button>
          <button className="market-cart" aria-label={`Open shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => { setDirectPurchase(null); setBagOpen(true); setCheckout(false); setCheckoutDone(false); }}><span><Icon name="bag" size={23}/><b>{count}</b></span><span>Cart</span></button>
        </div>
      </div>
      <nav className="market-subnav" aria-label="Main navigation">
        <Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link href="/shop" className={pathname === '/shop' ? 'active' : ''}>All products</Link>
        <Link href="/shop?category=Natural%20latex">Natural latex mattresses</Link>
        <Link href="/shop?category=Toppers">Mattress toppers</Link>
        <Link href="/shop?category=Adjustable%20beds">Adjustable beds</Link>
        <button onClick={() => setCompareOpen(true)}>Compare mattresses</button>
        <Link href="/our-story">Why Elastoflex?</Link>
        <Link href="/contact">Contact us</Link>
      </nav>
    </header>

    {children}

    <footer className="market-footer">
      <div className="market-footer-grid market-container">
        <div><Brand light/><p>Natural comfort.<br/>Thoughtful support. Better sleep.</p><span>By Thomson Elastomers, Kerala.</span></div>
        <div><h3>Shop your comfort</h3><Link href="/shop">All products</Link><Link href="/shop?category=Natural%20latex">Natural latex mattresses</Link><Link href="/shop?category=Toppers">Mattress toppers</Link><Link href="/shop?category=Adjustable%20beds">Adjustable beds</Link><button onClick={startQuiz}>Find my mattress</button></div>
        <div><h3>About Elastoflex</h3><Link href="/our-story">Our story</Link><Link href="/#sleep-science">7-zone latex technology</Link><button onClick={() => setCompareOpen(true)}>Compare mattresses</button><button onClick={() => setInfo('Warranty & care')}>Warranty & care</button><button onClick={() => setInfo('Delivery & returns')}>Delivery & returns</button></div>
        <div><h3>Talk to us</h3><a href="tel:+919447741642">+91 94477 41642</a><a href="mailto:thomsonelastomers@gmail.com">thomsonelastomers@gmail.com</a><p>Thomson Elastomers<br/>A/125, Industrial Development Plot<br/>Poovanthuruth, Kottayam<br/>Kerala – 686 012</p></div>
      </div>
      <div className="market-footer-bottom market-container"><span>© {new Date().getFullYear()} Elastoflex. All rights reserved.</span><div><button onClick={() => setInfo('Privacy')}>Privacy</button><button onClick={() => setInfo('Terms')}>Terms</button><span>India · INR ₹</span></div></div>
      <p className="market-preview-note">Client design preview. Prices, reference MRPs and offers are samples. Product details require final confirmation. Checkout is a demo; no payment is taken.</p>
    </footer>

    {menuOpen && <Modal title="Explore Elastoflex" onClose={() => setMenuOpen(false)} drawer><nav className="mobile-navigation">{[['Home', '/'], ['All products', '/shop'], ['Our story', '/our-story'], ['The science of sleep', '/#sleep-science'], ['Contact', '/contact'], ['Your questions', '/#questions']].map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<Icon name="chevron"/></Link>)}<button className="button primary" onClick={startQuiz}>Find my mattress</button></nav></Modal>}

    {selected && <Modal title="Make yourself comfortable" onClose={() => setSelected(null)} className="product-modal"><div className="product-detail"><div className={`detail-image ${selected.className}`}><img src={selected.image} alt={`${selected.name} mattress`}/><span className="eyebrow">COMFORT, CONSIDERED.</span></div><div className="detail-copy"><span className="eyebrow">{selected.category}</span><h3>{selected.name}</h3><p>{selected.description}</p><div className="detail-price"><strong>{money(Math.round(selected.price * sizes.find(s => s.name === size)!.multiplier))}</strong><s>{money(Math.round(selected.oldPrice * sizes.find(s => s.name === size)!.multiplier))}</s><span>{Math.round((1-selected.price/selected.oldPrice)*100)}% off</span></div><fieldset><legend>Choose your size</legend><div className="size-options">{sizes.map(s => <button key={s.name} aria-pressed={size === s.name} className={size === s.name ? 'selected' : ''} onClick={() => setSize(s.name)}><strong>{s.name}</strong><small>{s.dimensions}</small></button>)}</div></fieldset><fieldset><legend>Your comfort feel</legend><div className="feel-options">{selected.feelOptions.map(option => <button key={option} aria-pressed={feel === option} className={feel === option ? 'selected' : ''} onClick={() => setFeel(option)}>{option}</button>)}</div></fieldset><button className="button primary full-width" onClick={addToBag}>Add to cart <Icon name="bag" size={19}/></button><span className="detail-note"><Icon name="truck" size={17}/>Sample pricing · Confirm delivery before ordering</span><p className="micro-copy">Concept product. Final specifications and policies are subject to business approval.</p></div></div></Modal>}

    {bagOpen && <Modal title={checkout ? 'Preview checkout' : `Your cart (${count})`} onClose={() => setBagOpen(false)} drawer>{checkoutDone ? <div className="empty-state"><span className="empty-icon"><Icon name="check" size={35}/></span><h3>You’re all set for the preview.</h3><p>This was a demo. No order was placed, no payment was taken, and your details were not sent or saved.</p><button className="button primary" onClick={() => { setBagOpen(false); setCheckoutDone(false); }}>Keep exploring</button></div> : checkout ? <><div className="checkout-notice">Demo checkout · No payment will be taken.</div><p className="checkout-summary">{checkoutCount} {checkoutCount === 1 ? 'item' : 'items'} · <strong>{money(checkoutTotal)}</strong> · Delivery confirmed before ordering</p><div className="market-checkout-products">{checkoutItems.map(item => { const product = products.find(p => p.id === item.productId)!; return <div key={item.key}><img src={product.image} alt="" width="60" height="60"/><span><strong>{product.name}</strong><small>{item.size} · {item.feel} · Qty {item.quantity}</small></span><b>{money(itemPrice(item)*item.quantity)}</b></div>; })}</div><form className="checkout-form" onSubmit={e => { e.preventDefault(); setCheckoutDone(true); }}><label>Full name<input name="name" autoComplete="name" required placeholder="Your name" maxLength={100}/></label><label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" maxLength={150}/></label><label>Delivery address<textarea name="address" autoComplete="street-address" required placeholder="House, street, area" maxLength={500}/></label><div className="form-grid"><label>City<input name="city" autoComplete="address-level2" required maxLength={100}/></label><label>PIN code<input name="pin" autoComplete="postal-code" inputMode="numeric" pattern="[1-9][0-9]{5}" title="Enter a valid 6-digit Indian PIN code" required maxLength={6}/></label></div><p className="micro-copy">This form demonstrates the checkout experience only. Your details stay in the current form and are discarded when you close it.</p><button className="button primary full-width" type="submit">Complete demo checkout</button><button className="text-button" type="button" onClick={() => { if(directPurchase){setBagOpen(false);setDirectPurchase(null);}setCheckout(false); }}>{directPurchase ? "Back to shopping" : "Back to your cart"}</button></form></> : bag.length === 0 ? <div className="empty-state"><span className="empty-icon"><Icon name="bag" size={38}/></span><h3>Good nights are waiting.</h3><p>Your cart is empty. Let’s find your kind of comfort.</p><Link className="button primary" href="/shop" onClick={() => setBagOpen(false)}>Explore mattresses</Link></div> : <><div className="bag-reassurance"><Icon name="truck" size={18}/>Your selected size and comfort, in one place.</div><div className="bag-items">{bag.map(item => { const product = products.find(p => p.id === item.productId)!; return <div className="bag-item" key={item.key}><img src={product.image} alt={product.name}/><div><h3>{product.name}</h3><p>{item.size} · {item.feel}</p><strong>{money(itemPrice(item))}</strong><div className="bag-controls"><div className="quantity"><button aria-label={`Decrease ${product.name} quantity`} onClick={() => changeQuantity(item.key, -1)}><Icon name="minus" size={14}/></button><span>{item.quantity}</span><button aria-label={`Increase ${product.name} quantity`} disabled={item.quantity >= 10} onClick={() => changeQuantity(item.key, 1)}><Icon name="plus" size={14}/></button></div><button className="remove" onClick={() => saveBag(bag.filter(i => i.key !== item.key))}>Remove</button></div></div></div>; })}</div><div className="bag-total"><div><span>Subtotal</span><strong>{money(total)}</strong></div><div><span>Delivery</span><span>To be confirmed</span></div><small>Illustrative prices include applicable taxes.</small><button className="button primary full-width" onClick={() => setCheckout(true)}>Continue to demo checkout <Icon name="chevron" size={17}/></button><p><Icon name="shield" size={15}/>Secure demo checkout · No payment taken</p></div></>}{storageMessage && <p className="micro-copy" role="status">{storageMessage}</p>}</Modal>}

    {searchOpen && <Modal title="Find a little comfort" onClose={() => setSearchOpen(false)} className="search-modal"><label className="search-field"><Icon name="search"/><input autoFocus aria-label="Search products" placeholder="Try latex, firm, or topper…" value={query} onChange={e => setQuery(e.target.value)}/></label><span className="search-label">{query ? 'YOUR SEARCH RESULTS' : 'EXPLORE OUR MATTRESSES'}</span><div className="search-results">{products.filter(p => `${p.name} ${p.category} ${p.description} ${p.feel}`.toLowerCase().includes(query.toLowerCase().trim())).map(p => <button key={p.id} onClick={() => openProduct(p)}><img src={p.image} alt=""/><span><strong>{p.name}</strong><small>{p.category} · From {money(p.price)}</small></span><Icon name="chevron" size={18}/></button>)}{!products.some(p => `${p.name} ${p.category} ${p.description} ${p.feel}`.toLowerCase().includes(query.toLowerCase().trim())) && <div className="search-empty"><h3>No matches just yet.</h3><p>Try “latex”, “topper”, or “firm”.</p><button className="text-button" onClick={() => setQuery('')}>See all mattresses</button></div>}</div></Modal>}

    {quizOpen && <Modal title="Your sleep, your way" onClose={() => setQuizOpen(false)} className="quiz-modal">{quizStep < 3 ? <><div className="quiz-progress">{[0, 1, 2].map(step => <span key={step} className={step <= quizStep ? 'complete' : ''}/>)}</div><span className="eyebrow">QUESTION {quizStep + 1} OF 3</span><h3>{quizQuestions[quizStep].question}</h3><p>{quizQuestions[quizStep].caption}</p><div className="quiz-options">{quizQuestions[quizStep].options.map(option => <button key={option} onClick={() => { setAnswers(a => [...a.slice(0, quizStep), option]); setQuizStep(s => s + 1); }}>{option}<Icon name="chevron" size={17}/></button>)}</div>{quizStep > 0 && <button className="text-button" onClick={() => setQuizStep(s => s - 1)}>Back a question</button>}</> : <div className="quiz-result"><span className="eyebrow">A COMFORT WORTH GETTING TO KNOW</span><img src={recommended.image} alt={recommended.name}/><h3>Meet {recommended.name}.</h3><p>{recommended.description} Based on your preferences, this is a good place to start.</p><button className="button primary full-width" onClick={() => openProduct(recommended)}>Explore my match</button><button className="text-button" onClick={startQuiz}>Take the quiz again</button><small>A preference-based guide, not medical advice.</small></div>}</Modal>}

    {compareOpen && <Modal title="Find your kind of comfort" onClose={() => setCompareOpen(false)} className="compare-modal"><p className="modal-intro">A little clarity for a better night.</p><div className="compare-grid">{bestSellers.map(p => <div key={p.id}><img src={p.image} alt={p.name}/><h3>{p.name}</h3><p>{p.category}</p><dl><dt>Feel</dt><dd>{p.feel}</dd><dt>Good for</dt><dd>{p.features[0]}</dd><dt>Starting from</dt><dd>{money(p.price)}</dd></dl><button className="button primary full-width" onClick={() => openProduct(p)}>Choose {p.name}</button></div>)}</div></Modal>}

    {info && <Modal title={info} onClose={() => setInfo(null)} className="info-modal"><span className="info-symbol"><Icon name={info.includes('Bedding') ? 'moon' : 'leaf'} size={32}/></span>{info === 'The comfort event' ? <><h3>A little more comfort. 20% less.</h3><p>The concept comfort event applies 20% off the illustrated regular prices of all mattresses. The price you see already includes the saving. No code needed.</p><p>These are sample offers for the storefront design and are subject to Elastoflex approval before launch.</p><Link className="button primary" href="/shop" onClick={() => setInfo(null)}>Explore the collection</Link></> : info.includes('Bedding') ? <><h3>A softer everyday is on its way.</h3><p>Our bedding collection is being considered. For now, find the foundation of a good night in our mattress collection.</p><Link className="button primary" href="/shop" onClick={() => setInfo(null)}>Shop mattresses</Link></> : info === 'Privacy' ? <><p>This concept saves your shopping bag and favourite mattresses on this device using browser storage. Contact form submissions store your name, email and enquiry on the site server; email delivery is not connected. No analytics, accounts, marketing subscriptions, or payment processing are connected.</p><p>Checkout details are not sent or saved. You can remove the stored shopping bag at any time.</p><button className="button primary" onClick={() => { saveBag([]); setInfo(null); }}>Clear my saved bag</button></> : info === 'Let’s talk comfort' ? <><h3>A human touch, coming soon.</h3><p>This is a preview of the Elastoflex store. You can send an enquiry through our contact page.</p><p>In the meantime, our sleep quiz and mattress comparison can help you explore the collection.</p><button className="button primary" onClick={() => { setInfo(null); startQuiz(); }}>Find my mattress</button></> : <><p>This is a concept storefront. Final {info.toLowerCase()} information must be supplied and approved by Elastoflex before accepting real orders.</p><p>The brochure describes a 10-year guarantee against faulty materials or workmanship. Final terms, delivery availability, return eligibility and timelines must be confirmed with Thomson Elastomers before ordering.</p><Link className="text-button" href="/#questions" onClick={() => setInfo(null)}>Read common questions <Icon name="chevron" size={16}/></Link></>}</Modal>}
  </StoreContext.Provider>;
}
