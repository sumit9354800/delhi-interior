import { Rich } from "@/components/ui/Rich";
import { home } from "@/lib/site";

export function WhyUs() {
  return (
    <section className="on-dark section bg-oak text-bone">
      <div className="wrap">
        <h2 data-split="" className="max-w-[14ch] text-display"><Rich text="What you can *expect* from us" /></h2>
        <ol className="mt-20 grid border-l border-t border-bone/15 md:mt-28 md:grid-cols-2 xl:grid-cols-3">
          {home.why.map((w, i) => (
            <li key={w.title} className="flex flex-col border-b border-r border-bone/15 p-7 md:min-h-[22rem] md:p-10">
              <span aria-hidden="true" className="font-serif text-2xl italic text-bronze-light">{i + 1}</span>
              <div data-fade="" className="mt-14 md:mt-auto">
                <h3 className="text-sub">{w.title}</h3>
                <p className="mt-4 max-w-[24rem] text-[0.9875rem] text-bone/75">{w.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
