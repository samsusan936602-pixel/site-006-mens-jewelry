"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Link from "next/link";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

type SortOption = "featured" | "price-low" | "price-high" | "rating";
const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "";
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const filtered = useMemo(() => {
    let list = activeCat ? allProducts.filter((p) => p.categorySlug === activeCat) : allProducts;
    const sorted = [...list];
    switch (sortBy) {
      case "price-low": sorted.sort((a, b) => a.price - b.price); break;
      case "price-high": sorted.sort((a, b) => b.price - a.price); break;
      case "rating": sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
    }
    return sorted;
  }, [activeCat, sortBy]);
  const activeCatName = categories.find((c) => c.slug === activeCat)?.name || "All Products";
  const activeCatDesc = categories.find((c) => c.slug === activeCat)?.description || "Browse our complete collection of men's jewelry and accessories";

  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-[1400px] px-4 pt-28 pb-8 lg:px-8">
        <RevealOnScroll>
          <nav className="text-xs text-[var(--text-muted)] mb-4 font-display tracking-wider">
            <Link href="/" className="hover:text-[var(--accent)]">Home</Link><span className="mx-2">/</span>
            <span className="text-[var(--text)]">{activeCatName}</span>
          </nav>
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3 tracking-tighter">{activeCatName}</h1>
          <p className="text-[var(--text-secondary)] text-base max-w-2xl">{activeCatDesc}</p>
        </RevealOnScroll>
      </section>
      <section className="mx-auto max-w-[1400px] px-4 pb-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          <Link href="/shop" className={`px-4 py-2 text-sm font-medium transition-all ${!activeCat ? "btn-primary" : "btn-ghost"}`}>All</Link>
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/shop?cat=${cat.slug}`} className={`px-4 py-2 text-sm font-medium transition-all ${activeCat === cat.slug ? "btn-primary" : "btn-ghost"}`}>{cat.name}</Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] px-4 pb-8 lg:px-8">
        <div className="flex items-center justify-between border-t border-[var(--border)] pt-6">
          <p className="text-sm text-[var(--text-muted)] font-display">{filtered.length} products</p>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm font-medium text-[var(--text)]">Sort by</label>
            <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)} className="input-brand px-4 py-2 text-sm">
              {sortOptions.map((opt) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
            </select>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] px-4 pb-20 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, index) => (<ProductCard key={product.id} product={product} index={index} />))}
        </div>
        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-[var(--text-secondary)]">No products found in this category.</p>
            <Link href="/shop" className="mt-4 inline-block"><Button variant="outline">View All Products <ChevronRight size={16} /></Button></Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1400px] px-4 pt-28 pb-20"><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{Array.from({length:8}).map((_,i)=><div key={i} className="h-96 skeleton-shimmer" />)}</div></div>}>
      <ShopContent />
    </Suspense>
  );
}
