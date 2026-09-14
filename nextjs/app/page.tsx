"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, ShieldCheck, RotateCcw, ChevronRight, Clock, Gem, Award, Wrench } from "lucide-react";
import { api } from "@/lib/api/client";
import { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useMemo } from "react";

const trustItems = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: ShieldCheck, title: "Quality Promise", desc: "Solid metals, honest construction" },
  { icon: RotateCcw, title: "7-Day Returns", desc: "Request within 7 days" },
  { icon: Gem, title: "Crafted to Last", desc: "Built for 20 years, not 20 wears" },
];

const catConfig = [
  { name: "Necklaces & Pendants", desc: "Sterling silver and gold vermeil chains, pendants, and dog tags. Solid metals, honest construction.", slug: "necklaces" },
  { name: "Rings", desc: "Signet rings, bands, and statement pieces. Cast from solid sterling silver and 14k gold vermeil. Heavyweight, not hollow.", slug: "rings" },
  { name: "Bracelets & Cuffs", desc: "Leather cuffs, chain bracelets, and beaded wristwear. Full-grain leather that ages beautifully with wear.", slug: "bracelets" },
  { name: "Accessories", desc: "Cufflinks, tie clips, wallets, and leather goods. The finishing touches that elevate the everyday.", slug: "accessories" },
];

const principles = [
  { num: "01", icon: Gem, title: "Solid Metals", desc: "No plating over base metal. Our sterling silver is 92.5% pure. Our gold vermeil is 2.5 microns thick over sterling — 5x thicker than industry standard." },
  { num: "02", icon: Award, title: "Honest Construction", desc: "Soldered jump rings, not pinched. Re-tippable chains. Re-stitchable leather. Every piece is built to be repaired, not replaced." },
  { num: "03", icon: Wrench, title: "Built to Repair", desc: "Jump rings are soldered, not pinched. Chains can be re-tipped. Leather can be re-stitched. We design for 20 years, not 20 wears." },
];

const guideTopics = [
  { title: "Sterling Silver vs Gold Vermeil: What's the Difference?", desc: "A practical guide to choosing the right metal for your lifestyle and budget.", rt: "6 min" },
  { title: "How to Care for Men's Jewelry", desc: "Simple maintenance routines that keep your pieces looking new for decades.", rt: "8 min" },
  { title: "Building a Capsule Jewelry Collection", desc: "Five pieces that cover every occasion from boardroom to weekend.", rt: "5 min" },
];

export default function HomePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProducts({ limit: 250 }).then((list) => {
      setAllProducts(list);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  // Get featured products (first 8)
  const featured = useMemo(() => allProducts.slice(0, 8), [allProducts]);

  // Get one representative image per category (use best available)
  const catImages = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of catConfig) {
      // Try to find a product with multiple images for better visual
      const product = allProducts.find(p => p.categorySlug === cat.slug && p.images.length >= 2)
        || allProducts.find(p => p.categorySlug === cat.slug && p.images.length > 0);
      if (product) map[cat.slug] = product.images[0];
    }
    return map;
  }, [allProducts]);

  // Get images for guides section
  const guideImages = useMemo(() => {
    return allProducts.slice(4, 7).map(p => p.images[0] || "").filter(Boolean);
  }, [allProducts]);

  // Hero uses a curated static background — men's luxury watch on dark surface
  const heroImage = useMemo(() => ({ main: "/hero-watch-2.jpg" }), []);

  // Get brand story image
  const brandStoryImage = useMemo(() => {
    return allProducts.find(p => p.categorySlug === "rings")?.images[1] || allProducts[1]?.images[0] || "";
  }, [allProducts]);

  return (<>
    {/* 1. HERO — Full-bleed editorial */}
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background — large product image with heavy overlay */}
      <div className="absolute inset-0">
        {heroImage ? (
          <motion.div initial={{opacity:0,scale:1.05}} animate={{opacity:1,scale:1}} transition={{duration:1.2,ease:"easeOut"}} className="absolute inset-0">
            <img src={heroImage.main} alt="" className="w-full h-full object-cover" />
            {/* Multi-layer gradient for depth and text legibility */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, var(--bg) 0%, rgba(28,30,34,0.92) 35%, rgba(28,30,34,0.6) 60%, rgba(28,30,34,0.4) 100%)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(28,30,34,0.3) 0%, transparent 30%, transparent 70%, var(--bg) 100%)" }} />
            {/* Warm accent glow from the image side */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-[0.08] blur-[120px]" style={{ background: "var(--accent)" }} />
          </motion.div>
        ) : (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 lg:px-8 pt-24 pb-20">
        <div className="max-w-2xl">
          <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.5}} className="flex items-center gap-3 mb-8">
            <div className="w-12 h-px bg-[var(--accent)]" />
            <span className="text-[var(--accent)] text-xs font-display tracking-[0.3em] uppercase">Solid Metals · Honest Construction</span>
          </motion.div>

          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.15}} className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[0.9] tracking-tighter font-bold mb-8">
            <span className="block text-[var(--text)]">Wear it like</span>
            <span className="block brand-text">you mean it.</span>
          </motion.h1>

          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.35}} className="text-[var(--text-secondary)] text-lg lg:text-xl mb-12 max-w-lg leading-relaxed">
            Solid sterling silver and gold vermeil. No plating, no shortcuts. Just jewelry built to outlast trends.
          </motion.p>

          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.5}} className="flex flex-wrap gap-4 items-center">
            <Link href="/shop"><button className="btn-primary glow-cta flex items-center gap-2">Shop Collection <ChevronRight size={18} /></button></Link>
            <Link href="/about"><button className="btn-ghost">Our Craft</button></Link>
          </motion.div>

          {/* Trust microcopy */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.8,delay:0.8}} className="flex items-center gap-6 mt-12 text-xs text-[var(--text-muted)] font-display tracking-wider uppercase">
            <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-[var(--accent)]" /> 1-Year Warranty</span>
            <span className="flex items-center gap-2"><RotateCcw size={14} className="text-[var(--accent)]" /> 7-Day Returns</span>
            <span className="flex items-center gap-2"><Truck size={14} className="text-[var(--accent)]" /> Free Ship $50+</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1,delay:1.2}} className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[var(--text-muted)] text-[10px] tracking-[0.3em] uppercase font-display">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[var(--accent)] to-transparent" />
      </motion.div>
    </section>

    {/* 2. FEATURED — 4-column grid */}
    <section className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 mb-12">
        <RevealOnScroll className="flex items-end justify-between">
          <div><h2 className="font-display text-4xl lg:text-5xl tracking-tighter font-bold"><span className="metal-text">Featured</span></h2></div>
          <Link href="/shop" className="text-sm text-[var(--accent)] font-display tracking-wider flex items-center gap-2 hover:gap-3 transition-all">VIEW ALL <ChevronRight size={16} /></Link>
        </RevealOnScroll>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({length: 4}).map((_,i) => <div key={i} className="aspect-[3/4] skeleton-shimmer rounded-sm" />)
            : featured.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>

    {/* 3. CATEGORIES — with real product images */}
    <section className="section-elevated py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <RevealOnScroll className="mb-12"><h2 className="font-display text-4xl lg:text-5xl tracking-tighter font-bold"><span className="metal-text">Collections</span></h2></RevealOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {catConfig.map((cat, i) => (
            <RevealOnScroll key={cat.slug} delay={i * 0.1}>
              <Link href={`/shop?cat=${cat.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border)] card-brand rounded-sm">
                  {catImages[cat.slug] ? (
                    <img src={catImages[cat.slug]} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  ) : (
                    <div className="w-full h-full bg-[var(--surface-elevated)] flex items-center justify-center">
                      <span className="text-[var(--text-muted)] text-xs">Loading...</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <h3 className="font-display text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">{cat.name}</h3>
                    <p className="text-sm text-white/70 mb-3 line-clamp-2">{cat.desc}</p>
                    <span className="text-[var(--accent)] font-display text-xs tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">EXPLORE <ChevronRight size={14} /></span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* 4. WHY QELORA */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12"><h2 className="font-display text-4xl lg:text-5xl tracking-tighter font-bold"><span className="metal-text">Why Qelora</span></h2></RevealOnScroll>
      <div className="space-y-0">
        {principles.map((p, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <div className={`grid grid-cols-1 md:grid-cols-12 gap-6 py-12 border-t border-[var(--border)] last:border-b items-center ${i % 2 === 1 ? 'md:[direction:rtl]' : ''}`}>
              <div className="md:col-span-3 md:[direction:ltr]">
                <span className="font-display text-7xl lg:text-8xl font-bold text-[var(--accent)]/20">{p.num}</span>
              </div>
              <div className="md:col-span-1 md:[direction:ltr] flex md:justify-center">
                <p.icon size={36} className="text-[var(--accent)]" />
              </div>
              <div className="md:col-span-8 md:[direction:ltr]">
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-[var(--text)] mb-3">{p.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>

    {/* 5. BRAND STORY — with real product image background */}
    <section className="relative py-32 lg:py-48 overflow-hidden bg-[var(--bg-secondary)]">
      {brandStoryImage && (
        <div className="absolute inset-0">
          <img src={brandStoryImage} alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-secondary)]/90 to-[var(--bg-secondary)]" />
        </div>
      )}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <RevealOnScroll>
          <h2 className="font-display text-4xl lg:text-6xl tracking-tighter font-bold mb-6 text-[var(--text)]">Built to last,<br/>not to trend</h2>
          <div className="divider-brand w-24 mx-auto mb-6" />
          <p className="text-[var(--text-secondary)] text-lg mb-4 leading-relaxed">Every piece is made with solid sterling silver and gold vermeil — no base metal, no shortcuts. Built to last decades, not seasons.</p>
          <p className="text-[var(--text-secondary)] text-lg mb-8 leading-relaxed">Soldered jump rings. Re-tippable chains. Re-stitchable leather. Jewelry designed to be repaired, not replaced.</p>
          <Link href="/about"><Button variant="outline" size="md">Our Story <ChevronRight size={16} /></Button></Link>
        </RevealOnScroll>
      </div>
    </section>

    {/* 6. BRAND VALUES */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12"><h2 className="font-display text-4xl lg:text-5xl tracking-tighter font-bold"><span className="metal-text">Our Standards</span></h2></RevealOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Gem, title: "Solid Metals Only", desc: "Sterling silver (92.5% pure) and gold vermeil (2.5 microns over sterling). No base metal, no flash plating." },
          { icon: Award, title: "Honest Construction", desc: "Soldered jump rings. Re-tippable chains. Re-stitchable leather. Built to be repaired, not replaced." },
          { icon: Wrench, title: "Built to Repair", desc: "We design for 20 years, not 20 wears. Repairable construction means your jewelry grows with you." },
        ].map((item, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <div className="border border-[var(--border)] bg-[var(--surface)] p-8 card-brand rounded-sm">
              <item.icon size={32} className="text-[var(--accent)] mb-4" />
              <h3 className="font-display text-xl font-bold text-[var(--text)] mb-3">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>

    {/* 7. TRUST STRIP */}
    <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <RevealOnScroll key={i} delay={i * 0.08} className="flex items-center gap-3">
              <item.icon size={22} className="text-[var(--accent)] flex-shrink-0" />
              <div><p className="text-sm font-medium text-[var(--text)]">{item.title}</p><p className="text-xs text-[var(--text-muted)]">{item.desc}</p></div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* 8. GUIDES — with real product images */}
    <section className="py-24 lg:py-32 max-w-[1400px] mx-auto px-4 lg:px-8">
      <RevealOnScroll className="mb-12"><h2 className="font-display text-4xl lg:text-5xl tracking-tighter font-bold"><span className="metal-text">Guides</span></h2></RevealOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guideTopics.map((g, i) => (
          <RevealOnScroll key={i} delay={i * 0.1} className="h-full">
            <Link href="/about" className="group block h-full">
              <div className="border border-[var(--border)] bg-[var(--surface)] overflow-hidden card-brand rounded-sm h-full flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)]">
                  {guideImages[i] ? (
                    <img src={guideImages[i]} alt={g.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  ) : (
                    <div className="w-full h-full bg-[var(--surface-elevated)] flex items-center justify-center">
                      <span className="text-[var(--text-muted)] text-xs">Loading...</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 text-white text-xs px-2 py-1 rounded-sm"><Clock size={12} /> {g.rt}</div>
                </div>
                <div className="p-5 flex flex-1 flex-col">
                  <h3 className="font-display text-lg font-semibold text-[var(--text)] mb-2 min-h-[3.5rem] group-hover:text-[var(--accent)] transition-colors">{g.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{g.desc}</p>
                </div>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  </>);
}
