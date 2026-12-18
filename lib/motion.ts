import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

/** Shared handle so overlays (menu, lightbox) can pause smooth scrolling. */
export const scroller: { lenis: Lenis | null } = { lenis: null };
export { DESKTOP, MOTION_OK } from "./media";
