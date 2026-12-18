"use client";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { TransitionLink } from "@/components/motion/PageTransition";
import { DESKTOP, MOTION_OK, ScrollTrigger, gsap, scroller } from "@/lib/motion";
import { photos } from "@/lib/photos";
import { Button } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { cta, type Project } from "@/lib/site";

const frames = [ // varied widths and heights, so the wall reads as hung rather than tiled
  "lg:w-[54vw] lg:mt-0", "lg:w-[40vw] lg:mt-[9vh]", "lg:w-[46vw] lg:mt-[3vh]", "lg:w-[50vw] lg:mt-[7vh]", "lg:w-[36vw] lg:mt-0",
];
const ratios = ["lg:h-[56vh]", "lg:h-[46vh]", "lg:h-[52vh]", "lg:h-[48vh]", "lg:h-[57vh]"];

/** Pinned horizontal wall on desktop; a native swipe carousel everywhere else. */
export function FeaturedGallery({ projects }: { projects: Project[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Layout effect, so the pin is undone before React removes the section on route change
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${DESKTOP} and ${MOTION_OK} and (min-height: 560px)`, () => {
      const tr = track.current!, distance = () => tr.scrollWidth - window.innerWidth;
      tr.style.overflow = "visible";
      const tween = gsap.to(tr, { x: () => -distance(), ease: "none" });
      const st = ScrollTrigger.create({
        trigger: section.current, pin: true, start: "top top", end: () => `+=${distance()}`, scrub: 0.6,
        animation: tween, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => gsap.set(bar.current, { scaleX: s.progress }),
      });
      // Tabbing to an off-screen project scrolls the wall to it
      const focus = (e: FocusEvent) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>("[data-panel]");
        if (!item || !(e.target as HTMLElement).matches(":focus-visible")) return;
        tr.parentElement!.scrollLeft = 0;
        const p = Math.min(1, Math.max(0, (item.offsetLeft - window.innerWidth * 0.2) / distance()));
        scroller.lenis?.scrollTo(st.start + p * (st.end - st.start), { duration: 0.8 });
      };
      tr.addEventListener("focusin", focus);
      return () => { tr.removeEventListener("focusin", focus); tr.style.overflow = ""; };
    });
    return () => mm.revert();
  }, []);

  return (
    <div>{/* GSAP wraps the pinned section in a spacer; this div stays under React's control */}
    <section ref={section} aria-labelledby="featured" className="overflow-hidden bg-bone py-24 md:py-32 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 md:gap-8 md:px-10 lg:w-max lg:snap-none lg:gap-[6vw] lg:px-[6vw] lg:will-change-transform motion-reduce:lg:w-auto">
        <div className="flex w-[66vw] shrink-0 snap-center flex-col justify-center sm:w-[60vw] lg:w-[30vw]">
          <h2 id="featured" className="text-display"><Rich text="Selected *rooms*" /></h2>
          <p className="lede mt-7 max-w-[24rem]">Kitchens, bedrooms and whole homes, with the thinking behind each one.</p>
        </div>
        {projects.map((p, i) => (
          <article key={p.slug} data-panel="" className={`w-[82vw] shrink-0 snap-center sm:w-[60vw] ${frames[i % frames.length]}`}>
            <TransitionLink href={`/projects#${p.slug}`} data-cursor="View" className="group block">
              <div className={`relative aspect-[4/5] overflow-hidden bg-hairline sm:aspect-[4/3] lg:aspect-auto ${ratios[i % ratios.length]}`}>
                <Image src={photos[p.photos[0]!].src} alt={photos[p.photos[0]!].alt} fill sizes="(min-width: 1024px) 54vw, (min-width: 640px) 60vw, 82vw" quality={68} placeholder="blur" className="object-cover transition-transform duration-[1.6s] ease-silk group-hover:scale-[1.04]" />
              </div>
              <div className="mt-5 space-y-2">
                <div>
                  <p className="text-[0.8125rem] text-bronze-deep">{String(i + 1).padStart(2, "0")} — {p.category}{p.concept && ", concept"}</p>
                  <h3 className="mt-1 text-sub">{p.title}</h3>
                </div>
                <p className="max-w-[28rem] text-[0.9375rem] leading-[1.7] text-ink/75">{p.summary}</p>
              </div>
            </TransitionLink>
          </article>
        ))}
        <div className="flex w-[70vw] shrink-0 snap-center items-center sm:w-[40vw] lg:w-[24vw]">
          <Button href="/projects" tone="outline">{cta.secondary}</Button>
        </div>
      </div>
      <span className="wrap mt-[5vh] hidden lg:block motion-reduce:lg:hidden" aria-hidden="true"><span className="block h-px bg-hairline"><span ref={bar} className="block h-px origin-left scale-x-0 bg-bronze" /></span></span>
    </section>
    </div>
  );
}
