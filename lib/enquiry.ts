import { site } from "./site";

export type Enquiry = { name: string; phone: string; property: string; service: string; location: string; budget: string; details: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** "+91 98765 43210", "098765 43210" and "9876543210" all become "9876543210". */
export const normalisePhone = (raw: string) => {
  const d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
};

export function validate(v: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!v.phone.trim()) e.phone = "Enter your mobile number.";
  else if (!/^[6-9]\d{9}$/.test(normalisePhone(v.phone))) e.phone = "Enter a 10-digit Indian mobile number, starting with 6, 7, 8 or 9.";
  if (!v.property) e.property = "Choose a property type.";
  if (!v.service) e.service = "Choose a service.";
  if (!v.location) e.location = "Choose your location.";
  if (v.details.trim().length < 10) e.details = "Tell us a little about the project, in a sentence or two.";
  return e;
}

export function enquiryMessage(v: Enquiry) {
  return [
    `Hello ${site.name}, I'd like to book a free design consultation.`,
    "",
    `Name: ${v.name.trim()}`,
    `Phone: +91 ${normalisePhone(v.phone)}`,
    `Property: ${v.property}`,
    `Service: ${v.service}`,
    `Location: ${v.location}`,
    ...(v.budget.trim() ? [`Budget: ${v.budget.trim()}`] : []),
    "",
    `Details: ${v.details.trim()}`,
  ].join("\n");
}

/**
 * Optional copy of each enquiry to your own backend.
 * 1. Create app/api/enquiry/route.ts with a POST handler (email, CRM, sheet…).
 * 2. Set NEXT_PUBLIC_ENQUIRY_ENDPOINT=/api/enquiry
 * WhatsApp still opens either way, and a failed request never blocks the visitor.
 */
export function postEnquiry(v: Enquiry) {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
  if (!endpoint) return;
  fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, phone: normalisePhone(v.phone) }), keepalive: true }).catch(() => {});
}
