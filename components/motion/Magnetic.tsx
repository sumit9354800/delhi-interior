"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { DESKTOP, MOTION_OK } from "@/lib/media";

/** Leans a button gently towards the pointer. Plain CSS transition, so it costs nothing until it's used. */
export function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || !matchMedia(`${DESKTOP} and ${MOTION_OK}`).matches) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px, 0)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return <span ref={ref} onPointerMove={move} onPointerLeave={leave} className="inline-block transition-transform duration-700 ease-silk">{children}</span>;
}
