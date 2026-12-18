"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { enquiryMessage, postEnquiry, validate, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { areas, propertyTypes, site, wa } from "@/lib/site";

const empty: Enquiry = { name: "", phone: "", property: "", service: "", location: "", budget: "", details: "" };
const order = ["name", "phone", "property", "service", "location", "budget", "details"] as const;

export function EnquiryForm({ services }: { services: { slug: string; name: string }[] }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  // /contact?service=modular-kitchen-design preselects the service
  useEffect(() => {
    const s = services.find((x) => x.slug === new URLSearchParams(location.search).get("service"));
    if (s) setValues((v) => ({ ...v, service: s.name }));
  }, [services]);
  useEffect(() => { if (!sentTo || !thanks.current) return; thanks.current.focus({ preventScroll: true }); thanks.current.scrollIntoView({ block: "start" }); }, [sentTo]);

  const change = (k: keyof Enquiry, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (errors[k]) setErrors({ ...errors, [k]: validate(next)[k] });
  };
  const blur = (k: keyof Enquiry) => { if (values[k]) setErrors((e) => ({ ...e, [k]: validate(values)[k] })); };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    const url = wa(enquiryMessage(values));
    window.open(url, "_blank", "noopener,noreferrer"); // must run straight from the click, or browsers block it
    postEnquiry(values);
    setSentTo(url);
  };

  if (sentTo) {
    return (
      <div className="border-t border-ink/20 pt-12">
        <h2 ref={thanks} tabIndex={-1} className="scroll-mt-40 text-display outline-none">Thank you, <em>{values.name.trim().split(/\s+/)[0]}.</em></h2>
        <p className="lede mt-7">Your details are ready in WhatsApp. Press send there and they&rsquo;ll reach us. If WhatsApp didn&rsquo;t open, use the button below or call <span className="whitespace-nowrap">{site.phone.display}</span>.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={sentTo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[3.5rem] items-center gap-3 rounded-[2px] bg-ink px-7 font-medium text-bone transition-colors duration-500 hover:bg-bronze-deep">Open WhatsApp again <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /></a>
          <button type="button" onClick={() => setSentTo(null)} className="draw py-2">Edit my details</button>
        </div>
      </div>
    );
  }

  const bind = (k: keyof Enquiry) => ({
    id: `f-${k}`, name: k, value: values[k], className: "field",
    onChange: (e: { target: { value: string } }) => change(k, e.target.value), onBlur: () => blur(k),
    "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });
  const row = (k: keyof Enquiry, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? "md:col-span-2" : ""}>
      <label htmlFor={`f-${k}`} className="text-sm text-ink/80">{label}{k === "budget" && " (optional)"}</label>
      {control}
      {errors[k] && <p id={`e-${k}`} className="mt-2 text-sm text-[#9b3322]">{errors[k]}</p>}
    </div>
  );
  const options = (list: readonly string[]) => <><option value="" disabled>Choose one</option>{list.map((o) => <option key={o}>{o}</option>)}</>;

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-10 gap-y-9 md:grid-cols-2">
      {row("name", "Full name", <input {...bind("name")} type="text" autoComplete="name" aria-required="true" />)}
      {row("phone", "Mobile number", <input {...bind("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" aria-required="true" />)}
      {row("property", "Property type", <select {...bind("property")} aria-required="true">{options(propertyTypes)}</select>)}
      {row("service", "Service", <select {...bind("service")} aria-required="true">{options([...services.map((s) => s.name), "Not sure yet"])}</select>)}
      {row("location", "Location", <select {...bind("location")} aria-required="true">{options([...areas, "Other"])}</select>)}
      {row("budget", "Budget range", <input {...bind("budget")} type="text" placeholder="Whatever you have in mind" />)}
      {row("details", "Project details", <textarea {...bind("details")} rows={4} placeholder="Rooms, size, timing, what you'd like to change" aria-required="true" />, true)}
      <div className="md:col-span-2">
        <button type="submit" className="inline-flex min-h-[3.75rem] w-full items-center justify-center gap-3 rounded-[2px] bg-ink px-8 font-medium text-bone transition-colors duration-500 hover:bg-bronze-deep sm:w-auto">Send enquiry on WhatsApp <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /></button>
        <p className="mt-4 text-sm text-ink/75">This opens WhatsApp with your details filled in. Nothing is sent until you press send.</p>
      </div>
    </form>
  );
}
