import Marquee from "./Marquee";
const clients = ["Boltshift", "Lightbox", "FeatherDev", "Spherule", "GlobalBank", "Nietzsche", "Mastermail", "Powersurge", "Warpspeed", "CloudWatch"];
export default function ClientsMarquee() {
  return (
    <section className="border-y border-line py-8">
      <div className="mx-auto max-w-7xl px-4 mb-4 flex items-center justify-between text-xs uppercase tracking-widest text-muted">
        <span>Our clients (2016 — 25©)</span>
        <span>Trusted globally · USA · UK · Europe · UAE</span>
      </div>
      <Marquee>
        {clients.map((c, i) => (
          <div key={i} className="flex items-center gap-12 text-3xl md:text-4xl font-display text-muted hover:text-ink transition-colors">
            <span>{c}.</span>
            <span className="text-accent">✦</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
