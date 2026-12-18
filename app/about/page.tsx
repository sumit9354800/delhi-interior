import { PageIntro } from "@/components/layout/PageIntro";
import { FinalCta } from "@/components/sections/FinalCta";
import { Figure } from "@/components/ui/Figure";
import { Rich } from "@/components/ui/Rich";
import { pageMeta } from "@/lib/seo";
import { about } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Our Interior Design Studio in Rohini",
  description: "An interior design company in Rohini, working across Delhi NCR. How we think about light, proportion and material, and how we work with you from start to finish.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <PageIntro title={about.title} name="Studio" path="/about"><p className="lede">{about.intro}</p></PageIntro>

      <Figure photo="hero" sizes="100vw" className="h-[62svh] md:h-[92svh]" position="50% 60%" />

      <section className="section">
        <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          <h2 data-split="" className="text-title lg:col-span-5"><Rich text="Our *story*" /></h2>
          <div className="space-y-7 lg:col-span-6 lg:col-start-7">
            {about.story.map((p, i) => (
              <p key={i} data-fade="" className={i === 0 ? "text-sub font-serif font-light !leading-[1.35]" : "lede"}>{p}</p>
            ))}
          </div>
        </div>
        <div className="wrap mt-24 grid grid-cols-12 items-end gap-5 md:mt-36 md:gap-10">
          <div className="col-span-7 md:col-span-6"><Figure photo="kitchenDetail" sizes="(min-width: 768px) 48vw, 58vw" className="aspect-[4/5]" caption="Stone, oak and a brass tap" /></div>
          <div className="col-span-5 md:col-span-4 md:col-start-9"><Figure photo="wardrobeDetail" sizes="(min-width: 768px) 32vw, 42vw" className="aspect-[3/4]" caption="A shelf for daily things" /></div>
        </div>
      </section>

      <section className="on-dark bg-oak py-32 text-bone md:py-56">
        <figure className="wrap">
          <blockquote data-split="" className="mx-auto max-w-[18ch] text-center font-serif text-display font-light [text-wrap:balance]"><Rich text={about.quote} /></blockquote>
          <figcaption data-fade="" className="mt-12 text-center text-bone/75">Our philosophy</figcaption>
        </figure>
      </section>

      <section className="section bg-bone">
        <div className="wrap grid gap-16 md:grid-cols-2 md:gap-10">
          {[["Vision", about.vision], ["Mission", about.mission]].map(([h, t], i) => (
            <div key={h} className={i ? "md:mt-40" : ""}>
              <h2 data-split="" className="text-display italic">{h}</h2>
              <p data-fade="" className="lede mt-7">{t}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <Figure photo="livingDetail" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] lg:sticky lg:top-28" parallax={false} />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 data-split="" className="text-title"><Rich text="How we *work*" /></h2>
            <ul className="mt-10 md:mt-16">
              {about.principles.map((p) => (
                <li key={p.title} data-fade="" className="border-t border-ink/20 py-9 md:py-12">
                  <h3 className="text-sub">{p.title}</h3>
                  <p className="lede mt-3">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <FinalCta photo="tvWall" />
    </>
  );
}
