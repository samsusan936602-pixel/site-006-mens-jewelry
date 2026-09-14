import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '@/lib/data/products';
import ProductDetails from '@/components/product/ProductDetails';
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find(p => p.id === id);
  if (!product) return { title: 'Product not found' };
  return { title: `${product.title} | Qelora`, description: product.description, alternates: { canonical: `/product/${product.id}` }, openGraph: { title: product.title, description: product.description, images: product.images.slice(0, 1) } };
}
export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find(p => p.id === id);
  if (!product) notFound();
  return <ProductDetails key={product.id} product={product} />;
}
