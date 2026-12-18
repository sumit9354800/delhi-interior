"use client";
import { useEffect, useRef, useState } from "react";
import { DESKTOP, MOTION_OK, gsap } from "@/lib/motion";

/** A small dot that follows the pointer and grows into a label over [data-cursor="View"]. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
      const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      let seen = false;
      const move = (e: PointerEvent) => {
        if (!seen) { seen = true; gsap.set(el, { x: e.clientX, y: e.clientY }); el.style.opacity = "1"; }
        x(e.clientX); y(e.clientY);
        setLabel((e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
      };
      const out = () => { seen = false; el.style.opacity = "0"; };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", out);
      return () => { window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", out); out(); };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[80] opacity-0 transition-opacity duration-300">
      <span className={`absolute left-0 top-0 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bronze-deep transition-transform duration-500 ease-silk ${label ? "scale-100" : "scale-[0.075]"}`}>
        <span className={`font-serif text-xl italic text-bone transition-opacity duration-300 ${label ? "opacity-100" : "opacity-0"}`}>{label || "View"}</span>
      </span>
    </div>
  );
}
