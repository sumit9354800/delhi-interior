import { areas } from "@/lib/site";

export function AreaMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : "motion-reduce:w-screen motion-reduce:flex-wrap motion-reduce:justify-center"}`}>
      {areas.map((a) => (
        <li key={a} className="flex items-center whitespace-nowrap font-serif text-[clamp(3rem,7.5vw,8rem)] font-light italic leading-none">
          {a}<span aria-hidden="true" className="mx-[2.2vw] inline-block h-2 w-2 rounded-full bg-bronze" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Areas we serve" className="marquee-root overflow-hidden border-y border-hairline py-14 md:py-20">
      <div className="marquee flex w-max">{row(false)}{row(true)}</div>
    </section>
  );
}
