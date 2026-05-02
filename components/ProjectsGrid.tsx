import Reveal from "./Reveal";
import Link from "next/link";
import Image from "next/image";
import { getProjects } from "@/lib/data";

export default async function ProjectsGrid({ limit }: { limit?: number }) {
  const all = await getProjects();
  const projects = limit ? all.slice(0, limit) : all;
  return (
    <section className="mx-auto max-w-7xl px-4 py-32">
      <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
        <Reveal>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted mb-3">Selected work</div>
            <h2 className="font-display text-6xl md:text-8xl tracking-tight">Projects <span className="text-muted">({all.length})</span></h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href="/projects" className="text-sm border border-line rounded-full px-5 py-2 hover:bg-surface">View all →</Link>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p: any, i: number) => (
          <Reveal key={p._id} delay={(i % 2) * 0.1}>
            <Link href={`/projects/${p.slug}`} className="block group">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-surface border border-line">
                <Image
                  src={typeof p.cover === "string" ? p.cover : p.cover?.url || "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80"}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-accent mb-1">{p.category}</div>
                    <div className="font-display text-3xl">{p.title}.</div>
                  </div>
                  <div className="text-sm text-muted">/ {p.year}</div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
