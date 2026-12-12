import type { Metadata } from 'next';
import { ProductCollection } from '../../components/product-collection';
export const metadata: Metadata = { title: 'Shop Natural Latex Mattresses & Beds | Elastoflex', description: 'Compare Elastoflex natural latex mattresses, toppers, adjustable beds and headboards. Find your comfort, size and price.' };
export default async function Shop({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; feel?: string }> }) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q : '';
  const category = typeof params.category === 'string' ? params.category : 'All products';
  const feel = typeof params.feel === 'string' ? params.feel : '';
  return <main id="main" className="market-main market-shop"><ProductCollection key={`${q}-${category}-${feel}`} initialQuery={q} initialCategory={category} initialFeel={feel}/></main>;
}
