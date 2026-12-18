import { PageIntro } from "@/components/layout/PageIntro";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Faqs } from "@/components/ui/Faqs";
import { Figure } from "@/components/ui/Figure";
import { Rich } from "@/components/ui/Rich";
import { pageMeta } from "@/lib/seo";
import { contactFaqs, messages, services, site, wa } from "@/lib/site";

export const metadata = pageMeta({
  title: "Book a Free Design Consultation in Rohini, Delhi",
  description: "Talk to a home interior designer in North Delhi. Call or WhatsApp +91 95201 09202, or send your project details for a free design consultation.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageIntro title="Tell us about *your home*" name="Contact" path="/contact">
        <div className="flex flex-col items-start gap-1">
          <a href={`tel:${site.phone.tel}`} className="draw font-serif text-title font-light">{site.phone.display}</a>
          <a href={wa(messages.general)} target="_blank" rel="noopener noreferrer" className="draw mt-3 py-1 text-lg">Message us on WhatsApp</a>
          <p className="mt-5 text-ink/75">{site.base}, serving Delhi &amp; NCR</p>
        </div>
      </PageIntro>
      <section className="pb-28 md:pb-44" aria-label="Enquiry form">
        <div className="wrap grid gap-y-20 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7"><EnquiryForm services={services.map(({ slug, name }) => ({ slug, name }))} /></div>
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block"><Figure photo="arch" sizes="32vw" className="aspect-[3/4]" position="40% 50%" zoom={1.2} /></div>
        </div>
      </section>
      <section className="section bg-bone">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <h2 data-split="" className="text-title lg:col-span-4"><Rich text="Before you *write*" /></h2>
          <div className="lg:col-span-7 lg:col-start-6"><Faqs items={contactFaqs} /></div>
        </div>
      </section>
    </>
  );
}
