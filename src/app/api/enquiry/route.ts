import { NextResponse } from "next/server";
import { enquirySchema, enquiryToText } from "@/lib/enquiry";

export const runtime = "nodejs";
/** Google Apps Script can take a few seconds to wake up; leave room for it. */
export const maxDuration = 15;

/**
 * Receives contact-form enquiries and forwards them as JSON to ENQUIRY_WEBHOOK_URL:
 * a Google Apps Script web app that writes to a Google Sheet (see README), or any
 * other webhook (Zapier, Make, a CRM). If no webhook is set, or delivery fails,
 * the form falls back to WhatsApp in the browser.
 */
function webhookUrl(): URL | null {
  const raw = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol === "https:") return url;
  } catch {
    /* fall through */
  }
  console.error("[enquiry] ENQUIRY_WEBHOOK_URL must be a full https:// URL");
  return null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "invalid", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  // Bots fill the hidden field; accept silently and drop.
  if (parsed.data.company) return NextResponse.json({ ok: true, delivered: true });

  const webhook = webhookUrl();
  if (!webhook) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  // Everything except the honeypot field goes to the webhook.
  const enquiry = { ...parsed.data };
  delete enquiry.company;
  const secret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();
  const isAppsScript = webhook.hostname === "script.google.com";

  try {
    // Apps Script answers with a redirect to the script's output; fetch follows it.
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...enquiry,
        text: enquiryToText(parsed.data),
        submittedAt: new Date().toISOString(),
        source: "website",
        ...(secret ? { secret } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);

    // Apps Script returns 200 even when the script fails, so check what it says.
    if (isAppsScript) {
      const reply = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!reply?.ok) throw new Error(`Apps Script did not confirm the enquiry: ${reply?.error ?? "unreadable reply"}`);
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }
}
