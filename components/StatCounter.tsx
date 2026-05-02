"use client";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function StatCounter({ value, suffix = "", label, num }: { value: number; suffix?: string; label: string; num: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, { duration: 2, ease: "easeOut", onUpdate: (v) => setDisplay(Math.floor(v)) });
    return () => controls.stop();
  }, [inView, value, mv]);
  return (
    <div ref={ref} className="border-t border-line pt-6">
      <div className="text-xs text-muted mb-3">{num}</div>
      <div className="font-display text-7xl md:text-8xl tracking-tight">
        {display}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-3 text-muted max-w-xs">{label}</div>
    </div>
  );
}
