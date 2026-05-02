"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="pt-40 pb-32 mx-auto max-w-7xl px-4">
      <Reveal>
        <div className="text-xs uppercase tracking-widest text-muted mb-4">Let's talk</div>
        <h1 className="font-display text-6xl md:text-9xl tracking-tighter text-balance">
          Apply for a <span className="italic text-accent">free</span> strategy call.
        </h1>
      </Reveal>
      <div className="mt-16 grid md:grid-cols-2 gap-16">
        <Reveal>
          <div className="space-y-8">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted mb-2">Email</div>
              <a href="mailto:hello@fabrica.com" className="text-2xl hover:text-accent">hello@fabrica.com</a>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted mb-2">Phone</div>
              <a href="tel:+13125552468" className="text-2xl hover:text-accent">(312) 555-2468</a>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted mb-2">Office</div>
              <div className="text-lg">Chicago · Remote-first</div>
            </div>
            <div className="pt-8 border-t border-line">
              <div className="text-xs uppercase tracking-widest text-muted mb-2">Response time</div>
              <p className="text-muted">We reply to every inquiry within one business day. No bots, no auto-responders.</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-accent/40 bg-accent/5 p-10">
              <div className="font-display text-4xl mb-3 text-accent">Message received.</div>
              <p className="text-muted">Thanks for reaching out. We'll be in touch within 24 hours.</p>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-5 rounded-3xl border border-line bg-surface p-8"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <Field label="Company" name="company" />
              <Field label="Budget" name="budget" placeholder="$10k — $50k+" />
              <div>
                <label className="text-xs uppercase tracking-widest text-muted">Project</label>
                <textarea required rows={5} className="mt-2 w-full bg-bg border border-line rounded-2xl px-4 py-3 focus:border-accent outline-none" placeholder="Tell us about what you're building." />
              </div>
              <button className="w-full rounded-full bg-accent text-bg py-4 font-medium hover:opacity-90 transition">Send inquiry →</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, placeholder }: any) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted">{label}</label>
      <input name={name} type={type} required={required} placeholder={placeholder}
        className="mt-2 w-full bg-bg border border-line rounded-2xl px-4 py-3 focus:border-accent outline-none" />
    </div>
  );
}
