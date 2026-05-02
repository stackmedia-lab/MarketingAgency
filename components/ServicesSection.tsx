import Reveal from "./Reveal";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/lib/data";

export default async function ServicesSection() {
  const services = await getServices();
  return (
    <section className="mx-auto max-w-7xl px-4 py-32">
      <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
        <Reveal>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted mb-3">What we do</div>
            <h2 className="font-display text-6xl md:text-8xl tracking-tight">Services <span className="text-muted">({services.length})</span></h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-muted">Full-funnel design and growth — engineered for measurable outcomes, not vanity metrics.</p>
        </Reveal>
      </div>

      <div className="grid divide-y divide-line border-y border-line">
        {services.map((s: any, i: number) => (
          <Reveal key={s._id} delay={i * 0.05}>
            <Link href="/services" className="group grid md:grid-cols-12 gap-6 py-10 items-start hover:bg-surface/40 transition px-2 -mx-2 rounded-2xl">
              <div className="md:col-span-1 text-muted text-sm">({s.number})</div>
              <div className="md:col-span-4">
                <h3 className="text-3xl md:text-4xl font-display group-hover:text-accent transition-colors">{s.title}</h3>
              </div>
              <div className="md:col-span-5 text-muted">{s.summary}</div>
              <div className="md:col-span-2 flex md:justify-end">
                <div className="h-12 w-12 rounded-full border border-line flex items-center justify-center group-hover:bg-accent group-hover:text-bg group-hover:border-accent transition">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
