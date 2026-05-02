import { getPost, getPosts } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p: any) => ({ slug: p.slug }));
}

export default async function BlogDetail({ params }: { params: { slug: string } }) {
  const post: any = await getPost(params.slug);
  if (!post) notFound();
  const cover = typeof post.cover === "string" ? post.cover : post.cover?.url || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80";
  return (
    <>
      <article className="pt-40 mx-auto max-w-3xl px-4">
        <Reveal>
          <Link href="/blog" className="text-sm text-muted hover:text-accent">← All posts</Link>
          <div className="mt-6 text-xs uppercase tracking-widest text-accent">{post.category}</div>
          <h1 className="font-display text-5xl md:text-7xl tracking-tight mt-3">{post.title}</h1>
          <p className="mt-6 text-xl text-muted">{post.excerpt}</p>
        </Reveal>
        <Reveal>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-line my-12">
            <Image src={cover} alt={post.title} fill className="object-cover" />
          </div>
        </Reveal>
        <Reveal>
          <div className="prose prose-invert max-w-none text-lg leading-relaxed text-ink/85">
            <p>This is a sample article body rendered from mock data. Once you connect Sanity Studio, the rich text body will be rendered here using Portable Text — including images, callouts and code blocks.</p>
            <p>To start managing this content, run <code>npm run sanity:dev</code> after adding your Sanity project ID, then visit <code>/studio</code> in this app to author posts in the embedded CMS.</p>
          </div>
        </Reveal>
      </article>
      <CTA />
    </>
  );
}
