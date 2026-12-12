import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '../../../lib/catalog';
import { ProductDetail } from '../../../components/product-detail';

export function generateStaticParams() { return products.map(product => ({ slug: product.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find(item => item.id === slug);
  return product ? { title: `${product.name} Mattress | Elastoflex`, description: product.description + ' ' + product.story } : { title: 'Mattress not found | Elastoflex' };
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find(item => item.id === slug);
  if (!product) notFound();
  return <ProductDetail key={product.id} product={product}/>;
}
