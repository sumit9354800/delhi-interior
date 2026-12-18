import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { messages, site, wa } from "@/lib/site";

/** Desktop: floating WhatsApp button. Mobile: slim bar with Call and WhatsApp. */
export function ContactDock() {
  const link = { href: wa(messages.general), target: "_blank", rel: "noopener noreferrer" };
  return (
    <aside aria-label="Quick contact">
      <a {...link} aria-label="Chat with us on WhatsApp" className="on-dark group fixed bottom-8 right-8 z-30 hidden h-14 items-center overflow-hidden rounded-full border border-bone/25 bg-ink px-[1.05rem] text-bone transition-colors duration-500 hover:bg-bronze-deep lg:flex">
        <WhatsAppIcon className="h-[1.35rem] w-[1.35rem] shrink-0" />
        <span className="max-w-0 whitespace-nowrap text-sm opacity-0 transition-[max-width,opacity,margin] duration-700 ease-silk group-hover:ml-3 group-hover:max-w-[8rem] group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-[8rem] group-focus-visible:opacity-100">WhatsApp us</span>
      </a>
      <div className="on-dark fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 divide-x divide-bone/20 border-t border-bone/15 bg-ink pb-[env(safe-area-inset-bottom)] text-bone lg:hidden">
        <a href={`tel:${site.phone.tel}`} className="flex h-14 items-center justify-center gap-3 text-[0.9375rem] font-medium"><Phone strokeWidth={1.5} className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />Call</a>
        <a {...link} className="flex h-14 items-center justify-center gap-3 text-[0.9375rem] font-medium"><WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" />WhatsApp</a>
      </div>
    </aside>
  );
}
