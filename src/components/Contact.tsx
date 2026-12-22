import { MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";
import { addressIsComplete, addressLines, hoursAreComplete, hoursRows } from "@/lib/business";
import { SectionLabel } from "./ui/SectionLabel";
import { PlaceholderTag } from "./ui/Placeholder";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";
import { OpenStatus } from "./ui/OpenStatus";
import { EnquiryForm } from "./EnquiryForm";

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-rule pt-5">
      <h3 className="label text-white/60">{title}</h3>
      <div className="mt-3 text-[1.02rem] leading-relaxed">{children}</div>
    </div>
  );
}

function Missing({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex flex-wrap items-center gap-2 text-white/40">
      {children}
      <PlaceholderTag />
    </span>
  );
}

export function Contact() {
  const c = site.contact;
  const wa = whatsappLink();
  const tel = c.phone.replace(/[^\d+]/g, "");

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={cn("pb-24 pt-24 md:pb-32 md:pt-32", site.showPhotos ? "border-t border-rule bg-ink" : "bg-coal")}
    >
      <div className="shell">
        <SectionLabel>Contact</SectionLabel>
        <h2 id="contact-title" className="display h-xl mt-7 max-w-[11ch]">
          Start with a conversation.
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Details */}
          <div className="space-y-8 lg:col-span-5">
            <p className="max-w-[40ch] text-mute">
              Tell us what you&apos;re training for and we&apos;ll point you to the right program and plan. No pressure, no
              hard sell.
            </p>

            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Chat on WhatsApp
              </a>
            )}

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <InfoBlock title="Visit">
                {!addressIsComplete ? (
                  <Missing>
                    <span>{addressLines.join(", ")}</span>
                  </Missing>
                ) : (
                  <address className="not-italic">
                    {addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                )}
                {c.directionsUrl && (
                  <a
                    href={c.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline mt-4 min-h-[2.75rem] px-5"
                  >
                    <MapPin aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                    Get directions
                  </a>
                )}
              </InfoBlock>

              <InfoBlock title={c.email ? "Call or email" : "Call"}>
                {c.phone ? (
                  <>
                    {/* Phones: an outlined button like "Get directions". Larger screens: the plain link. */}
                    <a href={`tel:${tel}`} className="btn btn-outline min-h-[2.75rem] px-5 md:hidden">
                      <Phone aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                      {c.phone}
                    </a>
                    <a href={`tel:${tel}`} className="hidden hover:text-white/70 md:block">
                      {c.phone}
                    </a>
                  </>
                ) : (
                  <Missing>Phone number</Missing>
                )}
                {c.email && (
                  <a href={`mailto:${c.email}`} className="mt-1 block break-all text-mute hover:text-white">
                    {c.email}
                  </a>
                )}
              </InfoBlock>

              <InfoBlock title="Opening hours">
                <OpenStatus className="mb-3" />
                <dl className="space-y-3">
                  {hoursRows.map((h) => (
                    <div key={h.days}>
                      <dt>{h.days}</dt>
                      <dd className={hoursAreComplete ? "text-mute" : "text-white/40"}>{h.time}</dd>
                    </div>
                  ))}
                </dl>
                {!hoursAreComplete && <PlaceholderTag className="mt-3" />}
              </InfoBlock>
            </div>

            {/* Map */}
            {c.mapEmbedUrl ? (
              <div className="relative aspect-[16/10] overflow-hidden bg-coal">
                <iframe
                  src={c.mapEmbedUrl}
                  title={`Map showing the location of ${site.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale invert-[0.92] hue-rotate-180"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 border border-dashed border-white/15 bg-coal p-6 text-center">
                <MapPin aria-hidden className="h-6 w-6 text-white/40" strokeWidth={1.5} />
                <p className="max-w-[30ch] text-sm text-white/45">
                  The map appears here once a Google Maps embed link is added to the site config.
                </p>
                <PlaceholderTag>Map</PlaceholderTag>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className={cn("p-6 sm:p-10", site.showPhotos ? "bg-coal" : "bg-ink")}>
              <h3 className="font-display text-[2rem] font-extrabold uppercase leading-none">Send an enquiry</h3>
              <p className="mt-3 text-sm text-mute">Leave your details and we&apos;ll get back to you.</p>
              {/* Read at build time: after setting ENQUIRY_WEBHOOK_URL in Vercel, redeploy. */}
              <EnquiryForm hasWebhook={Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim())} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
