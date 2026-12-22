"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { plans, site, type Plan } from "@/config/site";
import { selectInterest } from "@/lib/interest";
import { whatsappLink } from "@/lib/whatsapp";
import { activePaymentUrl } from "@/lib/business";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./ui/SectionLabel";

const fmt = new Intl.NumberFormat("en-IN");

/** "3 months" → ["3", "months"]; anything else is shown whole. */
function splitDuration(duration: string): [string, string] {
  const m = duration.trim().match(/^(\d+)\s+(.+)$/);
  return m ? [m[1], m[2]] : [duration, ""];
}

/**
 * Phone card (below 768px): the whole card is one link. Without a price it asks for the price on
 * WhatsApp with the plan filled in; with a price it shows it and says "Join" (payment page if set).
 */
function PlanCard({ plan }: { plan: Plan }) {
  const priced = plan.price !== null;
  const payUrl = activePaymentUrl(plan);
  const [count, unit] = splitDuration(plan.duration);
  const wa = whatsappLink(
    priced
      ? `Hi, I'd like to join the ${plan.name} membership (${plan.duration}) at ${site.name}.`
      : `Hi, what is the current price of the ${plan.name} membership (${plan.duration}) at ${site.name}?`,
  );
  const external = (priced && payUrl) || wa;
  const action = priced ? "Join" : "Ask for price";
  const rec = Boolean(plan.recommended);
  const className = cn(
    "flex items-center gap-5 border px-5 transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
    rec ? "border-white bg-white py-7 text-ink" : "border-white/25 bg-ink py-5 text-white",
  );
  const body = (
    <>
      <span className="flex w-[4.75rem] shrink-0 flex-col">
        <span className="font-display text-[4.5rem] font-extrabold leading-[0.8]">{count}</span>
        {unit && <span className={cn("label mt-2", rec ? "text-ink/70" : "text-white/70")}>{unit}</span>}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        {rec && <span className="label mb-1.5 text-ink">Recommended</span>}
        <span className="font-display text-[1.65rem] font-extrabold uppercase leading-none">{plan.name}</span>
        <span className={cn("mt-1.5 text-sm leading-snug", rec ? "text-ink/75" : "text-mute")}>{plan.shortLine}</span>
        {priced && (
          <span className="mt-2 font-display text-2xl font-extrabold leading-none">
            {site.currencySymbol}
            {fmt.format(plan.price as number)}
          </span>
        )}
        <span className="label mt-3 flex items-center gap-2 text-current">
          {action}
          <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={2.25} />
        </span>
      </span>
    </>
  );
  // onTouchStart lets iOS Safari apply the :active press effect.
  return external ? (
    <a data-plan-card href={external} target="_blank" rel="noopener noreferrer" onTouchStart={() => {}} className={className}>
      {body}
      <span className="sr-only">{payUrl && priced ? " (opens secure payment page in a new tab)" : " (opens WhatsApp in a new tab)"}</span>
    </a>
  ) : (
    <Link data-plan-card href="/#contact" onClick={() => selectInterest(`${plan.name} membership`)} onTouchStart={() => {}} className={className}>
      {body}
    </Link>
  );
}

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

        {/* Phones: three cards, each one link */}
        <div className="md:hidden">
          <ol data-mobile className="flex flex-col gap-3" aria-label="Membership plans">
            {plans.map((plan) => (
              <li key={plan.id}>
                <PlanCard plan={plan} />
              </li>
            ))}
          </ol>
          <p data-plan-note className="mt-5 text-sm text-mute">
            Every plan includes full gym floor access.
          </p>
        </div>

        <ol className="grid border-t border-white/15 max-md:hidden md:grid-cols-3 lg:col-span-8" aria-label="Membership plans">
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
