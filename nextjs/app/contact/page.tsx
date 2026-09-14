import Link from 'next/link';
import { siteConfig } from '@/config/site';
export default function ContactPage() {
  return <div className="mx-auto max-w-4xl px-4 py-24">
    <h1 className="font-display text-4xl font-bold">Contact Us</h1>
    <p className="mt-4 text-[var(--text-secondary)]">For product questions, availability and order assistance, please email our support team.</p>
    <div className="mt-10 grid gap-8 md:grid-cols-2">
      <section className="border border-[var(--border)] p-8">
        <h2 className="font-display text-xl font-semibold">{siteConfig.legal.companyName}</h2>
        <address className="mt-6 not-italic leading-7 text-[var(--text-secondary)]">{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />United States</address>
        <a className="mt-6 inline-block text-[var(--accent)]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <p className="mt-4 text-sm text-[var(--text-muted)]">Please contact us before returning a product.</p>
      </section>
      <section className="border border-[var(--border)] p-8">
        <h2 className="font-display text-xl font-semibold">How can we help?</h2>
        <p className="mt-4 text-[var(--text-secondary)]">Include the product name and your question. For an existing order, include your order number. Please do not send payment card details by email.</p>
        <a href={`mailto:${siteConfig.email}`} className="btn-primary mt-6 inline-block px-6 py-3">Email Support</a>
        <div className="mt-8 flex gap-6 text-sm"><Link href="/shipping">Shipping</Link><Link href="/returns">Returns</Link><Link href="/faq">FAQ</Link></div>
      </section>
    </div>
  </div>;
}
