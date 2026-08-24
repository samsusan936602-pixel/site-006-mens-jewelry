'use client';
import { Reveal } from '@/components/Reveal';
import { useState } from 'react';

const faqs = [
  { cat: 'Orders', q: 'How do I track my order?', a: 'Once your order ships, you will receive a shipping confirmation email with a tracking number. You can use this number on the carrier website (USPS, UPS, or FedEx) to track your package in real time.' },
  { cat: 'Orders', q: 'Can I modify or cancel my order after placing it?', a: 'We process orders within 1-2 business days. If you need to modify or cancel, contact us at support@argent.co immediately. We will do our best to accommodate your request, but once an order has been shipped, it cannot be modified or canceled.' },
  { cat: 'Orders', q: 'Do you offer gift wrapping?', a: 'Gift wrapping will be available when commerce features are launched. Currently, all orders are shipped in standard packaging designed to protect your jewelry during transit.' },
  { cat: 'Orders', q: 'Can I ship to a different address?', a: 'Yes. When checkout is enabled, you will be able to enter a separate shipping address different from your billing address. We currently ship within the United States only.' },
  { cat: 'Payment', q: 'What payment methods do you accept?', a: 'Payment methods will be configured before launch. When enabled, we will accept major credit cards (Visa, Mastercard, American Express, Discover), Apple Pay, Google Pay, and PayPal. All payments are processed by PCI-compliant third-party processors.' },
  { cat: 'Payment', q: 'Is my payment information secure?', a: 'Yes. We never store full credit card numbers on our servers. All payment data is encrypted and processed by PCI-DSS Level 1 compliant payment processors (such as Stripe). Our site uses TLS/SSL encryption for all data transmission.' },
  { cat: 'Payment', q: 'Do you charge sales tax?', a: 'Sales tax is calculated at checkout based on your shipping address and applicable state and local tax rates. California residents will be charged applicable sales tax.' },
  { cat: 'Shipping', q: 'How long does shipping take?', a: 'Standard shipping takes 2-6 business days. Expedited shipping takes 1-3 business days. Overnight shipping arrives in 1 business day. Orders are processed within 1-2 business days before shipping. See our Shipping Policy for details.' },
  { cat: 'Shipping', q: 'Do you offer free shipping?', a: 'Yes, free standard shipping is available on all orders over $50 within the continental United States. Orders under $50 have a flat $7.95 standard shipping fee.' },
  { cat: 'Shipping', q: 'Do you ship to Hawaii, Alaska, or PO Boxes?', a: 'Yes, we ship to Hawaii, Alaska, and PO Boxes via USPS. APO/FPO military addresses are also supported. Additional shipping fees may apply for Hawaii and Alaska — see our Shipping Policy for details.' },
  { cat: 'Shipping', q: 'Do you ship internationally?', a: 'Currently, we ship only within the United States. We plan to expand to international shipping in the future. Please sign up for our newsletter to be notified when international shipping becomes available.' },
  { cat: 'Returns', q: 'What is your return policy?', a: 'We accept returns within 7 calendar days of delivery. Items must be unworn, in original condition, with all packaging and tags intact. Custom, personalized, and final-sale items are non-returnable. See our Returns page for the full process.' },
  { cat: 'Returns', q: 'How do I start a return?', a: 'Email support@argent.co with your order number and the reason for your return. We will review your request within 1-2 business days and provide return instructions if approved. Do not ship items back without prior approval.' },
  { cat: 'Returns', q: 'Who pays for return shipping?', a: 'Customers are responsible for return shipping costs unless the item was damaged, defective, or incorrectly shipped. Original shipping charges are non-refundable. We recommend using a trackable shipping method.' },
  { cat: 'Returns', q: 'Can I exchange an item instead of returning it?', a: 'Yes. To exchange, email support@argent.co with your order number and the item you would like to exchange for. We will guide you through the exchange process. If the new item costs more, you will be charged the difference. If it costs less, we will refund the difference.' },
  { cat: 'Returns', q: 'How long does a refund take?', a: 'Refunds are processed within 5-10 business days after we receive and inspect the returned item. It may take an additional 3-5 business days for the refund to appear on your bank statement, depending on your bank.' },
  { cat: 'Warranty', q: 'What does the warranty cover?', a: 'Our 1-year limited warranty covers manufacturing defects including: broken or loose solder joints, stone setting failures, clasp or closure failures, chain breakage at solder points, plating defects, and leather stitching defects. See our Warranty page for full details.' },
  { cat: 'Warranty', q: 'How do I file a warranty claim?', a: 'Email support@argent.co with your order number, a description of the defect, and clear photos of the issue. We will review your claim within 2-3 business days and provide instructions for sending the item in for repair or replacement.' },
  { cat: 'Products', q: 'What materials are your products made of?', a: 'Our jewelry is made with solid sterling silver (92.5% pure) and gold vermeil (2.5 microns of gold over sterling silver). We use full-grain leather for bracelets and accessories. No base metal, no flash plating. See our Materials information for product-specific details.' },
  { cat: 'Products', q: 'How do I find my ring size?', a: 'Visit our Size Guide page for a ring size conversion chart (US sizes 6-13 with diameter and circumference in millimeters). We recommend visiting a local jeweler for an accurate measurement, or use a printable ring sizer available online.' },
  { cat: 'Products', q: 'Will my jewelry tarnish?', a: 'Sterling silver naturally oxidizes over time, which is normal. Gold vermeil is more resistant but can fade with heavy wear. Proper care (storing in a dry place, avoiding chemicals, regular cleaning) will keep your pieces looking new. See our Care Guide for detailed maintenance instructions.' },
  { cat: 'Products', q: 'Are your products hypoallergenic?', a: 'Our sterling silver products are generally hypoallergenic. However, some individuals may be sensitive to nickel or other trace metals. If you have a known metal allergy, contact us at support@argent.co before purchasing for material composition information.' },
  { cat: 'Products', q: 'Do you offer custom or personalized items?', a: 'When commerce features are enabled, we plan to offer monogramming and engraving on select pieces. Custom and personalized items are non-returnable. Sign up for our newsletter to be notified when personalization becomes available.' },
  { cat: 'Account', q: 'Do I need an account to shop?', a: 'When checkout is enabled, you will be able to check out as a guest or create an account. Creating an account allows you to track orders, save addresses, and receive order updates more conveniently.' },
  { cat: 'Account', q: 'I forgot my password. How do I reset it?', a: 'On the login page, click "Forgot Password" and enter your email address. We will send a password reset link to your email. The link expires after 30 minutes for security. If you do not receive the email, check your spam folder or contact support@argent.co.' },
];

const categories = ['All', 'Orders', 'Payment', 'Shipping', 'Returns', 'Warranty', 'Products', 'Account'];

export default function FAQPage() {
  const [active, setActive] = useState('All');
  const [open, setOpen] = useState<number | null>(0);
  const filtered = active === 'All' ? faqs : faqs.filter(f => f.cat === active);
  return (<div className="mx-auto max-w-4xl px-4 py-28">
    <Reveal><h1 className="font-display text-4xl font-bold tracking-tighter text-[var(--text)]">Frequently Asked Questions</h1><p className="mt-2 text-sm text-[var(--text-muted)] font-display">Find quick answers to common questions. Can't find what you need? <a href="/contact" className="text-[var(--accent)] link-underline">Contact us</a>.</p></Reveal>
    <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
      {categories.map(c => <button key={c} onClick={() => { setActive(c); setOpen(0); }} className={`px-4 py-2 text-xs font-display tracking-wider uppercase rounded-sm transition-all ${active === c ? 'bg-[var(--accent)] text-[var(--text)]' : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'}`}>{c}</button>)}
    </Reveal>
    <Reveal delay={0.15} className="mt-8 space-y-3">
      {filtered.map((f, i) => (
        <div key={i} className="border border-[var(--border)] bg-[var(--surface)] rounded-sm overflow-hidden">
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left">
            <span className="text-sm font-medium text-[var(--text)]">{f.q}</span>
            <span className={`text-[var(--accent)] transition-transform flex-shrink-0 ml-4 ${open === i ? 'rotate-45' : ''}`}>+</span>
          </button>
          {open === i && <div className="px-4 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">{f.a}</div>}
        </div>
      ))}
    </Reveal>
    <Reveal delay={0.2} className="mt-12 border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm text-center">
      <p className="text-sm text-[var(--text-secondary)] mb-4">Still have questions? We're here to help.</p>
      <a href="/contact" className="btn-primary glow-cta inline-block text-sm">Contact Support</a>
    </Reveal>
  </div>);
}
