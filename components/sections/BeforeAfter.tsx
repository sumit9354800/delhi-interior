"use client";
import Image from "next/image";
import { useState } from "react";
import { photos } from "@/lib/photos";
import { beforeAfter } from "@/lib/site";

function Slider({ title, before, after }: (typeof beforeAfter)[number]) {
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[4/5] select-none overflow-hidden bg-hairline focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-bronze-deep md:aspect-[16/9]">
        <Image src={photos[after].src} alt={`After: ${photos[after].alt}`} fill sizes="92vw" quality={68} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={photos[before].src} alt={`Before: ${photos[before].alt}`} fill sizes="92vw" quality={68} className="object-cover" />
        </div>
        <span className="absolute bottom-5 left-5 bg-oak px-3 py-1.5 text-[0.8125rem] text-bone">Before</span>
        <span className="absolute bottom-5 right-5 bg-oak px-3 py-1.5 text-[0.8125rem] text-bone">After</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-bone" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bone text-ink">
            <svg width="22" height="10" fill="none" stroke="currentColor"><path d="M5 1 1 5l4 4M17 1l4 4-4 4" /></svg>
          </span>
        </div>
        {/* A native range input gives drag, touch and arrow keys for free */}
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={`${title}: compare before and after`} aria-valuetext={`${pos}% before`} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      <figcaption className="mt-4 text-[0.8125rem] text-ink/70">{title}</figcaption>
    </figure>
  );
}

/** Hidden until lib/site.ts has at least one before/after pair. */
export function BeforeAfter() {
  if (!beforeAfter.length) return null;
  return (
    <section className="section bg-bone">
      <div className="wrap">
        <h2 data-split="" className="mb-14 text-display">Before, <em>after</em></h2>
        <div className="space-y-16">{beforeAfter.map((b) => <Slider key={b.title} {...b} />)}</div>
      </div>
    </section>
  );
}
