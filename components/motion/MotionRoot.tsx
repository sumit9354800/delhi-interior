"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { DESKTOP, MOTION_OK, ScrollTrigger, SplitText, gsap, scroller } from "@/lib/motion";

declare global { interface Window { __motionReady?: boolean; __introEnds?: number } }

/**
 * One place that drives scroll motion, so pages stay server-rendered:
 *   data-split     headline revealed line by line   (data-split="now" = on load)
 *   data-fade      soft fade and rise
 *   data-wipe      clip-path image reveal
 *   data-parallax  slow drift inside an image frame
 */
export function MotionRoot() {
  const pathname = usePathname();

  // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis never disagree.
  // Touch devices keep their native momentum scrolling, which Lenis would leave alone anyway.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
      let stop = () => {}, off = false;
      import("lenis").then(({ default: Lenis }) => {
        if (off) return;
        const lenis = new Lenis({ lerp: 0.09, anchors: true });
        scroller.lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        stop = () => { gsap.ticker.remove(tick); lenis.destroy(); scroller.lenis = null; };
      });
      return () => { off = true; stop(); };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    window.__motionReady = true;
    const mm = gsap.matchMedia();
    let cancelled = false;

    const build = () => {
      if (cancelled) return;
      mm.add(MOTION_OK, () => {
        const intro = Math.max(0, (window.__introEnds ?? 0) - performance.now()) / 1000;
        const splits: SplitText[] = [];

        const play = (el: HTMLElement) => {
          if (el.dataset.split !== undefined) {
            const now = el.dataset.split === "now";
            const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line", aria: "none" });
            splits.push(split);
            gsap.set(el, { opacity: 1 });
            gsap.from(split.lines, {
              yPercent: 118, duration: 1.5, ease: "expo.out", stagger: 0.11, delay: now ? intro + 0.1 : 0,
              onComplete: () => split.revert(), // back to plain text, so it re-wraps on resize
            });
          } else if (el.dataset.fade !== undefined) {
            const now = el.dataset.fade === "now";
            gsap.fromTo(el, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", delay: now ? intro + 0.6 : 0, clearProps: "transform" });
          } else {
            gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" });
          }
        };

        // Each element is prepared only as it comes into view, so page load stays light.
        // Anything already scrolled past (back button, End key) is shown as well.
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
            io.unobserve(e.target);
            play(e.target as HTMLElement);
          });
        }, { rootMargin: "0px 0px -10% 0px" });
        document.querySelectorAll<HTMLElement>("[data-split],[data-fade],[data-wipe]").forEach((el) => {
          if (el.dataset.split === "now" || el.dataset.fade === "now") play(el);
          else io.observe(el);
        });
        return () => { io.disconnect(); splits.forEach((s) => s.revert()); };
      });

      // Parallax is a desktop refinement; phones keep their battery
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(el, { yPercent: -5 }, {
            yPercent: 5, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    };
    // Lines can only be measured once the serif has loaded
    document.fonts.ready.then(build);
    return () => { cancelled = true; mm.revert(); };
  }, [pathname]);

  return null;
}
