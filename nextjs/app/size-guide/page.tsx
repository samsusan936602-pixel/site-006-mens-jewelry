'use client';
import { Reveal } from '@/components/Reveal';

const ringSizes = [
  { us: '6', diameter: '16.5', circumference: '51.9' },
  { us: '7', diameter: '17.3', circumference: '54.4' },
  { us: '8', diameter: '18.1', circumference: '56.9' },
  { us: '9', diameter: '19.0', circumference: '59.7' },
  { us: '10', diameter: '19.8', circumference: '62.2' },
  { us: '11', diameter: '20.6', circumference: '64.7' },
  { us: '12', diameter: '21.4', circumference: '67.2' },
  { us: '13', diameter: '22.2', circumference: '69.7' },
];

const necklaceLengths = [
  { length: '18"', placement: 'At the collarbone', best: 'Most common for men. Works with most necklines.' },
  { length: '20"', placement: 'Just below collarbone', best: 'Versatile. Good for pendants and layering.' },
  { length: '22"', placement: 'Mid-chest', best: 'Statement pieces. Pairs well with V-necks.' },
  { length: '24"', placement: 'Lower chest', best: 'Bold chains and dog tags. Makes a statement.' },
];

const braceletSizes = [
  { size: 'Small', wrist: '6.5" – 7.0"', fit: 'Snug fit for smaller wrists' },
  { size: 'Medium', wrist: '7.0" – 7.5"', fit: 'Most common men\'s size' },
  { size: 'Large', wrist: '7.5" – 8.0"', fit: 'Comfortable fit for larger wrists' },
  { size: 'X-Large', wrist: '8.0" – 8.5"', fit: 'Loose fit or for very large wrists' },
];

export default function SizeGuidePage() {
  return (<div className="mx-auto max-w-4xl px-4 py-28">
    <Reveal><h1 className="font-display text-4xl font-bold tracking-tighter text-[var(--text)]">Size Guide</h1><p className="mt-2 text-sm text-[var(--text-muted)] font-display">Find your perfect fit. Need help? <a href="/contact" className="text-[var(--accent)] link-underline">Contact us</a>.</p></Reveal>
    <Reveal delay={0.1} className="mt-10 space-y-12">
      {/* Ring Sizes */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Ring Sizes</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-4">Measure an existing ring or visit a local jeweler for the most accurate measurement. All sizes are in U.S. standard.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)]">
            <thead><tr className="border-b border-[var(--border)] bg-[var(--surface-elevated)]">
              <th className="text-left p-3 text-[var(--text)] font-display">US Size</th>
              <th className="text-left p-3 text-[var(--text)] font-display">Diameter (mm)</th>
              <th className="text-left p-3 text-[var(--text)] font-display">Circumference (mm)</th>
            </tr></thead>
            <tbody>
              {ringSizes.map(r => <tr key={r.us} className="border-b border-[var(--border)]"><td className="p-3 text-[var(--accent)] font-medium">{r.us}</td><td className="p-3 text-[var(--text-secondary)]">{r.diameter}</td><td className="p-3 text-[var(--text-secondary)]">{r.circumference}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="mt-4 p-4 border border-[var(--border)] bg-[var(--surface)] rounded-sm">
          <h3 className="text-xs font-display tracking-wider uppercase text-[var(--accent)] mb-2">How to Measure</h3>
          <ol className="space-y-1 text-sm text-[var(--text-secondary)] list-decimal pl-5">
            <li>Take a ring that fits the intended finger comfortably.</li>
            <li>Measure the inner diameter in millimeters using a ruler.</li>
            <li>Match the diameter to the chart above to find your U.S. size.</li>
            <li>For accuracy, measure at room temperature — fingers shrink in cold.</li>
          </ol>
        </div>
      </section>
      {/* Necklace Lengths */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Necklace Lengths</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-4">Choose the right length based on where you want the pendant or chain to sit.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {necklaceLengths.map(n => (
            <div key={n.length} className="border border-[var(--border)] bg-[var(--surface)] p-5 rounded-sm">
              <div className="flex items-center gap-3 mb-2"><span className="font-display text-2xl font-bold text-[var(--accent)]">{n.length}</span><span className="text-sm text-[var(--text-muted)]">{n.placement}</span></div>
              <p className="text-sm text-[var(--text-secondary)]">{n.best}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Bracelet Sizes */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Bracelet Sizes</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-4">Measure your wrist just below the wrist bone with a flexible measuring tape.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)]">
            <thead><tr className="border-b border-[var(--border)] bg-[var(--surface-elevated)]">
              <th className="text-left p-3 text-[var(--text)] font-display">Size</th>
              <th className="text-left p-3 text-[var(--text)] font-display">Wrist Measurement</th>
              <th className="text-left p-3 text-[var(--text)] font-display">Fit</th>
            </tr></thead>
            <tbody>
              {braceletSizes.map(b => <tr key={b.size} className="border-b border-[var(--border)]"><td className="p-3 text-[var(--accent)] font-medium">{b.size}</td><td className="p-3 text-[var(--text-secondary)]">{b.wrist}</td><td className="p-3 text-[var(--text-secondary)]">{b.fit}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="mt-4 p-4 border border-[var(--border)] bg-[var(--surface)] rounded-sm">
          <h3 className="text-xs font-display tracking-wider uppercase text-[var(--accent)] mb-2">How to Measure Your Wrist</h3>
          <ol className="space-y-1 text-sm text-[var(--text-secondary)] list-decimal pl-5">
            <li>Wrap a flexible measuring tape or strip of paper around your wrist, just below the wrist bone.</li>
            <li>Mark where the tape overlaps. If using paper, measure the length with a ruler.</li>
            <li>Match the measurement to the chart above. Add 0.5" for a snug fit or 1" for a loose fit.</li>
          </ol>
        </div>
      </section>
      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 rounded-sm text-center">
        <p className="text-sm text-[var(--text-secondary)] mb-4">Unsure about your size? We're happy to help.</p>
        <a href="/contact" className="btn-primary glow-cta inline-block text-sm">Contact Us</a>
      </section>
    </Reveal>
  </div>);
}
