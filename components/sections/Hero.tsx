import { getImageProps } from "next/image";
import { Button } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { photos } from "@/lib/photos";
import { cta, home } from "@/lib/site";

/** Art-directed: a portrait photograph on phones, the wide one from 768px. Only the matching file downloads. */
function HeroImage() {
  const common = { alt: photos.hero.alt, sizes: "100vw", quality: 75, fetchPriority: "high" as const, loading: "eager" as const };
  const { props: wide } = getImageProps({ ...common, src: photos.hero.src });
  const { props: tall } = getImageProps({ ...common, src: photos.heroPortrait.src });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes="100vw" />
      <source media="(max-width: 767px)" srcSet={tall.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...wide} style={{ ...wide.style, backgroundImage: `url(${photos.hero.src.blurDataURL})`, backgroundSize: "cover" }} className="h-full w-full object-cover" />
    </picture>
  );
}

export function Hero() {
  const { hero } = home;
  return (
    <section className="on-dark relative flex h-[calc(100svh-3.5rem)] max-h-[1200px] min-h-[38rem] items-end overflow-hidden bg-oak text-bone lg:h-[100svh]">
      <div className="kenburns absolute inset-0"><HeroImage /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-oak/95 via-oak/55 to-oak/20 md:from-oak/90 md:via-oak/40" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-oak/70 to-transparent" aria-hidden="true" />
      <div className="wrap relative pb-10 lg:pb-14">
        <h1 data-split="now" className="max-w-[12ch] text-hero md:max-w-none"><Rich text={hero.title} /></h1>
        <div data-fade="now" className="mt-8 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between lg:pr-24">
          <p className="max-w-[26rem] text-[1.0625rem] leading-[1.7] text-bone/90">{hero.sub}</p>
          <div className="flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center">
            <Button href="/contact" tone="light">{cta.primary}</Button>
            <Button href="/projects" tone="outlineLight">{cta.secondary}</Button>
          </div>
        </div>
      </div>
      <p data-fade="now" className="label absolute right-5 top-28 hidden text-bone/90 md:right-10 md:block lg:top-32 xl:right-16">{hero.label}</p>
      <span className="absolute bottom-0 left-1/2 hidden h-14 w-px overflow-hidden bg-bone/25 lg:block" aria-hidden="true"><span className="cue block h-full w-full bg-bone" /></span>
    </section>
  );
}
