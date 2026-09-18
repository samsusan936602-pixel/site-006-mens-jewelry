"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";
import { useCart, cartCount } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { useAuth } from "@/lib/store/auth";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const items = useCart((s) => s.items);
  const hydrateCart = useCart((s) => s.hydrate);
  const count = cartCount(items);
  const setCart = useUI((s) => s.setCart);
  const { isAuthenticated, hydrate } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { hydrateCart(); }, [hydrateCart]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      <div className="bg-[var(--bg-secondary)] border-b border-[var(--border)] text-center py-2 text-xs tracking-[0.2em] uppercase text-[var(--text-muted)] font-display">
        <span className="text-[var(--accent)] font-semibold">FREE SHIPPING</span> on orders over $50
      </div>
      <header className={cn("sticky top-0 z-50 transition-all duration-300", scrolled ? "glass-panel shadow-lg" : "bg-[var(--bg)]")}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-[var(--text)]" onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <Link href="/" className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">QELORA</Link>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors link-underline">{link.label}</Link>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              <Link href={isAuthenticated ? "/account" : "/login"} className="text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors" aria-label="Account">
                <User size={20} />
              </Link>
              <button onClick={() => setCart(true)} className="relative text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors" aria-label="Cart">
                <ShoppingBag size={20} />
                {count > 0 && <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-[var(--text)] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">{count}</span>}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]">
              <form onSubmit={handleSearch} className="max-w-[1400px] mx-auto px-4 lg:px-8 py-4">
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input ref={searchInputRef} type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search jewelry, watches, accessories..." className="input-brand w-full pl-12 pr-4 py-3 text-sm rounded-sm" />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]">
              <nav className="flex flex-col p-4 gap-2">
                {navLinks.map((link) => (<Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="py-3 px-4 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)] transition-all">{link.label}</Link>))}
                <Link href="/search" onClick={() => setMobileOpen(false)} className="py-3 px-4 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)] transition-all flex items-center gap-2"><Search size={16} /> Search</Link>
                <Link href={isAuthenticated ? "/account" : "/login"} onClick={() => setMobileOpen(false)} className="py-3 px-4 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)] transition-all flex items-center gap-2"><User size={16} /> {isAuthenticated ? "Account" : "Sign In"}</Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
