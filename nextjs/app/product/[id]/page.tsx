'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api/client';
import { Product } from '@/lib/api/types';
import { useCart } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';
import { Reveal } from '@/components/Reveal';

/* ═══════════════════════════════════════════════════════════════
   PRODUCT PAGE — Amazon 7-Slot + Premium DTC Hybrid
   Desktop: 2-column (gallery left, sticky details right)
   Mobile: gallery-first, sticky add-to-cart bar
   ═══════════════════════════════════════════════════════════════ */

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [showStickyBar, setShowStickyBar] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);

  useEffect(() => {
    if (params.id) {
      api.getProduct(params.id as string).then((p) => {
        setProduct(p);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [params.id]);

  // Sticky bar: show when add-to-cart scrolls out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (detailsRef.current) observer.observe(detailsRef.current);
    return () => observer.disconnect();
  }, [product]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  if (loading) return <div className="mx-auto max-w-6xl px-4 py-20 text-center opacity-50">Loading...</div>;
  if (!product) notFound();

  const variant = product.variants[selectedVariant];
  const images = product.images.length > 0 ? product.images : ['/images/placeholder.png'];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "description": product.description,
    "image": product.images,
    "sku": product.id,
    "offers": {
      "@type": "Offer",
      "price": variant?.price || product.price,
      "priceCurrency": "USD",
      "availability": variant?.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      {/* Breadcrumb */}
      <nav className="mb-4 text-xs opacity-50">
        <Link href="/" className="hover:opacity-100">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:opacity-100">Shop</Link>
        <span className="mx-2">/</span>
        <span className="opacity-70">{product.title}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        {/* ═══ LEFT: IMAGE GALLERY ═══ */}
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          {/* Thumbnails — vertical strip */}
          <div className="flex gap-2 md:flex-col overflow-x-auto md:overflow-y-auto md:max-h-[600px]">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)}
                className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all"
                style={{ borderColor: i === activeImage ? 'var(--accent)' : 'var(--border)' }}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main image with zoom */}
          <div className="relative flex-1 overflow-hidden rounded-2xl cursor-crosshair"
            style={{ background: 'var(--surface)' }}
            onMouseEnter={() => setZooming(true)}
            onMouseLeave={() => setZooming(false)}
            onMouseMove={handleMouseMove}>
            <img
              src={images[activeImage]}
              alt={product.title}
              className="w-full aspect-square object-cover transition-transform duration-200"
              style={zooming ? {
                transform: 'scale(2)',
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              } : {}}
              fetchPriority="high"
            />
            {/* Image counter */}
            <div className="absolute bottom-3 right-3 rounded-full px-2 py-1 text-xs"
              style={{ background: 'rgba(0,0,0,0.6)', color: '#fff' }}>
              {activeImage + 1} / {images.length}
            </div>
          </div>
        </div>

        {/* ═══ RIGHT: PRODUCT DETAILS (sticky on desktop) ═══ */}
        <div ref={detailsRef} className="flex flex-col">
          <div className="md:sticky md:top-24">
            {/* Title + Rating */}
            <h1 className="text-2xl font-semibold md:text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
              {product.title}
            </h1>
            <div className="mt-2 flex items-center gap-3">
              {product.reviewCount > 0 ? (
                <>
                  <div className="flex items-center gap-1 text-sm" style={{ color: 'var(--accent)' }}>
                    {'★'.repeat(Math.round(product.rating))}
                  </div>
                  <span className="text-xs opacity-50">({product.reviewCount} reviews)</span>
                </>
              ) : (
                <span className="text-xs opacity-40 italic">New arrival</span>
              )}
            </div>

            {/* Price */}
            <div className="mt-4 text-3xl font-bold" style={{ color: 'var(--accent)' }}>
              {formatUSD(variant?.price || product.price)}
            </div>

            {/* Benefit line */}
            <p className="mt-3 text-sm leading-relaxed opacity-70">{product.description}</p>

            {/* Variant Selector — visible swatches, not dropdown */}
            {product.variants.length > 1 && (
              <div className="mt-6">
                <div className="text-sm font-medium mb-3">
                  {product.variants[0]?.title?.includes(':') ? product.variants[0].title.split(':')[0].trim() : 'Options'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button key={v.id} onClick={() => { setSelectedVariant(i); setActiveImage(0); }}
                      className="relative rounded-full border px-4 py-2 text-sm transition-all"
                      style={{
                        borderColor: i === selectedVariant ? 'var(--accent)' : 'var(--border)',
                        background: i === selectedVariant ? 'var(--accent)' : 'transparent',
                        color: i === selectedVariant ? 'var(--text)' : 'var(--text)',
                        opacity: v.available ? 1 : 0.4,
                      }}
                      disabled={!v.available}>
                      {v.title}
                      {!v.available && <span className="absolute -top-1 -right-1 text-xs">✕</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full border" style={{ borderColor: 'var(--border)' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-sm hover:opacity-70">-</button>
                <span className="px-3 text-sm font-medium min-w-[2rem] text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-sm hover:opacity-70">+</button>
              </div>
              <button
                onClick={() => {
                  add({ productId: product.id, title: product.title, price: variant?.price || product.price,
                    image: images[0], qty, variant: variant?.title || 'Default' });
                  setCart(true);
                }}
                className="flex-1 rounded-full py-3.5 text-sm font-semibold transition-colors"
                style={{ background: 'var(--accent)', color: 'var(--text)' }}>
                Add to Cart
              </button>
            </div>

            {/* Trust signals — shipping & returns near CTA */}
            <div className="mt-4 rounded-xl p-4 text-xs space-y-2" style={{ background: 'var(--surface-elevated)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>✓</span>
                <span>Solid sterling silver and gold vermeil</span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>✓</span>
                <span>Built to be repaired, not replaced</span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>✓</span>
                <span><strong>7-day</strong> return window (see <a href="/returns" className="text-[var(--accent)] link-underline">policy</a>)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ BELOW FOLD: Product Details ═══ */}
      <div className="mt-16 grid gap-12 md:grid-cols-2">
        {/* Specs */}
        <Reveal>
          <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Product Details</h2>
            <dl className="space-y-3 text-sm">
              {Object.entries(product.specs || {}).map(([k, v]) => (
                <div key={k} className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
              {product.materials?.length > 0 && (
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="opacity-50">Materials</dt>
                  <dd className="font-medium">{product.materials.join(', ')}</dd>
                </div>
              )}
            </dl>
          </div>
        </Reveal>

        {/* Reviews — only shown when real reviews exist */}
        {product.reviewCount > 0 && product.reviews && product.reviews.length > 0 ? (
          <Reveal delay={0.1}>
            <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Customer Reviews</h2>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{product.rating.toFixed(1)}</span>
                <span className="text-sm opacity-50">({product.reviewCount} reviews)</span>
              </div>
              <div className="space-y-4 text-sm">
                {product.reviews.slice(0, 5).map((review) => (
                  <div key={review.id} className="p-3 rounded-lg" style={{ background: 'var(--surface-elevated)' }}>
                    <div className="font-medium">{review.title}</div>
                    <p className="mt-1 opacity-70">{review.body}</p>
                    <div className="mt-2 text-xs opacity-40">— {review.author}{review.verified ? ' · Verified Buyer' : ''}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <div className="rounded-2xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <h2 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Customer Reviews</h2>
              <p className="text-sm opacity-50">No reviews yet. Be the first to share your experience.</p>
            </div>
          </Reveal>
        )}
      </div>

      {/* ═══ MOBILE STICKY ADD-TO-CART BAR ═══ */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 py-3 glass"
          style={{ borderTop: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">{product.title}</div>
              <div className="text-sm font-bold" style={{ color: 'var(--accent)' }}>
                {formatUSD(variant?.price || product.price)}
              </div>
            </div>
            <button
              onClick={() => {
                add({ productId: product.id, title: product.title, price: variant?.price || product.price,
                  image: images[0], qty: 1, variant: variant?.title || 'Default' });
                setCart(true);
              }}
              className="shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold"
              style={{ background: 'var(--accent)', color: 'var(--text)' }}>
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
