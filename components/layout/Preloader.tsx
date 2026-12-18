import { monogram } from "@/lib/site";

/**
 * First visit only. The inline script adds html.preload before first paint; CSS does the rest.
 * Total 1.5s, skipped by any click, tap or key, never shown with reduced motion or without JavaScript.
 */
export const introScript = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");setTimeout(function(){window.__motionReady||d.classList.remove("motion")},6000);if(sessionStorage.getItem("intro"))return;sessionStorage.setItem("intro","1");d.classList.add("preload");window.__introEnds=performance.now()+1150;var end=function(){d.classList.remove("preload");window.__introEnds=0;["pointerdown","keydown"].forEach(function(e){removeEventListener(e,end)})};setTimeout(end,1500);["pointerdown","keydown"].forEach(function(e){addEventListener(e,end)})}catch(e){}})()`;

export function Preloader() {
  return (
    <div id="preloader" aria-hidden="true" className="fixed inset-0 z-[100] flex-col items-center justify-center bg-oak">
      <span className="font-serif text-7xl font-light italic text-bone">{monogram}</span>
      <span className="mt-8 block h-px w-40 bg-bone/20"><span className="bar block h-full origin-left bg-bronze" /></span>
    </div>
  );
}
