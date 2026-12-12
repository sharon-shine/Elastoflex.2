'use client';
import { useState } from 'react';
import Link from 'next/link';
import { products, categories } from '../lib/catalog';
import { ProductCard } from './product-card';
import { Icon, Modal } from './ui';

export function ProductCollection({ initialQuery = '', initialCategory = 'All products', initialFeel = '' }: { fullPage?: boolean; initialQuery?: string; initialCategory?: string; initialFeel?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : 'All products');
  const [feel, setFeel] = useState(['Medium','Firmer'].includes(initialFeel) ? initialFeel : '');
  const [budget, setBudget] = useState('all');
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  let visible = products.filter(p => (category === 'All products' || p.category === category) && (!feel || p.feel === feel) && (budget === 'all' || p.price <= Number(budget)) && `${p.name} ${p.category} ${p.feel} ${p.description}`.toLowerCase().includes(query.toLowerCase().trim()));
  if (sort === 'price-low') visible = [...visible].sort((a,b) => a.price - b.price);
  if (sort === 'price-high') visible = [...visible].sort((a,b) => b.price - a.price);
  function clear() { setQuery(''); setCategory('All products'); setFeel(''); setBudget('all'); }
  const filterCount = Number(category !== 'All products') + Number(!!feel) + Number(budget !== 'all');
  const filters = <><div className="market-filter-heading"><h2>Filters</h2><button onClick={clear}>Clear all</button></div><fieldset><legend>Category</legend>{categories.map(c => <label key={c}><input type="radio" name="category" checked={category === c} onChange={() => setCategory(c)}/>{c}</label>)}</fieldset><fieldset><legend>Comfort feel</legend>{[['','All feels'],['Medium','Medium'],['Firmer','Firmer']].map(([value,label]) => <label key={label}><input type="radio" name="feel" checked={feel === value} onChange={() => setFeel(value)}/>{label}</label>)}</fieldset><fieldset><legend>Price range</legend>{[['all','Any price'],['25000','Under ₹25,000'],['35000','Under ₹35,000']].map(([value,label]) => <label key={value}><input type="radio" name="budget" checked={budget === value} onChange={() => setBudget(value)}/>{label}</label>)}</fieldset><p className="market-footnote">Prices shown are samples for this preview.</p></>;
  return <div className="market-container market-shop-layout">
    <aside className="market-filter-sidebar" aria-label="Product filters">{!filtersOpen && filters}</aside>
    <section className="market-shop-results" aria-labelledby="catalog-title">
      <nav className="market-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><Icon name="chevron" size={11}/><span>Shop</span></nav>
      <div className="market-shop-title"><h1 id="catalog-title">{query ? `Results for “${query}”` : category === 'All products' ? 'Shop Elastoflex' : category}</h1><span role="status">{visible.length} {visible.length === 1 ? 'product' : 'products'}</span></div>
      <div className="market-shop-controls"><button className="market-mobile-filters" onClick={() => setFiltersOpen(true)}><Icon name="layers" size={16}/>Filters {filterCount > 0 && <b>{filterCount}</b>}</button><label className="market-sort-label">Sort by <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label><label className="market-catalog-search"><Icon name="search" size={16}/><input aria-label="Search this collection" placeholder="Search this collection" value={query} onChange={e => setQuery(e.target.value)}/></label></div>
      <div className="market-filter-chips" aria-label="Quick category filters">{categories.map(c => <button key={c} className={category === c ? 'selected' : ''} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
      {filterCount > 0 && <div className="market-active-filters">{feel && <button onClick={() => setFeel('')}>{feel} feel ×</button>}{budget !== 'all' && <button onClick={() => setBudget('all')}>Under ₹{Number(budget).toLocaleString('en-IN')} ×</button>}</div>}
      {visible.length ? <div className="market-grid market-catalog-grid">{visible.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="market-empty"><Icon name="search" size={34}/><h2>No products found</h2><p>Try a different search, comfort feel or price range.</p><button className="market-primary-button" onClick={clear}>Clear filters</button></div>}
    </section>
    {filtersOpen && <Modal title="Filter products" onClose={() => setFiltersOpen(false)} className="market-filter-modal">{filters}<button className="market-buy-button market-full" onClick={() => setFiltersOpen(false)}>Show {visible.length} products</button></Modal>}
  </div>;
}
