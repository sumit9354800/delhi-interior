import { AreaMarquee } from "@/components/sections/AreaMarquee";
import { FeaturedGallery } from "@/components/sections/FeaturedGallery";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Local } from "@/components/sections/Local";
import { Philosophy } from "@/components/sections/Philosophy";
import { Process } from "@/components/sections/Process";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { WhyUs } from "@/components/sections/WhyUs";
import { Rich } from "@/components/ui/Rich";
import { pageMeta } from "@/lib/seo";
import { processSteps, projects, services } from "@/lib/site";

export const metadata = pageMeta({
  title: "Interior Designer in Rohini, Delhi",
  description: "Interior designer in Rohini creating warm, timeless homes across Delhi NCR. Modular kitchens, bedrooms and complete interiors. Book a free design consultation.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <section className="pb-24 md:pb-36 xl:pb-48" aria-labelledby="services">
        <div className="wrap">
          <h2 id="services" data-split="" className="mb-14 text-display md:mb-20"><Rich text="What we *design*" /></h2>
          <ServiceIndex items={services.map(({ slug, name, short, photo }) => ({ slug, name, short, photo }))} />
        </div>
      </section>
      <FeaturedGallery projects={projects.filter((p) => p.featured)} />
      <Philosophy />
      <WhyUs />
      <Process steps={processSteps} />
      <Local />
      <AreaMarquee />
      <FinalCta />
    </>
  );
}
