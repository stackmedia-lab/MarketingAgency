import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line mt-32">
      <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-5xl">fabrica<span className="text-accent">®</span></div>
          <p className="mt-4 text-muted max-w-md">
            Independent studio. Branding, web and performance — built for teams that want real results, not generic deliverables.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted mb-3">Studio</div>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-accent">About</Link></li>
            <li><Link href="/services" className="hover:text-accent">Services</Link></li>
            <li><Link href="/projects" className="hover:text-accent">Projects</Link></li>
            <li><Link href="/blog" className="hover:text-accent">Blog</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted mb-3">Contact</div>
          <ul className="space-y-2">
            <li><a href="mailto:hello@fabrica.com" className="hover:text-accent">hello@fabrica.com</a></li>
            <li><a href="tel:+13125552468" className="hover:text-accent">(312) 555-2468</a></li>
            <li><Link href="/contact" className="hover:text-accent">Start a project →</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted">
          <div>© {new Date().getFullYear()} fabrica® Studio. All rights reserved.</div>
          <div className="flex gap-5">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="/studio">CMS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
