import { getServices } from "@/lib/data";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata = { title: "Services — Fabrica®" };

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <section className="pt-40 pb-20 mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-xs uppercase tracking-widest text-muted mb-4">What we do</div>
          <h1 className="font-display text-6xl md:text-9xl tracking-tighter">Services.</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 text-xl text-muted max-w-2xl">Strategic services for complex brand and growth challenges. Every engagement engineered for one outcome — profitable, scalable growth.</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-32">
        <div className="grid divide-y divide-line border-y border-line">
          {services.map((s: any, i: number) => (
            <Reveal key={s._id} delay={i * 0.05}>
              <div className="grid md:grid-cols-12 gap-6 py-12">
                <div className="md:col-span-1 text-muted text-sm">({s.number})</div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-4xl md:text-5xl">{s.title}</h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-muted text-lg">{s.summary}</p>
                </div>
                <div className="md:col-span-3">
                  <div className="text-xs uppercase tracking-widest text-muted mb-3">Capabilities</div>
                  <ul className="space-y-1">
                    {s.features?.map((f: string) => (
                      <li key={f} className="text-sm">— {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
