"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { enquirySchema, enquiryToText, interestOptions, type Enquiry, type EnquiryField } from "@/lib/enquiry";
import { INTEREST_EVENT } from "@/lib/interest";
import { hasWhatsApp, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";
import { site } from "@/config/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "whatsapp"; link: string }
  | { kind: "error"; message: string };

const empty: Enquiry = { name: "", phone: "", email: "", interest: "General enquiry", message: "", company: "" };

type Errors = Partial<Record<EnquiryField, string>>;

function validate(values: Enquiry): Errors {
  const result = enquirySchema.safeParse(values);
  if (result.success) return {};
  const errors: Errors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as EnquiryField;
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

/**
 * With a webhook (ENQUIRY_WEBHOOK_URL), enquiries are posted to /api/enquiry.
 * Without one, the form becomes "Send on WhatsApp": it validates, then opens
 * WhatsApp with the details filled in. It never says "sent", because the
 * visitor still has to press send in WhatsApp.
 */
export function EnquiryForm({ hasWebhook }: { hasWebhook: boolean }) {
  const whatsappOnly = !hasWebhook && hasWhatsApp;
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  // Program and membership buttons elsewhere on the page preselect "Interested in".
  useEffect(() => {
    const onInterest = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if ((interestOptions as readonly string[]).includes(value)) {
        setValues((v) => ({ ...v, interest: value }));
      }
    };
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  const set = (field: EnquiryField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };

  const blur = (field: EnquiryField) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, interest: true, message: true });
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (whatsappOnly) {
      // Opened straight from the click, so pop-up blockers allow it.
      const link = whatsappLink(enquiryToText(values))!;
      setStatus({ kind: "whatsapp", link });
      window.open(link, "_blank", "noopener,noreferrer");
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };

      if (res.ok && data.ok) {
        setStatus({ kind: "sent" });
        setValues(empty);
        setTouched({});
        return;
      }

      // No form inbox configured (or delivery failed): hand over to WhatsApp if available.
      if ((data.code === "not_configured" || data.code === "delivery_failed") && hasWhatsApp) {
        const link = whatsappLink(enquiryToText(values))!;
        setStatus({ kind: "whatsapp", link });
        window.open(link, "_blank", "noopener,noreferrer");
        return;
      }

      setStatus({
        kind: "error",
        message:
          data.code === "invalid"
            ? "Some details need fixing. Check the highlighted fields and send again."
            : site.contact.phone
              ? `Your enquiry couldn't be sent from the website right now. Please call ${site.contact.phone}, or try again in a few minutes.`
              : "Your enquiry couldn't be sent from the website right now. Please try again in a few minutes.",
      });
    } catch {
      setStatus({ kind: "error", message: "No connection. Check your internet and send again." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="mt-10 border-t-2 border-white pt-6">
        <p className="font-display text-3xl font-extrabold uppercase">Enquiry sent</p>
        <p className="mt-3 text-mute">Thanks — we&apos;ve got your details and will be in touch soon.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn btn-quiet mt-6 min-h-0">
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldProps = (field: EnquiryField) => ({
    id: `enquiry-${field}`,
    name: field,
    value: values[field] ?? "",
    onChange: set(field),
    onBlur: blur(field),
    "aria-invalid": touched[field] && errors[field] ? true : undefined,
    "aria-describedby": touched[field] && errors[field] ? `enquiry-${field}-error` : undefined,
  });

  const ErrorText = ({ field }: { field: EnquiryField }) =>
    touched[field] && errors[field] ? (
      <p id={`enquiry-${field}-error`} className="mt-2 text-sm text-[#ff8a7a]">
        {errors[field]}
      </p>
    ) : null;

  const Label = ({ field, children, optional }: { field: EnquiryField; children: string; optional?: boolean }) => (
    <label htmlFor={`enquiry-${field}`} className="label flex justify-between text-white/70">
      {children}
      {optional && <span className="normal-case tracking-normal text-dim">Optional</span>}
    </label>
  );

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-10 space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <Label field="name">Your name</Label>
          <input {...fieldProps("name")} type="text" autoComplete="name" className="field" required />
          <ErrorText field="name" />
        </div>
        <div>
          <Label field="phone">Phone</Label>
          <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" className="field" required />
          <ErrorText field="phone" />
        </div>
      </div>

      <div>
        <Label field="email" optional>
          Email
        </Label>
        <input {...fieldProps("email")} type="email" autoComplete="email" className="field" />
        <ErrorText field="email" />
      </div>

      <div>
        <Label field="interest">Interested in</Label>
        {/* Native select (keeps the phone's own picker) with a clear down arrow on top. */}
        <div className="relative">
          <select {...fieldProps("interest")} className="field appearance-none pr-8">
            {interestOptions.map((o) => (
              <option key={o} value={o} className="bg-coal">
                {o}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            strokeWidth={1.75}
            className="pointer-events-none absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-white"
          />
        </div>
        <ErrorText field="interest" />
      </div>

      <div>
        <Label field="message" optional>
          Message
        </Label>
        <textarea
          {...fieldProps("message")}
          aria-describedby={
            [touched.message && errors.message ? "enquiry-message-error" : "", "enquiry-message-hint"].filter(Boolean).join(" ")
          }
          rows={4}
          className="field resize-y"
        />
        <p id="enquiry-message-hint" className="mt-2 text-xs text-dim">
          Your goals, experience, or the best time to call you.
        </p>
        <ErrorText field="message" />
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-company">Company</label>
        <input id="enquiry-company" name="company" tabIndex={-1} autoComplete="off" value={values.company ?? ""} onChange={set("company")} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status.kind === "sending"} className={cn("btn btn-primary", status.kind === "sending" && "opacity-70")}>
          {whatsappOnly ? (
            <>
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Send on WhatsApp
            </>
          ) : status.kind === "sending" ? (
            "Sending…"
          ) : (
            "Send enquiry"
          )}
        </button>
        <p className="text-xs text-dim">We only use your details to reply to this enquiry.</p>
      </div>

      <div aria-live="polite">
        {status.kind === "whatsapp" && (
          <p className="border-l-2 border-white pl-4 text-sm text-white/85">
            Your enquiry is ready in WhatsApp — press send there to reach us.{" "}
            <a href={status.link} target="_blank" rel="noopener noreferrer" className="underline decoration-white underline-offset-4">
              Open WhatsApp again
            </a>
          </p>
        )}
        {status.kind === "error" && <p className="border-l-2 border-[#ff6b5a] pl-4 text-sm text-[#ffb3a8]">{status.message}</p>}
      </div>
    </form>
  );
}
