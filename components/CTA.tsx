import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";
export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-32">
      <Reveal>
        <div className="rounded-[2.5rem] border border-line bg-gradient-to-br from-surface via-bg to-surface p-12 md:p-20 text-center relative overflow-hidden noise">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent/15 rounded-full blur-3xl" />
          <div className="relative">
            <div className="text-xs uppercase tracking-widest text-muted mb-4">Let's talk</div>
            <h2 className="font-display text-5xl md:text-8xl tracking-tighter text-balance">Your digital journey<br/>begins with a <span className="italic text-accent">conversation.</span></h2>
            <p className="mt-6 text-muted max-w-xl mx-auto">Apply for a free strategy call — no pitch, just honest feedback on where your brand or paid media stands today.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <MagneticButton href="/contact">Start a project →</MagneticButton>
              <MagneticButton href="mailto:hello@fabrica.com" variant="ghost">hello@fabrica.com</MagneticButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
