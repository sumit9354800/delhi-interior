import { Figure } from "@/components/ui/Figure";
import { Rich } from "@/components/ui/Rich";
import { areas, home } from "@/lib/site";

export function Local() {
  const { local } = home;
  return (
    <section className="section bg-bone">
      <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Figure photo="tvWall" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" position="78% 50%" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 data-split="" className="text-title"><Rich text={local.title} /></h2>
          <p className="lede mt-8">{local.body}</p>
          <dl className="mt-14 border-t border-ink/20">
            {local.homes.map((h) => (
              <div key={h.type} data-fade="" className="grid gap-3 border-b border-ink/20 py-8 md:grid-cols-[13rem_1fr] md:gap-8">
                <dt className="font-serif text-[1.625rem] font-light leading-tight">{h.type}</dt>
                <dd className="max-w-[32rem] text-ink/80">{h.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[34rem] text-ink/80">Nearby, we also work in {areas.slice(1, 5).join(", ")} and {areas[5]}, and across the rest of Delhi NCR.</p>
        </div>
      </div>
    </section>
  );
}
