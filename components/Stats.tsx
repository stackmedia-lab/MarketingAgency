import StatCounter from "./StatCounter";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-32">
      <Reveal>
        <div className="text-xs uppercase tracking-widest text-muted mb-3">Why choose us</div>
        <h2 className="font-display text-5xl md:text-7xl tracking-tight max-w-3xl text-balance">No fluff, just results. Thoughtful design that makes your work easier.</h2>
      </Reveal>
      <div className="mt-20 grid md:grid-cols-4 gap-10">
        <StatCounter num="01" value={50} suffix="+" label="Successful projects delivered for companies generating real growth." />
        <StatCounter num="02" value={98} suffix="%" label="Customer satisfaction rate across every engagement." />
        <StatCounter num="03" value={2} suffix="M+" label="Ad spend managed across Meta, Google and TikTok." />
        <StatCounter num="04" value={4} suffix="x" label="Average ROAS delivered for performance clients." />
      </div>
    </section>
  );
}
