"use client";
import { useEffect, useRef } from "react";

export default function SmoothCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0, y = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; if (dotRef.current) dotRef.current.style.transform = `translate(${x - 3}px, ${y - 3}px)`; };
    const tick = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx - 16}px, ${ry - 16}px)`;
      requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    tick();
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={ringRef} className="pointer-events-none fixed top-0 left-0 z-[100] h-8 w-8 rounded-full border border-accent/50 mix-blend-difference hidden md:block" />
      <div ref={dotRef} className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent hidden md:block" />
    </>
  );
}
