'use client';
import { Reveal } from '@/components/Reveal';
import { Gem, Droplets, Sparkles, Shield, Wrench, Sun, Wind, Archive } from 'lucide-react';

const careSections = [
  { icon: Gem, title: 'Sterling Silver', tips: [
    'Wipe with a soft, lint-free cloth after each wear to remove oils and moisture.',
    'Store in an airtight bag or anti-tarnish pouch to slow oxidation.',
    'Use a silver polishing cloth for light tarnish. For heavier tarnish, use a silver-safe cleaning solution.',
    'Avoid wearing silver in chlorinated pools, hot tubs, or salt water.',
    'Tarnishing is natural and expected — it does not indicate a defect.',
  ]},
  { icon: Sparkles, title: 'Gold Vermeil', tips: [
    'Gold vermeil is 2.5 microns of gold over sterling silver — thicker and more durable than standard plating.',
    'Clean with warm water, mild soap, and a soft brush. Dry thoroughly with a lint-free cloth.',
    'Avoid abrasive cleaners, polishing compounds, or ultrasonic cleaners which can wear the gold layer.',
    'Remove before swimming, showering, or exercising to preserve the gold finish.',
    'With proper care, gold vermeil can maintain its appearance for years. Re-plating is available — contact support@qeloratrading.com.',
  ]},
  { icon: Droplets, title: 'Leather Goods', tips: [
    'Keep leather dry. If it gets wet, pat with a dry cloth and let it air dry naturally — never use heat.',
    'Condition leather every 3-6 months with a leather conditioner to prevent cracking.',
    'Store leather goods in a cool, dry place away from direct sunlight.',
    'Avoid contact with oils, perfumes, and lotions which can stain or discolor leather.',
    'Leather develops a natural patina over time — this is a desirable characteristic, not damage.',
  ]},
  { icon: Shield, title: 'Stones & Settings', tips: [
    'Check stone settings periodically for looseness. If a stone moves, stop wearing and contact us.',
    'Clean gemstones with warm soapy water and a soft brush. Avoid harsh chemicals.',
    'Remove jewelry before activities that could impact stones (sports, heavy lifting, gardening).',
    'Some stones (turquoise, opal, pearl) are porous — avoid prolonged water exposure and chemicals.',
    'Have settings inspected annually by a jeweler to ensure stones remain secure.',
  ]},
];

const donts = [
  { icon: Sun, text: 'Avoid prolonged sun exposure — UV can fade certain stones and materials.' },
  { icon: Wind, text: 'Avoid wearing during high-impact activities or sports.' },
  { icon: Droplets, text: 'Remove before swimming, showering, or hot tubs — chlorine and salt damage metals.' },
  { icon: Archive, text: 'Never store jewelry in humid environments like bathrooms.' },
];

export default function CareGuidePage() {
  return (<div className="mx-auto max-w-4xl px-4 py-28">
    <Reveal><h1 className="font-display text-4xl font-bold tracking-tighter text-[var(--text)]">Jewelry Care Guide</h1><p className="mt-2 text-sm text-[var(--text-muted)] font-display">Proper care keeps your jewelry looking new for decades. Built to last — treat it that way.</p></Reveal>
    <Reveal delay={0.1} className="mt-10 space-y-8">
      {/* Daily Care */}
      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm">
        <h2 className="font-display text-xl font-bold text-[var(--text)] mb-3">Daily Routine</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3"><Wrench size={18} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><p className="text-sm text-[var(--text-secondary)]"><strong className="text-[var(--text)]">Put on last.</strong> Apply perfume, lotion, and hair products before jewelry.</p></div>
          <div className="flex items-start gap-3"><Wrench size={18} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><p className="text-sm text-[var(--text-secondary)]"><strong className="text-[var(--text)]">Take off first.</strong> Remove jewelry before bed, exercise, or shower.</p></div>
          <div className="flex items-start gap-3"><Wrench size={18} className="text-[var(--accent)] flex-shrink-0 mt-0.5" /><p className="text-sm text-[var(--text-secondary)]"><strong className="text-[var(--text)]">Wipe down.</strong> Use a soft cloth after each wear to remove oils.</p></div>
        </div>
      </section>
      {/* Material-Specific Care */}
      {careSections.map((s, i) => (
        <Reveal key={i} delay={0.1 * i}>
          <section className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm">
            <div className="flex items-center gap-3 mb-4"><s.icon size={24} className="text-[var(--accent)]" /><h2 className="font-display text-xl font-bold text-[var(--text)]">{s.title}</h2></div>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
              {s.tips.map((t, j) => <li key={j}>{t}</li>)}
            </ul>
          </section>
        </Reveal>
      ))}
      {/* What to Avoid */}
      <section>
        <h2 className="font-display text-xl font-bold text-[var(--text)] mb-4">What to Avoid</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {donts.map((d, i) => (
            <div key={i} className="flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 rounded-sm">
              <d.icon size={18} className="text-[var(--accent)] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[var(--text-secondary)]">{d.text}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Storage */}
      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm">
        <h2 className="font-display text-xl font-bold text-[var(--text)] mb-3">Storage</h2>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
          <li>Store each piece separately to prevent scratching. Use individual pouches or compartments.</li>
          <li>Keep silver in airtight bags with anti-tarnish strips to slow oxidation.</li>
          <li>Store in a cool, dry place — avoid bathrooms and humid environments.</li>
          <li>For leather goods, stuff with acid-free paper to maintain shape. Store flat or hung.</li>
          <li>Use a jewelry box with a soft lining. Avoid stacking pieces directly on top of each other.</li>
        </ul>
      </section>
      {/* Repair Services */}
      <section className="border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-6 rounded-sm">
        <div className="flex items-center gap-3 mb-3"><Wrench size={24} className="text-[var(--accent)]" /><h2 className="font-display text-xl font-bold text-[var(--text)]">Repair Services</h2></div>
        <p className="text-sm text-[var(--text-secondary)] mb-4">We design jewelry to be repaired, not replaced. If your piece needs repair — whether within warranty or beyond — we're here to help.</p>
        <div className="space-y-1 text-sm text-[var(--text-secondary)] mb-4">
          <p><strong className="text-[var(--text)]">Warranty repairs:</strong> Free for manufacturing defects within 1 year. See our <a href="/warranty" className="text-[var(--accent)] link-underline">Warranty page</a>.</p>
          <p><strong className="text-[var(--text)]">Paid repairs:</strong> Re-tipping chains, re-stitching leather, re-plating gold vermeil, stone re-setting. Contact us for a quote.</p>
          <p><strong className="text-[var(--text)]">Re-plating:</strong> Gold vermeil re-plating service available for a flat fee. Restore your piece to original finish.</p>
        </div>
        <a href="/contact" className="btn-primary glow-cta inline-block text-sm">Request Repair</a>
      </section>
    </Reveal>
  </div>);
}
