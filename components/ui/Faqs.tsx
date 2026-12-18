import { Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";
import type { Faq } from "@/lib/site";

/** Native <details>: keyboard accessible and readable without JavaScript. */
export function Faqs({ items }: { items: readonly Faq[] }) {
  return (
    <div className="border-t border-ink/20">
      <JsonLd data={faqSchema(items)} />
      {items.map((f) => (
        <details key={f.q} className="group border-b border-ink/20">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1.375rem] leading-snug md:text-[1.625rem]">{f.q}</h3>
            <Plus strokeWidth={1.25} aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-bronze-deep transition-transform duration-500 ease-silk group-open:rotate-45" />
          </summary>
          <p className="max-w-[38rem] pb-8 text-ink/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
