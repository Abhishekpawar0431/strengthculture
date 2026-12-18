import { site } from "@/config/site";

export const hasWhatsApp = site.whatsapp.number.length >= 8;

/** Returns a wa.me link with a prefilled message, or null if no number is configured. */
export function whatsappLink(message: string = site.whatsapp.greeting): string | null {
  if (!hasWhatsApp) return null;
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
