import Image from "next/image";
import { notFound } from "next/navigation";
import { TransitionLink } from "@/components/motion/PageTransition";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";
import { Faqs } from "@/components/ui/Faqs";
import { Figure } from "@/components/ui/Figure";
import { JsonLd } from "@/components/ui/JsonLd";
import { Rich } from "@/components/ui/Rich";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { photos } from "@/lib/photos";
import { messages, services, wa } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta({ ...s.seo, path: `/services/${slug}` }) : {};
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  const s = services[i];
  if (!s) notFound();
  const next = services[(i + 1) % services.length]!;
  const hero = photos[s.photo], msg = messages.service(s.name);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }])} />
      <section className="on-dark relative flex h-[88svh] min-h-[34rem] items-end overflow-hidden bg-oak text-bone">
        <div className="kenburns absolute inset-0">
          <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" quality={75} placeholder="blur" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-oak/90 via-oak/35 to-oak/45" aria-hidden="true" />
        <div className="wrap relative pb-24 lg:pb-16">
          <p data-fade="now" className="label mb-6 text-bone">{s.name}</p>
          <h1 data-split="now" className="max-w-[16ch] text-display"><Rich text={s.title} /></h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-6">
            <p data-fade="" className="font-serif text-statement font-light">{s.description[0]}</p>
            <p data-fade="" className="lede mt-9">{s.description[1]}</p>
            <div data-fade="" className="mt-11"><Button href={wa(msg)} icon={<WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />}>Ask about this on WhatsApp</Button></div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8"><Figure photo={s.detail} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" /></div>
        </div>
      </section>

      <section className="section bg-bone">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <h2 data-split="" className="text-title lg:col-span-4"><Rich text="What's *included*" /></h2>
          <ul className="border-t border-ink/20 lg:col-span-7 lg:col-start-6">
            {s.included.map((x) => <li key={x} data-fade="" className="border-b border-ink/20 py-6 font-serif text-[1.5rem] font-light leading-snug md:text-[1.875rem]">{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="section on-dark bg-oak text-bone">
        <div className="wrap">
          <h2 data-split="" className="text-title"><Rich text="Where it *suits*" /></h2>
          <dl className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-10">
            {s.suitable.map((x, k) => (
              <div key={x.home} data-fade="" className={["", "md:mt-16", "md:mt-32"][k]}>
                <dt className="font-serif text-[2.5rem] font-light italic leading-none text-bronze-light md:text-[3.25rem]">{x.home}</dt>
                <dd className="mt-5 max-w-[22rem] text-bone/80">{x.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <h2 data-split="" className="text-title lg:col-span-4"><Rich text="Good *questions*" /></h2>
          <div className="lg:col-span-7 lg:col-start-6"><Faqs items={s.faqs} /></div>
        </div>
      </section>

      <TransitionLink href={`/services/${next.slug}`} className="group block border-t border-hairline bg-bone transition-colors duration-700 hover:bg-linen">
        <span className="wrap flex flex-col gap-3 py-14 md:flex-row md:items-baseline md:justify-between md:py-20">
          <span className="text-ink/75">Next service</span>
          <span className="font-serif text-title font-light transition-transform duration-700 ease-silk md:group-hover:-translate-x-5">{next.name}</span>
        </span>
      </TransitionLink>
      <FinalCta photo={s.detail === "pendantDetail" ? "shelfDetail" : s.detail} message={msg} contactHref={`/contact?service=${s.slug}`} />
    </>
  );
}
