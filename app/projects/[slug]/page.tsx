import { getProject, getProjects } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p: any) => ({ slug: p.slug }));
}

export default async function ProjectDetail({ params }: { params: { slug: string } }) {
  const project: any = await getProject(params.slug);
  if (!project) notFound();
  const cover = typeof project.cover === "string" ? project.cover : project.cover?.url || "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80";
  return (
    <>
      <section className="pt-40 pb-12 mx-auto max-w-7xl px-4">
        <Reveal>
          <Link href="/projects" className="text-sm text-muted hover:text-accent">← All projects</Link>
          <div className="mt-6 text-xs uppercase tracking-widest text-accent">{project.category} · {project.year}</div>
          <h1 className="font-display text-6xl md:text-9xl tracking-tighter mt-3">{project.title}.</h1>
          <p className="mt-6 text-xl text-muted max-w-2xl">{project.summary}</p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-line">
            <Image src={cover} alt={project.title} fill className="object-cover" priority />
          </div>
        </Reveal>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-24">
        <Reveal>
          <div className="grid md:grid-cols-3 gap-8 border-y border-line py-10">
            <div><div className="text-xs uppercase tracking-widest text-muted mb-2">Client</div><div className="text-lg">{project.client}</div></div>
            <div><div className="text-xs uppercase tracking-widest text-muted mb-2">Year</div><div className="text-lg">{project.year}</div></div>
            <div><div className="text-xs uppercase tracking-widest text-muted mb-2">Discipline</div><div className="text-lg">{project.category}</div></div>
          </div>
          <div className="prose prose-invert max-w-none mt-12 text-lg leading-relaxed text-ink/85">
            <p>We partnered with {project.client} to redefine their digital presence — from positioning and visual identity through to a high-performing website and ongoing growth program. The result is a brand system that scales with the team and a marketing engine that delivers compounding results month over month.</p>
            <p>Our work spanned strategy workshops, identity exploration, art direction, full-stack development on Next.js, and a launch campaign across paid social and search. Within the first 90 days post-launch, conversion rate increased by 38% and CAC dropped by 22%.</p>
          </div>
        </Reveal>
      </section>
      <CTA />
    </>
  );
}
