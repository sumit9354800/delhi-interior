"use client";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { TransitionLink } from "@/components/motion/PageTransition";
import { useOverlay } from "@/lib/useOverlay";
import { messages, monogram, nav, site, wa } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;
/** Routes that open on a full-bleed dark image, so the header starts in light type. */
const opensDark = (p: string) => p === "/" || /^\/services\/.+/.test(p);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useOverlay(open, menu, close);

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > (opensDark(pathname) ? window.innerHeight * 0.82 : 24));
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 240); last = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const light = opensDark(pathname) && !solid;
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,color] duration-700 ease-silk ${hidden ? "-translate-y-full" : ""} ${light ? "on-dark text-bone" : "text-ink"} ${solid ? "bg-linen/95" : ""}`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between md:h-24">
          <TransitionLink href="/" className="flex items-center gap-4">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center border border-current font-serif text-lg italic leading-none">{monogram}</span>
            <span className="font-serif text-[1.375rem] leading-none md:text-2xl">{site.name}</span>
          </TransitionLink>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex xl:gap-12">
            {nav.map((n) => (
              <TransitionLink key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className="label draw py-2">{n.label}</TransitionLink>
            ))}
            <a href={wa(messages.general)} target="_blank" rel="noopener noreferrer" className="label border border-current px-6 py-3.5 transition-opacity duration-500 hover:opacity-70">Book a consultation</a>
          </nav>

          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} className="label -mr-3 flex min-h-[3rem] items-center gap-3 px-3 lg:hidden">
            Menu
            <span aria-hidden="true" className="flex w-6 flex-col gap-[7px]"><i className="h-px bg-current" /><i className="h-px bg-current" /></span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menu} role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent
            initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-oak text-bone"
          >
            <div className="wrap flex h-[4.5rem] shrink-0 items-center justify-between md:h-24">
              <span className="font-serif text-[1.375rem]">{site.name}</span>
              <button type="button" onClick={close} className="label -mr-3 min-h-[3rem] px-3">Close</button>
            </div>
            <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center py-10">
              {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                <m.div key={n.href} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35 + i * 0.07, ease: EASE }} className="border-b border-bone/15">
                  <TransitionLink href={n.href} onClick={close} aria-current={pathname === n.href ? "page" : undefined} className="block py-4 font-serif text-[2.75rem] font-light leading-none aria-[current=page]:italic aria-[current=page]:text-bronze-light">{n.label}</TransitionLink>
                </m.div>
              ))}
            </nav>
            <div className="wrap shrink-0 pb-10 text-bone/75">
              <a href={`tel:${site.phone.tel}`} className="block py-2 font-serif text-2xl text-bone">{site.phone.display}</a>
              <p className="text-sm">{site.base}. {site.serving}.</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
