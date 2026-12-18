import { JsonLd } from "@/components/ui/JsonLd";
import { Rich } from "@/components/ui/Rich";
import { breadcrumbSchema } from "@/lib/seo";

/** Opening for light inner pages. `children` sits beside or below the headline. */
export function PageIntro({ title, name, path, children }: { title: string; name: string; path: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pb-16 pt-40 md:pb-24 md:pt-56">
      <JsonLd data={breadcrumbSchema([{ name, path }])} />
      <h1 data-split="now" className="max-w-[14ch] text-hero">{<Rich text={title} />}</h1>
      {children && <div data-fade="now" className="mt-10 md:ml-[50%] md:mt-16">{children}</div>}
    </header>
  );
}
