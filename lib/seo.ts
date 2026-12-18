import type { Metadata } from "next";
import { areas, site, type Faq } from "./site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | ${site.name}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, interior design studio in ${site.base.replace("Based in ", "")}` };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, title: full, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

export const businessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: `Interior design studio based in ${site.locality}, ${site.region}, serving Delhi and Delhi NCR.`,
  url: site.url,
  telephone: site.phone.tel,
  image: `${site.url}/opengraph-image`,
  address: { "@type": "PostalAddress", addressLocality: site.locality, addressRegion: site.region, addressCountry: site.country },
  areaServed: [...areas, "Delhi NCR"].map((name) => ({ "@type": "Place", name })),
});

export const faqSchema = (faqs: readonly Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${site.url}${t.path === "/" ? "" : t.path}` })),
});
