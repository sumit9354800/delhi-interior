import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", "/services", ...services.map((s) => `/services/${s.slug}`), "/about", "/contact"];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : p === "/contact" || p.startsWith("/services") ? 0.8 : 0.6 }));
}
