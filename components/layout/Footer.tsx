import { TransitionLink } from "@/components/motion/PageTransition";
import { messages, nav, services, site, wa } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-oak pb-28 pt-20 text-bone md:pt-28 lg:pb-10">
      <div className="wrap">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl font-light leading-tight md:text-5xl">{site.name}</p>
            <p className="mt-5 max-w-xs text-bone/70">Interior design studio. {site.base}, {site.serving.toLowerCase().replace("delhi & ncr", "Delhi & NCR")}.</p>
            {/* Add a street address, email or social links here once they are supplied (see lib/site.ts). */}
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <ul className="space-y-1">
              {nav.map((n) => <li key={n.href}><TransitionLink href={n.href} className="draw inline-block py-1.5 text-bone/85">{n.label}</TransitionLink></li>)}
            </ul>
          </nav>
          <nav aria-label="Services" className="md:col-span-3">
            <ul className="space-y-1">
              {services.map((s) => <li key={s.slug}><TransitionLink href={`/services/${s.slug}`} className="draw inline-block py-1.5 text-bone/85">{s.name}</TransitionLink></li>)}
            </ul>
          </nav>
          <div className="space-y-1 md:col-span-2">
            <a href={`tel:${site.phone.tel}`} className="draw inline-block py-1.5 text-bone/85">{site.phone.display}</a><br />
            <a href={wa(messages.general)} target="_blank" rel="noopener noreferrer" className="draw inline-block py-1.5 text-bone/85">WhatsApp</a>
          </div>
        </div>
        <p className="mt-20 border-t border-bone/15 pt-7 text-sm text-bone/70">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
