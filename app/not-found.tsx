import { Button } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[100svh] flex-col items-start justify-center py-40">
      <h1 className="max-w-[12ch] text-hero">This door leads <em>nowhere.</em></h1>
      <p className="lede mb-10 mt-8">The page has moved or never existed. The rest of the house is open.</p>
      <Button href="/">Back to the home page</Button>
    </section>
  );
}
