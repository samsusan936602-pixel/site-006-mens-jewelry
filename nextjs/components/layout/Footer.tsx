"use client";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SiAmericanexpress, SiApplepay, SiMastercard, SiPaypal, SiVisa } from "react-icons/si";
import { siteConfig } from "@/config/site";


export function Footer() {
  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl font-bold tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">QELORA</Link>
            <p className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed">Refined jewelry and accessories for men who value craftsmanship over trends.</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4 font-display">Shop</h4>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">All Products</Link></li>
              <li><Link href="/shop?cat=necklaces" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Necklaces</Link></li>
              <li><Link href="/shop?cat=rings" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Rings</Link></li>
              <li><Link href="/shop?cat=bracelets" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Bracelets</Link></li>
              <li><Link href="/shop?cat=watches" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Watches</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4 font-display">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Returns</Link></li>
              <li><Link href="/warranty" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Warranty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4 font-display">Guides</h4>
            <ul className="space-y-2">
              <li><Link href="/size-guide" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Size Guide</Link></li>
              <li><Link href="/care-guide" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Care Guide</Link></li>
              <li><Link href="/about" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4 font-display">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookie-policy" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Cookie Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Refund Policy</Link></li>
              <li><Link href="/prop65" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/privacy#ccpa" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Do Not Sell My Info</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4 font-display">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"><MapPin size={16} className="mt-0.5 flex-shrink-0 text-[var(--accent)]" /><span>{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</span></li>
              <li className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Mail size={16} className="flex-shrink-0 text-[var(--accent)]" /><a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--accent)] transition-colors">{siteConfig.email}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-5">
            <p className="text-xs text-[var(--text-muted)] font-display">© {new Date().getFullYear()} {siteConfig.legal.companyName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <div className="flex flex-wrap items-center justify-center gap-3 text-[var(--text-secondary)]" role="list" aria-label="Payment methods planned for launch">
                <span className="mr-1 text-[9px] uppercase tracking-[0.18em] font-semibold text-[var(--text-muted)]">Payments at launch</span>
                <span role="listitem" title="Visa" className="flex h-7 w-10 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)]" aria-label="Visa"><SiVisa className="h-4 w-7" aria-hidden="true" /></span>
                <span role="listitem" title="Mastercard" className="flex h-7 w-10 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)]" aria-label="Mastercard"><SiMastercard className="h-4 w-6" aria-hidden="true" /></span>
                <span role="listitem" title="American Express" className="flex h-7 w-10 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)]" aria-label="American Express"><SiAmericanexpress className="h-4 w-6" aria-hidden="true" /></span>
                <span role="listitem" title="PayPal" className="flex h-7 w-10 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)]" aria-label="PayPal"><SiPaypal className="h-4 w-4" aria-hidden="true" /></span>
                <span role="listitem" title="Apple Pay" className="flex h-7 w-10 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)]" aria-label="Apple Pay"><SiApplepay className="h-5 w-7" aria-hidden="true" /></span>
              </div>
              <span className="hidden sm:inline text-xs text-[var(--text-muted)]">·</span>
              <Link href="/accessibility" className="text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}