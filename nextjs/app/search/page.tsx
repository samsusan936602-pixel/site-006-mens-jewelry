"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { allProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { categories } from "@/config/site";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [selectedCat, setSelectedCat] = useState("");

  const results = useMemo(() => {
    let list = allProducts;
    if (query.trim()) {
      const words = query.toLowerCase().trim().split(/\s+/);
      list = list.filter(p => {
        const haystack = [p.title, p.description, p.category, p.categorySlug, ...(p.tags || [])].join(' ').toLowerCase();
        return words.every(w => haystack.includes(w));
      });
    }
    if (selectedCat) list = list.filter(p => p.categorySlug === selectedCat);
    return list;
  }, [query, selectedCat]);

  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-[1400px] px-4 pt-28 pb-8 lg:px-8">
        <RevealOnScroll>
          <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tighter text-[var(--text)] mb-6">Search</h1>
          <div className="relative max-w-2xl">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jewelry, watches, accessories..."
              autoFocus
              className="input-brand w-full pl-12 pr-12 py-4 text-base rounded-sm"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)]">
                <X size={20} />
              </button>
            )}
          </div>
        </RevealOnScroll>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSelectedCat("")} className={`px-4 py-2 text-sm font-medium transition-all rounded-sm ${!selectedCat ? "btn-primary" : "btn-ghost"}`}>All</button>
          {categories.map((cat) => (
            <button key={cat.slug} onClick={() => setSelectedCat(cat.slug)} className={`px-4 py-2 text-sm font-medium transition-all rounded-sm ${selectedCat === cat.slug ? "btn-primary" : "btn-ghost"}`}>{cat.name}</button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-8 lg:px-8">
        <div className="border-t border-[var(--border)] pt-6">
          <p className="text-sm text-[var(--text-muted)] font-display">
            {query ? `"${query}" — ` : ""}{results.length} {results.length === 1 ? "result" : "results"}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-20 lg:px-8">
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
          </div>
        ) : (
          <div className="py-20 text-center">
            <Search size={48} className="text-[var(--text-muted)] mx-auto mb-4 opacity-50" />
            <p className="text-lg text-[var(--text-secondary)] mb-2">No products found</p>
            <p className="text-sm text-[var(--text-muted)] mb-6">Try different keywords or browse our collections</p>
            <Link href="/shop" className="btn-primary inline-block px-8 py-3 rounded-sm text-sm uppercase tracking-wider">Browse All Products</Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1400px] px-4 pt-28 pb-20"><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{Array.from({length:8}).map((_,i)=><div key={i} className="h-96 skeleton-shimmer" />)}</div></div>}>
      <SearchContent />
    </Suspense>
  );
}
