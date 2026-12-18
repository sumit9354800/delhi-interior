import { PageIntro } from "@/components/layout/PageIntro";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { FinalCta } from "@/components/sections/FinalCta";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { pageMeta } from "@/lib/seo";
import { projects } from "@/lib/site";

export const metadata = pageMeta({
  title: "Interior Design Projects, Delhi & NCR",
  description: "Kitchens, living rooms, bedrooms, wardrobes and ceilings by an interior design studio in Rohini, Delhi. Browse by room and ask for something similar.",
  path: "/projects",
});

export default function Projects() {
  return (
    <>
      <PageIntro title="Rooms, *one by one*" name="Projects" path="/projects">
        <p className="lede">Choose a room to see how it was thought through. {projects.some((p) => p.concept) && "Those marked “concept” are design visualisations."}</p>
      </PageIntro>
      <ProjectGallery projects={projects} />
      <BeforeAfter />
      <FinalCta photo="arch" />
    </>
  );
}
