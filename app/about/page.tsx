import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import CTA from "@/components/CTA";

export const metadata = { title: "Studio — Fabrica®" };

export default function About() {
  return (
    <>
      <section className="pt-40 pb-20 mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-xs uppercase tracking-widest text-muted mb-4">The studio</div>
          <h1 className="font-display text-6xl md:text-9xl tracking-tighter text-balance">
            We're a small team building <span className="italic text-accent">big things.</span>
          </h1>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-2 gap-12">
          <Reveal>
            <p className="text-xl text-ink/80 leading-relaxed">
              Fabrica® is an independent design and growth studio founded in 2016. We partner with ambitious brands across eCommerce, SaaS and services to build identities, websites and acquisition systems that compound over time.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-muted leading-relaxed">
              We work in small, senior teams. No account managers, no hand-offs. Every project is led by the people doing the work — strategists, designers and engineers who care as much about your business as you do.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-7xl px-4 py-20 grid md:grid-cols-4 gap-10">
          <StatCounter num="01" value={9} suffix="+" label="Years partnering with founders, marketers and product teams." />
          <StatCounter num="02" value={150} suffix="+" label="Campaigns launched across Meta, Google and TikTok." />
          <StatCounter num="03" value={2} suffix="M+" label="Total ad spend managed for our clients." />
          <StatCounter num="04" value={10} suffix="+" label="Countries served — USA, UK, Australia, Europe, UAE." />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-32">
        <Reveal>
          <div className="text-xs uppercase tracking-widest text-muted mb-3">How we work</div>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-16">Principles.</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-3xl overflow-hidden">
          {[
            { t: "Honest strategy", d: "We tell you what we'd do if it were our own business — not what's easiest to sell." },
            { t: "Senior craft", d: "The people you meet in the kickoff are the same people doing the work." },
            { t: "Outcomes over output", d: "Pixels and posts don't matter. Revenue, retention and reputation do." },
            { t: "Transparent reporting", d: "Live dashboards, real numbers, weekly written notes. Always." },
          ].map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="bg-bg p-10 h-full">
                <div className="text-accent text-sm mb-3">0{i + 1}</div>
                <h3 className="font-display text-3xl mb-3">{p.t}</h3>
                <p className="text-muted">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
