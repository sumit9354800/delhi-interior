import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { photos, type PhotoKey } from "@/lib/photos";
import { home, messages, wa } from "@/lib/site";

type Props = { photo?: PhotoKey; title?: string; text?: string; message?: string; contactHref?: string };

export function FinalCta({ photo = "livingDetail", title = home.finalCta.title, text = home.finalCta.text, message = messages.general, contactHref = "/contact" }: Props) {
  return (
    <section className="on-dark relative flex min-h-[92svh] items-center overflow-hidden bg-oak text-bone">
      <div data-parallax="" className="absolute inset-x-0 -inset-y-[7%]">
        <Image src={photos[photo].src} alt="" fill sizes="100vw" quality={68} placeholder="blur" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-oak/70" aria-hidden="true" />
      <div className="wrap relative py-28 text-center">
        <h2 data-split="" className="mx-auto max-w-[12ch] text-hero"><Rich text={title} /></h2>
        <p data-fade="" className="mx-auto mt-8 max-w-[28rem] text-lg text-bone/90">{text}</p>
        <div data-fade="" className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={contactHref} tone="light">Book Consultation</Button>
          <Button href={wa(message)} tone="outlineLight" icon={<WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />}>WhatsApp Us</Button>
        </div>
      </div>
    </section>
  );
}
