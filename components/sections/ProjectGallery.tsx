"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollTrigger } from "@/lib/motion";
import { photos } from "@/lib/photos";
import { categories, messages, wa, type Category, type Project } from "@/lib/site";

const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });
const filters = ["All", ...categories] as const;
type Filter = (typeof filters)[number];
const EASE = [0.22, 1, 0.36, 1] as const;

const ratioOf = (p: Project, i: number) => {
  const { width, height } = photos[p.photos[0]!].src;
  return height > width ? "4 / 5" : ["3 / 2", "5 / 4", "4 / 3"][i % 3]!;
};

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  // /projects#oak-stone-kitchen opens that project
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const fromHash = () => {
      const i = projects.findIndex((p) => p.slug === location.hash.slice(1));
      if (i < 0) return;
      setFilter("All");
      t = setTimeout(() => setOpen(i), 700);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => { clearTimeout(t); window.removeEventListener("hashchange", fromHash); };
  }, [projects]);

  const close = () => {
    setOpen(null);
    if (location.hash) history.replaceState(history.state, "", location.pathname);
  };

  // Each project goes to whichever column is shorter (the right one starts lower and is narrower)
  const columns: Project[][] = [[], []], heights = [0, 0.35];
  shown.forEach((p, i) => {
    const [w, h] = ratioOf(p, i).split(" / ").map(Number) as [number, number];
    const c = heights[0]! <= heights[1]! ? 0 : 1;
    columns[c]!.push(p);
    heights[c]! += ((c ? 1 : 1.18) * h) / w + 0.22;
  });
  const card = (p: Project) => {
    const i = shown.indexOf(p), cover = photos[p.photos[0]!];
    return (
      <button key={p.slug} type="button" onClick={() => setOpen(i)} data-cursor="View" aria-haspopup="dialog" className="group block w-full text-left" style={{ order: i }}>
        <span className="relative block overflow-hidden bg-hairline" style={{ aspectRatio: ratioOf(p, i) }}>
          <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 768px) 50vw, 100vw" quality={68} placeholder="blur" className="object-cover transition-transform duration-[1.6s] ease-silk group-hover:scale-[1.035]" />
        </span>
        <span className="mt-5 flex items-baseline justify-between gap-6">
          <span className="font-serif text-sub font-light">{p.title}</span>
          <span className="shrink-0 text-[0.8125rem] text-ink/75">{p.category}{p.concept && ", concept"}</span>
        </span>
      </button>
    );
  };

  return (
    <>
      <div className="wrap">
        <div role="group" aria-label="Filter projects by room" className="no-scrollbar -mx-5 flex gap-8 overflow-x-auto border-b border-ink/20 px-5 md:mx-0 md:flex-wrap md:gap-x-10 md:px-0">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`relative min-h-[3.5rem] shrink-0 whitespace-nowrap text-[0.9375rem] transition-colors duration-500 focus-visible:!outline-offset-[-2px] ${filter === f ? "text-ink" : "text-ink/70 hover:text-ink"}`}>
              {f}
              <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-px origin-left bg-ink transition-transform duration-700 ease-silk ${filter === f ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length ? `${shown.length} project${shown.length > 1 ? "s" : ""} shown` : `No ${filter} projects yet`}</p>

        <div className="min-h-[60vh] pb-28 pt-12 md:pb-48 md:pt-16">
          <AnimatePresence mode="wait" initial={false} onExitComplete={() => requestAnimationFrame(() => ScrollTrigger.refresh())}>
            <m.div key={filter} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.6, ease: EASE }}>
              {shown.length > 1 ? (
                // Phones: one ordered list. From 768px: two staggered columns.
                <div className="flex flex-col gap-14 md:grid md:grid-cols-[1.18fr_1fr] md:gap-10 xl:gap-16">
                  {columns.map((col, c) => <div key={c} className={`contents md:flex md:flex-col md:gap-20 ${c ? "md:pt-40" : ""}`}>{col.map(card)}</div>)}
                </div>
              ) : shown.length === 1 ? (
                <div className="md:w-3/4">{card(shown[0]!)}</div>
              ) : (
                <Empty category={filter as Category} />
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence>{open !== null && shown[open] && <Lightbox projects={shown} start={open} onClose={close} />}</AnimatePresence>
    </>
  );
}

function Empty({ category }: { category: Category }) {
  return (
    <div className="flex min-h-[26rem] flex-col items-start justify-end border border-hairline bg-bone p-8 md:p-14">
      <p className="max-w-[18ch] font-serif text-title font-light">This room is <em>yours to begin.</em></p>
      <p className="lede mb-9 mt-5">Ask us about {category.toLowerCase()} work and we&rsquo;ll share ideas and drawings on WhatsApp.</p>
      <Button href={wa(messages.service(`${category} design`))} tone="outline">Ask on WhatsApp</Button>
    </div>
  );
}
