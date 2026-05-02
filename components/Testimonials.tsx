import Reveal from "./Reveal";
const items = [
  { q: "I have worked with three agencies before. They all told me what I wanted to hear. This was completely different — honest strategy, transparent reporting, and results that moved the needle.", a: "James Mitchell", r: "eCommerce Brand — UK" },
  { q: "Our ROAS went from 1.4x to over 4x in two months. The campaign restructure completely transformed how our business operates.", a: "Sarah Reynolds", r: "Shopify Store — USA" },
  { q: "We were spending $8,000 a month getting 25 leads. Now we get 94 leads for the same budget. Complete game changer.", a: "David Park", r: "Home Services — Australia" },
];
export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-32">
      <Reveal>
        <div className="text-xs uppercase tracking-widest text-muted mb-3">Client feedback</div>
        <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-16">What clients say.</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((t, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="rounded-3xl border border-line bg-surface p-8 h-full flex flex-col">
              <div className="text-accent mb-4">★ ★ ★ ★ ★</div>
              <p className="text-lg leading-relaxed flex-1">"{t.q}"</p>
              <div className="mt-6 pt-6 border-t border-line">
                <div className="font-medium">{t.a}</div>
                <div className="text-sm text-muted">{t.r}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
