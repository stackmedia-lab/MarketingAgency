"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

export default function MagneticButton({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25 });
  };
  const reset = () => setPos({ x: 0, y: 0 });
  const styles = variant === "primary"
    ? "bg-accent text-bg hover:bg-accent/90"
    : "border border-line text-ink hover:bg-surface";
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} animate={{ x: pos.x, y: pos.y }} transition={{ type: "spring", stiffness: 200, damping: 15 }} className="inline-block">
      <Link href={href} className={`inline-flex items-center gap-2 rounded-full px-7 py-4 font-medium ${styles}`}>
        {children}
      </Link>
    </motion.div>
  );
}
