'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart, cartTotal } from '@/lib/store/cart';
import { useAuth } from '@/lib/store/auth';
import { formatUSD } from '@/lib/format';
import { CheckCircle, Lock, Truck, ChevronRight } from 'lucide-react';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const total = cartTotal(items);
  const { isAuthenticated, user } = useAuth();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => `ARG-${Date.now().toString(36).toUpperCase()}`);

  const shipping = total >= 50 ? 0 : 7.95;
  const tax = total * 0.0875;
  const grandTotal = total + shipping + tax;

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <RevealOnScroll>
          <CheckCircle size={64} className="text-[var(--accent)] mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] mb-3">Order Confirmed (Demo)</h1>
          <p className="text-sm text-[var(--text-secondary)] mb-2">Order #{orderId}</p>
          <p className="text-sm text-[var(--text-muted)] mb-8">This is a demo confirmation. No payment was processed and no order was shipped.</p>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm text-left mb-8">
            <h2 className="font-display text-lg font-bold text-[var(--text)] mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variant}`} className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">{item.title} x{item.qty}</span>
                  <span className="text-[var(--text)]">{formatUSD(item.price * item.qty)}</span>
                </div>
              ))}
              <div className="border-t border-[var(--border)] pt-2 mt-2 flex justify-between font-semibold">
                <span className="text-[var(--text)]">Total</span>
                <span className="text-[var(--accent)]">{formatUSD(grandTotal)}</span>
              </div>
            </div>
          </div>
          <Link href="/" className="btn-primary inline-block px-8 py-3 rounded-sm text-sm uppercase tracking-wider">Continue Shopping</Link>
        </RevealOnScroll>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] mb-3">Your cart is empty</h1>
        <p className="text-sm text-[var(--text-muted)] mb-8">Add some items before checking out.</p>
        <Link href="/shop" className="btn-primary inline-block px-8 py-3 rounded-sm text-sm uppercase tracking-wider">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8 text-xs font-display tracking-wider">
        {['Contact', 'Shipping', 'Review'].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step > i + 1 ? 'bg-[var(--accent)] text-[var(--text)]' : step === i + 1 ? 'bg-[var(--accent)] text-[var(--text)]' : 'bg-[var(--surface-elevated)] text-[var(--text-muted)]'}`}>{step > i + 1 ? '✓' : i + 1}</span>
            <span className={step >= i + 1 ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'}>{label}</span>
            {i < 2 && <ChevronRight size={14} className="text-[var(--text-muted)]" />}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-sm p-3 text-xs flex items-center gap-2" style={{ background: 'var(--surface-elevated)', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
        <Lock size={14} /> Demo mode — no real payment is processed. Mock checkout for preview purposes.
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {step === 1 && (
            <RevealOnScroll>
              <div className="rounded-sm p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 className="font-semibold mb-4 text-[var(--text)]">Contact Information</h2>
                <div className="space-y-3">
                  <input type="email" required placeholder="Email address" defaultValue={user?.email || ''} className="input-brand w-full px-4 py-3 text-sm rounded-sm" />
                  <input type="tel" placeholder="Phone number (optional)" className="input-brand w-full px-4 py-3 text-sm rounded-sm" />
                </div>
                {!isAuthenticated && (
                  <p className="mt-3 text-xs text-[var(--text-muted)]">Have an account? <a href="/login" className="text-[var(--accent)] link-underline">Sign in</a> for faster checkout</p>
                )}
                <button onClick={() => setStep(2)} className="btn-primary mt-6 w-full py-3 rounded-sm text-sm uppercase tracking-wider">Continue to Shipping</button>
              </div>
            </RevealOnScroll>
          )}

          {step === 2 && (
            <RevealOnScroll>
              <div className="rounded-sm p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 className="font-semibold mb-4 text-[var(--text)]">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="First name" className="input-brand px-4 py-3 text-sm rounded-sm col-span-1" />
                  <input required placeholder="Last name" className="input-brand px-4 py-3 text-sm rounded-sm col-span-1" />
                  <input required placeholder="Street address" className="input-brand px-4 py-3 text-sm rounded-sm col-span-2" />
                  <input required placeholder="City" className="input-brand px-4 py-3 text-sm rounded-sm" />
                  <select required className="input-brand px-4 py-3 text-sm rounded-sm"><option>United States</option></select>
                  <input required placeholder="State" className="input-brand px-4 py-3 text-sm rounded-sm" />
                  <input required placeholder="ZIP code" className="input-brand px-4 py-3 text-sm rounded-sm" />
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <Truck size={14} className="text-[var(--accent)]" /> Free shipping on orders over $50. Standard delivery: 2-6 business days.
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost px-6 py-3 rounded-sm text-sm">Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-1 py-3 rounded-sm text-sm uppercase tracking-wider">Continue to Review</button>
                </div>
              </div>
            </RevealOnScroll>
          )}

          {step === 3 && (
            <RevealOnScroll>
              <div className="rounded-sm p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 className="font-semibold mb-4 text-[var(--text)]">Review & Place Order</h2>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">Shipping Method</p>
                    <p className="text-[var(--text)]">Standard Shipping ({shipping === 0 ? 'Free' : formatUSD(shipping)}) — 2-6 business days</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">Payment</p>
                    <p className="text-[var(--text-muted)] italic">Demo mode — no payment required. Click "Place Demo Order" to simulate checkout.</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-ghost px-6 py-3 rounded-sm text-sm">Back</button>
                  <button onClick={() => setOrderPlaced(true)} className="btn-primary flex-1 py-3 rounded-sm text-sm uppercase tracking-wider glow-cta">Place Demo Order</button>
                </div>
              </div>
            </RevealOnScroll>
          )}
        </div>

        {/* Order Summary */}
        <div className="rounded-sm p-6 h-fit sticky top-24" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
          <h2 className="font-semibold mb-4 text-[var(--text)]">Order Summary</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="flex gap-3 text-sm">
                <img src={item.image} alt="" className="h-12 w-12 rounded object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="line-clamp-1 text-[var(--text)]">{item.title}</div>
                  <div className="text-xs text-[var(--text-muted)]">x{item.qty} · {item.variant}</div>
                </div>
                <span className="font-medium text-[var(--text)] flex-shrink-0">{formatUSD(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 space-y-2 text-sm" style={{ borderColor: 'var(--border)' }}>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Subtotal</span><span className="text-[var(--text)]">{formatUSD(total)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Shipping</span><span className="text-[var(--text)]">{shipping === 0 ? 'Free' : formatUSD(shipping)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Tax (est.)</span><span className="text-[var(--text)]">{formatUSD(tax)}</span></div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t border-[var(--border)]">
              <span className="text-[var(--text)]">Total</span><span style={{ color: 'var(--accent)' }}>{formatUSD(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
