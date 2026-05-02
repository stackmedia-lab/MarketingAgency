"use client";
import { ReactNode } from "react";

export default function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden no-scrollbar relative">
      <div className="flex gap-12 animate-marquee whitespace-nowrap w-max">
        {children}
        {children}
      </div>
    </div>
  );
}
