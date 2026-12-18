import { Figure } from "@/components/ui/Figure";
import { Rich } from "@/components/ui/Rich";
import { TransitionLink } from "@/components/motion/PageTransition";
import { home } from "@/lib/site";

export function Intro() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 data-split="" className="text-statement md:ml-[8.333%] md:max-w-[38ch]"><Rich text={home.intro.statement} /></h2>
        <div className="mt-20 grid grid-cols-12 gap-y-14 md:mt-32 md:gap-x-10">
          <div className="col-span-9 md:col-span-4 md:mt-56">
            <Figure photo="materials" sizes="(min-width: 768px) 32vw, 72vw" className="aspect-[5/6]" position="58% 60%" zoom={1.15} caption="Travertine, walnut, oak, brass" />
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <Figure photo="arch" sizes="(min-width: 768px) 56vw, 100vw" className="aspect-[4/5] md:aspect-[6/7]" />
            <div data-fade="" className="mt-10 grid gap-6 md:mt-14 md:w-[78%]">
              {home.intro.body.map((p) => <p key={p} className="lede">{p}</p>)}
              <TransitionLink href="/about" className="draw label mt-3 justify-self-start py-2 text-bronze-deep">About the studio</TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
