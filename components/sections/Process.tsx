"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { MOTION_OK, gsap } from "@/lib/motion";
import { Rich } from "@/components/ui/Rich";
import { photos, type PhotoKey } from "@/lib/photos";

type Step = { title: string; text: string; photo: PhotoKey };
const tones = ["bg-bone", "bg-[#EDE5DA]", "bg-linen", "bg-bone", "bg-[#EDE5DA]", "bg-linen"];

/** Cards stick and stack with plain CSS; GSAP only eases the covered card back a little. */
export function Process({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px) and (min-height: 600px)`, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current!);
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, { scale: 0.95, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-labelledby="process" className="section !pb-0">
      <div className="wrap">
        <h2 id="process" data-split="" className="max-w-[13ch] text-display md:ml-auto md:text-right"><Rich text="From first *conversation* to handover" /></h2>
      </div>
      <ol ref={root} className="wrap mt-16 space-y-5 pb-24 md:mt-28 md:space-y-0 md:pb-36">
        {steps.map((s, i) => (
          <li key={s.title} data-card="" className="md:h-[112vh] md:last:h-auto md:[@media(min-height:600px)]:sticky motion-reduce:!static motion-reduce:!h-auto motion-reduce:md:mb-8" style={{ top: `calc(5vh + ${i * 12}px)` }}>
            <div className={`grid h-full origin-top overflow-hidden border border-hairline md:h-[80vh] md:max-h-[760px] md:grid-cols-2 ${tones[i % tones.length]}`}>
              <div className="flex flex-col justify-between gap-12 p-7 md:p-10 xl:p-14">
                <div>
                  <h3 className="text-title">{s.title}</h3>
                  <p className="lede mt-5 max-w-[27rem]">{s.text}</p>
                </div>
                <span className="font-serif text-[4.5rem] font-light leading-[0.8] text-bronze md:text-[clamp(6rem,11vw,11rem)]" aria-hidden="true">{i + 1}</span>
              </div>
              <div className="relative order-first aspect-[4/3] md:order-none md:aspect-auto">
                <Image src={photos[s.photo].src} alt={photos[s.photo].alt} fill sizes="(min-width: 768px) 46vw, 92vw" quality={68} placeholder="blur" className="object-cover" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
