'use client';
import { Reveal } from '@/components/Reveal';
import { Mail, Phone, MapPin, Clock, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (<div className="mx-auto max-w-5xl px-4 py-28">
    <Reveal><h1 className="font-display text-4xl font-bold tracking-tighter text-[var(--text)]">Contact Us</h1><p className="mt-2 text-sm text-[var(--text-muted)] font-display">We're here to help. Reach out and we'll respond within 1-2 business days.</p></Reveal>
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left — Contact Info */}
      <Reveal delay={0.1}>
        <div className="space-y-8">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4 font-display">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3"><Mail size={20} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-[var(--text)]">Email</p><a href="mailto:support@argent.co" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">support@argent.co</a></div></div>
              <div className="flex items-start gap-3"><Phone size={20} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-[var(--text)]">Phone</p><p className="text-sm text-[var(--text-secondary)]">+1-800-555-0193</p></div></div>
              <div className="flex items-start gap-3"><MapPin size={20} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-[var(--text)]">Address</p><p className="text-sm text-[var(--text-secondary)]">1800 Vine St, Suite 300<br/>Los Angeles, CA 90028<br/>United States</p></div></div>
              <div className="flex items-start gap-3"><Clock size={20} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-medium text-[var(--text)]">Business Hours</p><p className="text-sm text-[var(--text-secondary)]">Mon–Fri: 9 AM – 6 PM PT<br/>Sat–Sun: Closed</p></div></div>
            </div>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm">
            <h3 className="font-display text-sm font-semibold text-[var(--text)] mb-3">Quick Links</h3>
            <div className="space-y-2">
              <a href="/faq" className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">FAQ <ChevronRight size={14} /></a>
              <a href="/shipping" className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Shipping Info <ChevronRight size={14} /></a>
              <a href="/returns" className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Returns <ChevronRight size={14} /></a>
              <a href="/warranty" className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Warranty <ChevronRight size={14} /></a>
              <a href="/size-guide" className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Size Guide <ChevronRight size={14} /></a>
              <a href="/care-guide" className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Care Guide <ChevronRight size={14} /></a>
            </div>
          </div>
        </div>
      </Reveal>
      {/* Right — Contact Form */}
      <Reveal delay={0.2}>
        {submitted ? (
          <div className="border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-8 rounded-sm text-center">
            <h3 className="font-display text-xl font-bold text-[var(--text)] mb-2">Message Received</h3>
            <p className="text-sm text-[var(--text-secondary)]">Thank you for reaching out. We'll respond within 1-2 business days.</p>
            <button onClick={() => setSubmitted(false)} className="btn-ghost mt-6 text-sm">Send Another Message</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2 font-display">Send a Message</h2>
            <div><label className="block text-xs text-[var(--text-muted)] mb-1.5 font-display tracking-wider uppercase">Name *</label><input required type="text" className="input-brand w-full rounded-sm" placeholder="Your full name" /></div>
            <div><label className="block text-xs text-[var(--text-muted)] mb-1.5 font-display tracking-wider uppercase">Email *</label><input required type="email" className="input-brand w-full rounded-sm" placeholder="you@example.com" /></div>
            <div><label className="block text-xs text-[var(--text-muted)] mb-1.5 font-display tracking-wider uppercase">Subject</label>
              <select className="input-brand w-full rounded-sm"><option>General Inquiry</option><option>Order Support</option><option>Product Question</option><option>Return / Exchange</option><option>Warranty Claim</option><option>Wholesale / Partnership</option><option>Other</option></select>
            </div>
            <div><label className="block text-xs text-[var(--text-muted)] mb-1.5 font-display tracking-wider uppercase">Message *</label><textarea required rows={5} className="input-brand w-full rounded-sm resize-none" placeholder="How can we help?" /></div>
            <p className="text-xs text-[var(--text-muted)]">By submitting this form, you agree to our <a href="/privacy" className="text-[var(--accent)] link-underline">Privacy Policy</a>. We use your information solely to respond to your inquiry.</p>
            <button type="submit" className="btn-primary glow-cta w-full">Send Message</button>
          </form>
        )}
      </Reveal>
    </div>
  </div>);
}
