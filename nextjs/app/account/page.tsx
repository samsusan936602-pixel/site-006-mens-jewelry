"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Package, LogOut, ShoppingBag } from "lucide-react";
import { useAuth } from "@/lib/store/auth";
import { useCart, cartTotal } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, hydrate, logout } = useAuth();
  const items = useCart((s) => s.items);
  const total = cartTotal(items);
  const [checked, setChecked] = useState(false);

  useEffect(() => { hydrate(); setChecked(true); }, [hydrate]);
  useEffect(() => { if (checked && !isAuthenticated) router.push("/login"); }, [checked, isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return <div className="mx-auto max-w-4xl px-4 py-28 text-center opacity-50">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-28">
      <RevealOnScroll>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-16 h-16 rounded-full bg-[var(--accent)] flex items-center justify-center">
            <User size={28} className="text-[var(--text)]" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)]">{user.name}</h1>
            <p className="text-sm text-[var(--text-muted)]">{user.email}</p>
          </div>
        </div>
      </RevealOnScroll>

      <div className="grid gap-6 md:grid-cols-2">
        <RevealOnScroll delay={0.1}>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm">
            <div className="flex items-center gap-3 mb-4">
              <ShoppingBag size={20} className="text-[var(--accent)]" />
              <h2 className="font-display text-lg font-bold text-[var(--text)]">Cart</h2>
            </div>
            {items.length > 0 ? (
              <>
                <p className="text-sm text-[var(--text-secondary)] mb-2">{items.length} item(s) — {formatUSD(total)}</p>
                <Link href="/cart" className="text-sm text-[var(--accent)] link-underline">View cart</Link>
              </>
            ) : (
              <p className="text-sm text-[var(--text-muted)]">Your cart is empty</p>
            )}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm">
            <div className="flex items-center gap-3 mb-4">
              <Package size={20} className="text-[var(--accent)]" />
              <h2 className="font-display text-lg font-bold text-[var(--text)]">Orders</h2>
            </div>
            <p className="text-sm text-[var(--text-muted)]">No orders yet. Orders will appear here after checkout is enabled.</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3}>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm md:col-span-2">
            <h2 className="font-display text-lg font-bold text-[var(--text)] mb-4">Account Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b border-[var(--border)] pb-2"><span className="text-[var(--text-muted)]">Name</span><span className="text-[var(--text)]">{user.name}</span></div>
              <div className="flex justify-between border-b border-[var(--border)] pb-2"><span className="text-[var(--text-muted)]">Email</span><span className="text-[var(--text)]">{user.email}</span></div>
              <div className="flex justify-between border-b border-[var(--border)] pb-2"><span className="text-[var(--text-muted)]">Member since</span><span className="text-[var(--text)]">{new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
            </div>
            <button onClick={() => { logout(); router.push("/"); }} className="mt-6 flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--danger)] transition-colors">
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
