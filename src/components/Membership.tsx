"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { plans, site } from "@/config/site";
import { selectInterest } from "@/lib/interest";
import { whatsappLink } from "@/lib/whatsapp";
import { activePaymentUrl } from "@/lib/business";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./ui/SectionLabel";

const fmt = new Intl.NumberFormat("en-IN");

export function Membership() {
  return (
    <section id="membership" aria-labelledby="membership-title" className="bg-coal py-24 md:py-36">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <SectionLabel>Membership</SectionLabel>
            <h2 id="membership-title" className="display mt-7 text-[clamp(2.75rem,4.4vw,4.5rem)]">
              Pick your commitment.
            </h2>
            <p className="mt-6 max-w-[38ch] text-mute">
              Every plan gets you the same floor, the same equipment and the same coaches.
            </p>
          </div>
        </div>

        <ol className="grid border-t border-white/15 md:grid-cols-3 lg:col-span-8" aria-label="Membership plans">
          {plans.map((plan, i) => {
            const wa = whatsappLink(`Hi, I'm interested in the ${plan.name} membership at ${site.name}.`);
            const askPrice = whatsappLink(
              `Hi, what is the current price of the ${plan.name} membership (${plan.duration}) at ${site.name}?`,
            );
            const payUrl = activePaymentUrl(plan);
            const ctaClass = cn("btn w-full", plan.recommended ? "btn-primary" : "btn-outline");
            return (
              <li
                key={plan.id}
                className={cn(
                  "relative flex flex-col border-b border-white/15 py-10 md:border-b-0 md:px-7 md:py-12",
                  i > 0 && "md:border-l",
                  i === 0 && "md:pl-0",
                  plan.recommended && "md:bg-ink/60",
                )}
              >
                {plan.recommended && <span aria-hidden className="absolute inset-x-0 -top-px h-[3px] bg-white md:inset-x-0" />}
                <p className={cn("label h-4", plan.recommended ? "text-white" : "text-transparent max-md:hidden")}>
                  {plan.recommended ? "Recommended" : "\u00a0"}
                </p>
                <h3 className="mt-3 font-display text-[1.9rem] font-extrabold uppercase leading-none">{plan.name}</h3>

                {plan.price === null ? (
                  // No price set yet: show the length only, never a made-up number.
                  <p className="mt-3 text-sm text-mute">{plan.duration}</p>
                ) : (
                  <>
                    <p className="mt-8 flex items-baseline gap-1 font-display font-extrabold leading-none">
                      <span className="font-sans text-[1.6rem] font-medium text-white/70">{site.currencySymbol}</span>
                      <span className="text-[clamp(3.5rem,6vw,4.75rem)]">{fmt.format(plan.price)}</span>
                    </p>
                    <p className="mt-2 text-sm text-mute">{plan.term}</p>
                  </>
                )}

                <p className="mt-6 text-[0.95rem] leading-relaxed text-white/80">{plan.note}</p>

                <ul className="mt-6 space-y-2.5 text-sm text-mute">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-white" strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 pt-10">
                  {plan.price === null ? (
                    // No price set: ask for it on WhatsApp with this plan filled in (or via the form without a number).
                    askPrice ? (
                      <a href={askPrice} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                        Ask for price
                        <span className="sr-only"> of the {plan.name} plan on WhatsApp (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link
                        href="/#contact"
                        onClick={() => selectInterest(`${plan.name} membership`)}
                        className={ctaClass}
                      >
                        Ask for price
                      </Link>
                    )
                  ) : payUrl ? (
                    // Online payment is on for this plan: open its Razorpay page.
                    <a href={payUrl} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                      Get membership
                      <span className="sr-only"> (opens secure payment page in a new tab)</span>
                    </a>
                  ) : (
                    <Link
                      href="/#contact"
                      onClick={() => selectInterest(`${plan.name} membership`)}
                      className={ctaClass}
                    >
                      Get membership
                    </Link>
                  )}
                  {plan.price !== null && wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center text-sm text-mute underline decoration-white/20 underline-offset-4 hover:text-white"
                    >
                      Or ask on WhatsApp
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
