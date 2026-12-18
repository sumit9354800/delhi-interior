import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { TransitionLink } from "@/components/motion/PageTransition";

const tones = {
  ink: "bg-ink text-bone before:bg-bronze-deep",
  light: "bg-bone text-ink before:bg-bronze-light",
  outline: "border border-ink/60 text-ink before:bg-ink hover:text-bone focus-visible:text-bone",
  outlineLight: "border border-bone/60 text-bone before:bg-bone hover:text-ink focus-visible:text-ink",
};
const base =
  "group relative isolate inline-flex min-h-[3.5rem] items-center justify-center gap-4 overflow-hidden rounded-[2px] px-7 py-3 text-[0.9375rem] font-medium leading-snug transition-colors duration-700 ease-silk before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-700 before:ease-silk hover:before:scale-y-100 focus-visible:before:scale-y-100";

type Props = { href: string; tone?: keyof typeof tones; children: ReactNode; icon?: ReactNode; className?: string };

/** Magnetic on desktop. Internal links use the page transition; everything else is a plain anchor. */
export function Button({ href, tone = "ink", children, icon, className = "" }: Props) {
  const cls = `${base} ${tones[tone]} ${className}`;
  const inner = (
    <>
      {children}
      {icon ?? (
        <span className="relative block h-4 w-4 overflow-hidden" aria-hidden="true">
          <ArrowRight strokeWidth={1.5} className="absolute inset-0 h-4 w-4 transition-transform duration-700 ease-silk group-hover:translate-x-5" />
          <ArrowRight strokeWidth={1.5} className="absolute inset-0 h-4 w-4 -translate-x-5 transition-transform duration-700 ease-silk group-hover:translate-x-0" />
        </span>
      )}
    </>
  );
  return (
    <Magnetic>
      {href.startsWith("/") ? (
        <TransitionLink href={href} className={cls}>{inner}</TransitionLink>
      ) : (
        <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
      )}
    </Magnetic>
  );
}
