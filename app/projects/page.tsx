import ProjectsGrid from "@/components/ProjectsGrid";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata = { title: "Projects — Fabrica®" };
export default function ProjectsPage() {
  return (
    <>
      <section className="pt-40 pb-10 mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-xs uppercase tracking-widest text-muted mb-4">Selected work</div>
          <h1 className="font-display text-6xl md:text-9xl tracking-tighter">Projects.</h1>
        </Reveal>
      </section>
      
      <ProjectsGrid />
      <CTA />
    </>
  );
}
