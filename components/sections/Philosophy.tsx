import { home } from "@/lib/site";

const offset = ["", "md:ml-[22%]", "md:ml-[44%]"];

export function Philosophy() {
  return (
    <section className="section" aria-label="What we design with">
      <div className="wrap space-y-16 md:space-y-10">
        {home.philosophy.map((p, i) => (
          <div key={p.word} className={offset[i]}>
            <h2 data-split="" className="text-[clamp(4.25rem,14vw,15rem)] leading-[0.88] tracking-[-0.03em]">{i === 1 ? <em>{p.word}</em> : p.word}</h2>
            <p data-fade="" className="lede mt-5 max-w-[26rem] md:mt-7">{p.line}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
