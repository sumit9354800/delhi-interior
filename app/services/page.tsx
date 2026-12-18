import { PageIntro } from "@/components/layout/PageIntro";
import { TransitionLink } from "@/components/motion/PageTransition";
import { FinalCta } from "@/components/sections/FinalCta";
import { Figure } from "@/components/ui/Figure";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/site";

export const metadata = pageMeta({
  title: "Interior Design Services in Rohini & Delhi NCR",
  description: "Interior design services in Rohini and Delhi NCR: modular kitchens, living rooms, bedrooms, wardrobes, ceilings and complete luxury home interiors.",
  path: "/services",
});

// Four layouts in rotation, so the page reads like a magazine spread and not a grid of cards
const layout = [
  { img: "md:col-span-7", text: "md:col-span-4 md:col-start-9 md:self-end", ratio: "aspect-[4/3]" },
  { img: "md:col-span-5 md:col-start-8 md:order-2", text: "md:col-span-5 md:col-start-2 md:self-center md:order-1", ratio: "aspect-[4/5]" },
  { img: "md:col-span-5 md:col-start-2", text: "md:col-span-4 md:col-start-8 md:self-start md:pt-10", ratio: "aspect-[4/5]" },
  { img: "md:col-span-8 md:col-start-5 md:order-2", text: "md:col-span-4 md:self-end md:order-1", ratio: "aspect-[3/2]" },
];

export default function Services() {
  return (
    <>
      <PageIntro title="One room, or *the whole home*" name="Services" path="/services">
        <p className="lede">Eight services that overlap more than they divide. Start with the one you need; we&rsquo;ll tell you honestly if another should come first.</p>
      </PageIntro>
      <div className="wrap space-y-24 pb-28 md:space-y-44 md:pb-48">
        {services.map((s, i) => {
          const l = layout[i % 4]!;
          return (
            <article key={s.slug} className="grid gap-y-8 md:grid-cols-12 md:gap-x-10">
              <TransitionLink href={`/services/${s.slug}`} tabIndex={-1} aria-hidden="true" data-cursor="View" className={`block ${l.img}`}>
                <Figure photo={s.photo} alt="" sizes="(min-width: 768px) 62vw, 100vw" className={l.ratio} />
              </TransitionLink>
              <div className={l.text}>
                <h2 data-split="" className="text-title">{s.name}</h2>
                <p data-fade="" className="lede mt-5">{s.short}</p>
                <TransitionLink href={`/services/${s.slug}`} className="draw label mt-7 inline-block py-2 text-bronze-deep">See details<span className="sr-only"> of {s.name}</span></TransitionLink>
              </div>
            </article>
          );
        })}
      </div>
      <FinalCta photo="materials" />
    </>
  );
}
