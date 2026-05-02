import { getPosts } from "@/lib/data";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "Blog — Fabrica®" };

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <>
      <section className="pt-40 pb-16 mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-xs uppercase tracking-widest text-muted mb-4">Field notes</div>
          <h1 className="font-display text-6xl md:text-9xl tracking-tighter">Journal.</h1>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-32">
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p: any, i: number) => {
            const cover = typeof p.cover === "string" ? p.cover : p.cover?.url || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80";
            return (
              <Reveal key={p._id} delay={(i % 3) * 0.08}>
                <Link href={`/blog/${p.slug}`} className="block group">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line">
                    <Image src={cover} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-5">
                    <div className="text-xs uppercase tracking-widest text-accent mb-2">{p.category}</div>
                    <h3 className="font-display text-2xl group-hover:text-accent transition">{p.title}</h3>
                    <p className="text-muted mt-2 text-sm">{p.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
