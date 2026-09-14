import { siteConfig } from '@/config/site';
export default function AboutPage() {
  return <div className="mx-auto max-w-4xl px-4 py-24">
    <p className="text-sm uppercase tracking-widest text-[var(--accent)]">Jewelry & Accessories</p>
    <h1 className="font-display text-4xl font-bold mt-4">About Qelora</h1>
    <p className="mt-8 leading-8 text-[var(--text-secondary)]">Qelora is operated by QELORA TRADING LLC. Explore our collection of necklaces, rings, bracelets, watches and accessories, with product details and available options on each product page.</p>
    <section className="mt-10 border border-[var(--border)] p-8">
      <h2 className="font-display text-xl font-semibold">Company Information</h2>
      <dl className="mt-6 space-y-4 text-sm">
        <div><dt className="text-[var(--text-muted)]">Registered company</dt><dd className="mt-1">{siteConfig.legal.companyName}</dd></div>
        <div><dt className="text-[var(--text-muted)]">Registration date</dt><dd className="mt-1">{siteConfig.registeredAt}</dd></div>
        <div><dt className="text-[var(--text-muted)]">Company address</dt><dd className="mt-1">{siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}, United States</dd></div>
        <div><dt className="text-[var(--text-muted)]">Customer support</dt><dd className="mt-1"><a href={`mailto:${siteConfig.email}`} className="text-[var(--accent)]">{siteConfig.email}</a></dd></div>
      </dl>
    </section>
  </div>;
}
