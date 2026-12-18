"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domMax, m, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { photos } from "@/lib/photos";
import { useOverlay } from "@/lib/useOverlay";
import { messages, wa, type Project } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Full-screen viewer. Arrow keys, swipe, Escape, focus trap. Steps through every photo of every project shown. */
export default function Lightbox({ projects, start, onClose }: { projects: Project[]; start: number; onClose: () => void }) {
  const slides = useMemo(() => projects.flatMap((p) => p.photos.map((photo, n) => ({ p, photo, n }))), [projects]);
  const [[i, dir], set] = useState<[number, number]>(() => [slides.findIndex((s) => s.p === projects[start]), 0]);
  const root = useRef<HTMLDivElement>(null);
  useOverlay(true, root, onClose);

  const go = useCallback((d: number) => set(([n]) => [(n + d + slides.length) % slides.length, d]), [slides.length]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go]);

  const { p, photo, n } = slides[i]!;
  const image = photos[photo], neighbour = slides[(i + 1) % slides.length]!;
  const swipe = (_: unknown, { offset, velocity }: PanInfo) => {
    if (offset.x < -60 || velocity.x < -500) go(1);
    else if (offset.x > 60 || velocity.x > 500) go(-1);
  };
  const btn = "flex h-12 w-12 items-center justify-center border border-bone/40 transition-colors duration-500 hover:bg-bone hover:text-ink";

  return (
    <m.div ref={root} role="dialog" aria-modal="true" aria-label={p.title} data-lenis-prevent
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}
      className="on-dark fixed inset-0 z-[75] flex flex-col overflow-y-auto bg-oak text-bone lg:grid lg:grid-cols-[1fr_25rem] lg:overflow-hidden xl:grid-cols-[1fr_28rem]">
      <div className="relative h-[44svh] shrink-0 overflow-hidden lg:h-full">
        {/* domMax adds drag; it only loads with this component */}
        <LazyMotion features={domMax}>
        <AnimatePresence initial={false} custom={dir}>
          <m.div key={i} custom={dir} drag="x" dragSnapToOrigin dragElastic={0.5} dragConstraints={{ left: 0, right: 0 }} dragDirectionLock onDragEnd={swipe}
            variants={{ enter: (d: number) => ({ opacity: 0, x: d * 70 }), show: { opacity: 1, x: 0 }, leave: (d: number) => ({ opacity: 0, x: d * -70 }) }}
            initial="enter" animate="show" exit="leave" transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0 touch-pan-y cursor-grab active:cursor-grabbing lg:inset-10">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" quality={75} placeholder="blur" draggable={false} className="pointer-events-none object-contain" />
          </m.div>
        </AnimatePresence>
        </LazyMotion>
        {/* warm the next photo */}
        <div className="invisible absolute inset-0" aria-hidden="true"><Image src={photos[neighbour.photo].src} alt="" fill sizes="(min-width: 1024px) 70vw, 100vw" quality={75} loading="eager" fetchPriority="low" /></div>
      </div>

      <div className="flex flex-1 flex-col gap-8 p-6 pb-10 md:p-10 lg:overflow-y-auto lg:border-l lg:border-bone/15">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={btn}><ArrowLeft strokeWidth={1.25} className="h-5 w-5" aria-hidden="true" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={btn}><ArrowRight strokeWidth={1.25} className="h-5 w-5" aria-hidden="true" /></button>
          </div>
          <button type="button" onClick={onClose} aria-label="Close project" className={btn}><X strokeWidth={1.25} className="h-5 w-5" aria-hidden="true" /></button>
        </div>
        <div aria-live="polite" className="lg:mt-auto">
          <p className="text-[0.8125rem] text-bronze-light">{p.category}{p.concept && ", concept design"}{p.photos.length > 1 && `. Photo ${n + 1} of ${p.photos.length}`}</p>
          <h2 className="mt-3 text-[2.5rem] leading-[1.02] xl:text-[3.25rem]">{p.title}</h2>
          <p className="mt-5 text-bone/80">{p.details}</p>
          <ul className="mt-7 border-t border-bone/15" aria-label="Materials">
            {p.materials.map((x) => <li key={x} className="border-b border-bone/15 py-2.5 text-[0.9375rem] text-bone/85">{x}</li>)}
          </ul>
        </div>
        <a href={wa(messages.project(p.title))} target="_blank" rel="noopener noreferrer" className="flex min-h-[3.5rem] shrink-0 items-center justify-center gap-3 rounded-[2px] bg-bone px-6 text-[0.9375rem] font-medium text-ink transition-colors duration-500 hover:bg-bronze-light">
          I want something similar <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
        </a>
      </div>
    </m.div>
  );
}
