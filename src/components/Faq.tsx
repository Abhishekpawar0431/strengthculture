"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "@/config/content";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./ui/SectionLabel";

/** "Ask on WhatsApp" with the question prefilled, or the contact form when WhatsApp isn't set up. */
function AskGymLink({ question }: { question: string }) {
  const wa = whatsappLink(`Hi, I have a question about The Strength Culture: ${question}`);
  const className = "text-white underline decoration-white underline-offset-4";
  return (
    <>
      {" "}
      {wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={className}>
          Ask on WhatsApp
        </a>
      ) : (
        <Link href="/#contact" className={className}>
          Send us a message
        </Link>
      )}
    </>
  );
}

export function Faq() {
  const [open, setOpen] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const baseId = useId();
  const wa = whatsappLink("Hi, I have a question about The Strength Culture.");

  return (
    <section aria-labelledby="faq-title" className="border-t border-rule bg-ink py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <SectionLabel>FAQ</SectionLabel>
            <h2 id="faq-title" className="display h-md mt-7 max-w-[11ch]">
              Questions before your first session
            </h2>
            <p className="mt-6 max-w-[34ch] text-mute">
              Can&apos;t find your answer?{" "}
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white underline-offset-4">
                  Ask us on WhatsApp
                </a>
              ) : (
                <Link href="/#contact" className="text-white underline decoration-white underline-offset-4">
                  Send us a message
                </Link>
              )}
              .
            </p>
          </div>
        </div>

        <div className="space-y-14 lg:col-span-7 lg:col-start-6">
          {faq.map((group) => (
            <div key={group.group}>
              <h3 className="label mb-2 text-white/60">{group.group}</h3>
              <ul className="border-t border-rule">
                {group.items.map((item) => {
                  const key = `${group.group}-${item.q}`;
                  const isOpen = open === key;
                  const panelId = `${baseId}-${key.replace(/\W+/g, "-")}`;
                  return (
                    <li key={key} className="border-b border-rule">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : key)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.08rem] font-medium text-white transition-colors hover:text-white/70"
                      >
                        {item.q}
                        <Plus
                          aria-hidden
                          strokeWidth={1.5}
                          className={cn("h-5 w-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45 text-white")}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-[62ch] pb-6 pr-10 leading-relaxed text-mute">
                              {item.a}
                              {item.askGym && <AskGymLink question={item.q} />}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
