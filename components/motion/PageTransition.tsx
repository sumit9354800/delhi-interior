"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";

type Phase = "idle" | "cover" | "reveal";
const Ctx = createContext<(href: string) => void>(() => {});
const EASE = [0.76, 0, 0.24, 1] as const;

/** Curtain between routes: rises to cover, the route changes behind it, then it lifts away. */
export function PageTransition({ children, mark }: { children: ReactNode; mark: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const from = useRef(pathname);

  const go = useCallback((href: string) => {
    if (target.current) return;
    target.current = href;
    router.prefetch(href);
    setPhase("cover");
  }, [router]);

  const lift = useCallback(() => {
    target.current = null;
    setPhase((p) => (p === "cover" ? "reveal" : p));
  }, []);

  // New route has rendered
  useEffect(() => {
    if (from.current === pathname) return;
    from.current = pathname;
    const t = setTimeout(lift, 80);
    return () => clearTimeout(t);
  }, [pathname, lift]);

  // Never leave a visitor behind the curtain if a route is slow or fails
  useEffect(() => {
    if (phase !== "cover") return;
    const t = setTimeout(lift, 5000);
    return () => clearTimeout(t);
  }, [phase, lift]);

  return (
    <Ctx.Provider value={go}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          {children}
          <m.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-oak"
            initial={false}
            animate={phase}
            variants={{
              idle: { y: "101%", transition: { duration: 0 } },
              cover: { y: "0%", transition: { duration: 0.6, ease: EASE } },
              reveal: { y: "-101%", transition: { duration: 0.75, ease: EASE } },
            }}
            onAnimationComplete={(v) => {
              if (v === "cover" && target.current) router.push(target.current);
              if (v === "reveal") setPhase("idle");
            }}
          >
            <span className="font-serif text-5xl font-light italic text-bone/90">{mark}</span>
          </m.div>
        </MotionConfig>
      </LazyMotion>
    </Ctx.Provider>
  );
}

export function TransitionLink({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const go = useContext(Ctx);
  const pathname = usePathname();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (new URL(href, location.href).pathname === pathname) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        go(href);
      }}
    />
  );
}
