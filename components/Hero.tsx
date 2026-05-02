"use client";
import { motion } from "framer-motion";
import Marquee from "./Marquee";
import MagneticButton from "./MagneticButton";

const services = ["Branding & Identity", "Web Design & Development", "Social Media Marketing", "SEO Optimization"];

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 md:pt-40 pb-20 overflow-hidden noise">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,255,58,0.12),transparent_60%)] pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="flex items-center gap-2 text-xs text-muted uppercase tracking-widest mb-8">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" /> Available for new projects — Q3 2025
        </motion.div>

        <h1 className="font-display text-[14vw] md:text-[10vw] leading-[0.9] tracking-tighter">
          {"fabrica".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >{c}</motion.span>
          ))}
          <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.7, type: "spring", stiffness: 120 }} className="text-accent inline-block">®</motion.span>
          <motion.span initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.9 }} className="block italic text-muted text-balance"> Studio</motion.span>
        </h1>

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-end">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="text-xl md:text-2xl text-ink/90 max-w-xl text-balance">
            No generic websites. No empty marketing promises. Just tools and strategies that help your business grow and your brand shine.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="flex flex-wrap gap-4 md:justify-end">
            <MagneticButton href="/contact">Start a project →</MagneticButton>
            <MagneticButton href="/projects" variant="ghost">View work</MagneticButton>
          </motion.div>
        </div>

        <div className="mt-24 border-t border-line pt-8">
          <div className="text-xs uppercase tracking-widest text-muted mb-6">What we do</div>
          <Marquee>
            {services.map((s, i) => (
              <div key={i} className="flex items-center gap-12 text-3xl md:text-5xl font-display">
                <span>{s}</span>
                <span className="text-accent">✦</span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
