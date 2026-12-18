"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/motion/PageTransition";
import { DESKTOP, gsap } from "@/lib/motion";
import { photos, type PhotoKey } from "@/lib/photos";

export type ServiceItem = { slug: string; name: string; short: string; photo: PhotoKey };

/** Desktop: a list of names with the photo floating beside the cursor. Mobile: image cards. */
export function ServiceIndex({ items }: { items: ServiceItem[] }) {
  const list = useRef<HTMLUListElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [armed, setArmed] = useState(false); // load the previews only once the list is near

  useEffect(() => {
    const ul = list.current!, box = float.current!;
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const io = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { setArmed(true); io.disconnect(); } }, { rootMargin: "400px" });
      io.observe(ul);
      const x = gsap.quickTo(box, "x", { duration: 0.9, ease: "power3.out" });
      const y = gsap.quickTo(box, "y", { duration: 0.9, ease: "power3.out" });
      const place = (cx: number, cy: number) => {
        const r = ul.getBoundingClientRect();
        // Stays in the gap between name and description, drifting gently with the pointer
        x(r.width * (0.485 + 0.02 * Math.min(1, Math.max(0, (cx - r.left) / r.width))));
        y(cy - r.top - box.offsetHeight / 2);
      };
      const move = (e: PointerEvent) => place(e.clientX, e.clientY);
      const focus = (e: FocusEvent) => { const r = (e.target as HTMLElement).getBoundingClientRect(); place(r.left + r.width * 0.55, r.top + r.height / 2); };
      ul.addEventListener("pointermove", move);
      ul.addEventListener("focusin", focus);
      return () => { io.disconnect(); ul.removeEventListener("pointermove", move); ul.removeEventListener("focusin", focus); };
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="relative">
      <ul ref={list} className="relative grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:block lg:border-t lg:border-ink/20" onPointerLeave={() => setActive(null)} onBlur={() => setActive(null)}>
        {items.map((s, i) => (
          <li key={s.slug} className="lg:border-b lg:border-ink/20">
            <TransitionLink href={`/services/${s.slug}`} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className={`group block transition-opacity duration-700 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-10 lg:py-7 ${active !== null && active !== i ? "lg:opacity-70" : ""}`}>
              <span className="relative mb-5 block aspect-[4/3] overflow-hidden bg-hairline lg:hidden">
                <Image src={photos[s.photo].src} alt={photos[s.photo].alt} fill sizes="(min-width: 1024px) 1px, (min-width: 640px) 50vw, 100vw" quality={68} placeholder="blur" className="object-cover" />
              </span>
              <h3 className="text-[1.875rem] leading-[1.1] transition-transform duration-700 ease-silk lg:col-span-7 lg:text-[clamp(2.5rem,3.7vw,4rem)] lg:group-hover:translate-x-5 lg:group-focus-visible:translate-x-5">{s.name}</h3>
              <span className="mt-3 block max-w-[24rem] text-ink/75 lg:col-span-3 lg:col-start-9 lg:mt-0">{s.short}</span>
              <ArrowUpRight strokeWidth={1} aria-hidden="true" className="hidden h-8 w-8 justify-self-end text-bronze-deep transition-transform duration-700 ease-silk group-hover:-translate-y-1 group-hover:translate-x-1 lg:block" />
            </TransitionLink>
          </li>
        ))}
      </ul>
      <div ref={float} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[15.5vw] max-w-[17rem] lg:block">
        <div className={`relative aspect-[4/5] overflow-hidden transition-[opacity,transform] duration-700 ease-silk ${active === null ? "scale-95 opacity-0" : "scale-100 opacity-100"}`}>
          {armed && items.map((s, i) => (
            <Image key={s.slug} src={photos[s.photo].src} alt="" fill sizes="16vw" quality={68} loading="eager" className={`object-cover transition-[opacity,transform] duration-700 ease-silk ${active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
