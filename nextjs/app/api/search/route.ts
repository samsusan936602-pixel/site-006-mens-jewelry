import { NextResponse } from 'next/server';
import { products } from '@/lib/data/products';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').toLowerCase().trim();
  const category = searchParams.get('category');
  const limit = parseInt(searchParams.get('limit') || '50');

  if (!q) return NextResponse.json({ products: [], query: q });

  let result = products.filter(p => {
    const haystack = [
      p.title,
      p.description,
      p.category,
      p.categorySlug,
      ...(p.tags || []),
      ...(p.materials || []),
    ].join(' ').toLowerCase();
    return q.split(/\s+/).every(word => haystack.includes(word));
  });

  if (category) result = result.filter(p => p.categorySlug === category);
  result = result.slice(0, limit);

  return NextResponse.json({ products: result, query: q, count: result.length });
}
