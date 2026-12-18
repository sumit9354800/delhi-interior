import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ContactDock } from "@/components/layout/ContactDock";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Preloader, introScript } from "@/components/layout/Preloader";
import { Cursor } from "@/components/motion/Cursor";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { PageTransition } from "@/components/motion/PageTransition";
import { JsonLd } from "@/components/ui/JsonLd";
import { businessSchema } from "@/lib/seo";
import { monogram, site } from "@/lib/site";

// Files come from the @fontsource packages; next/font preloads them and matches fallback metrics.
const serif = localFont({
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  src: [
    { path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-300-italic.woff2", weight: "300", style: "italic" },
  ],
});
const sans = localFont({
  variable: "--font-sans",
  display: "swap",
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#1A1613", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Preloader />
        <a href="#main" className="fixed left-4 top-4 z-[110] -translate-y-24 bg-ink px-6 py-4 text-bone transition-transform focus:translate-y-0">Skip to content</a>
        <PageTransition mark={monogram}>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <ContactDock />
        </PageTransition>
        <MotionRoot />
        <Cursor />
        <div className="grain" aria-hidden="true" />
        <JsonLd data={businessSchema()} />
      </body>
    </html>
  );
}
