import Link from "next/link";
export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center text-center px-4">
      <div>
        <div className="font-display text-[20vw] md:text-[10vw] leading-none text-accent">404</div>
        <p className="text-muted mt-4">This page wandered off.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-accent text-bg px-6 py-3">← Back home</Link>
      </div>
    </section>
  );
}
