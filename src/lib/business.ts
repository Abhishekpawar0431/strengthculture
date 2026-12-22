import { plans, site, testimonials, trainers, type OpeningHours, type Plan, type Weekday } from "@/config/site";

/**
 * Values derived from src/config/site.ts: display text, completeness checks
 * and search-engine data. Malformed values (a 5-digit PIN, "6pm" instead of
 * "18:00", an http:// payment link) stop the build with a clear message rather
 * than going live wrong.
 */

function configError(message: string): never {
  throw new Error(`[site config] ${message} — fix it in src/config/site.ts`);
}

/* ── Address ─────────────────────────────────────────────────────────────── */

const a = site.contact.address;
const pin = a.pinCode.replace(/\s/g, "");
if (pin && !/^\d{6}$/.test(pin)) configError(`PIN code "${a.pinCode}" must be 6 digits`);

/** Street, city, state and PIN are all filled in (area is optional but recommended). */
export const addressIsComplete = Boolean(a.street && a.city && a.state && pin);

/** Address as display lines. Missing parts show as hints while the address is incomplete. */
export const addressLines: string[] = addressIsComplete
  ? [a.street, [a.area, a.city].filter(Boolean).join(", "), `${a.state} ${pin}`]
  : [
      a.street || "Street address",
      [a.area || "Area", a.city || "City"].join(", "),
      `${a.state || "State"} ${pin || "PIN code"}`,
    ];

/** "Area, City" (or just "City") for page titles and descriptions. Empty until the city is filled in. */
export const localityLabel = a.city ? [a.area, a.city].filter(Boolean).join(", ") : "";

/* ── Coordinates ─────────────────────────────────────────────────────────── */

const { latitude, longitude } = site.contact.geo;
if ((latitude === null) !== (longitude === null)) configError("geo needs both latitude and longitude, or neither");
if (latitude !== null && (latitude < -90 || latitude > 90)) configError(`latitude ${latitude} is out of range`);
if (longitude !== null && (longitude < -180 || longitude > 180)) configError(`longitude ${longitude} is out of range`);

export const geo = latitude !== null && longitude !== null ? { latitude, longitude } : null;

/* ── Opening hours ───────────────────────────────────────────────────────── */

const WEEK: Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Accepts "6:00", "06:00", "21:30" or "24:00"; returns "HH:MM", or null when empty. */
function parseTime(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(v);
  if (!m || Number(m[1]) > 24 || Number(m[2]) > 59 || (m[1] === "24" && m[2] !== "00")) {
    configError(`opening time "${value}" must be 24-hour HH:MM, e.g. "06:00" or "21:30"`);
  }
  return `${m[1].padStart(2, "0")}:${m[2]}`;
}

/** "05:30" → "5:30 AM", "23:00" → "11:00 PM". */
export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 && h < 24 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** ["Monday" … "Saturday"] → "Monday to Saturday"; ["Saturday", "Sunday"] → "Saturday and Sunday". */
function formatDays(days: Weekday[]) {
  const idx = [...new Set(days)].map((d) => WEEK.indexOf(d)).sort((x, y) => x - y);
  const names = idx.map((i) => WEEK[i]);
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (names.length >= 3 && consecutive) return `${names[0]} to ${names[names.length - 1]}`;
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return names.join(", ");
}

const parsedHours = site.contact.hours.map((row: OpeningHours) => ({
  days: row.days,
  slots: row.slots.map((s) => ({ opens: parseTime(s.opens), closes: parseTime(s.closes) })),
}));

/** Every row is either closed (no slots) or has an opening and closing time for every slot. */
export const hoursAreComplete =
  parsedHours.length > 0 && parsedHours.every((row) => row.slots.every((s) => s.opens && s.closes));

export const hoursRows = parsedHours.map((row) => ({
  days: formatDays(row.days),
  time:
    row.slots.length === 0
      ? "Closed"
      : row.slots.every((s) => s.opens && s.closes)
        ? row.slots.map((s) => `${formatTime(s.opens!)} – ${formatTime(s.closes!)}`).join(", ")
        : "Opening – closing time",
}));

/** One entry per day and time slot, for the "Open now" status. Null until every time is filled in. */
export const weeklySchedule: { day: Weekday; opens: string; closes: string }[] | null = hoursAreComplete
  ? parsedHours.flatMap((row) => row.days.flatMap((day) => row.slots.map((s) => ({ day, opens: s.opens!, closes: s.closes! }))))
  : null;

/** schema.org OpeningHoursSpecification entries, or null until every time is filled in. */
export const openingHoursSpecification = hoursAreComplete
  ? parsedHours.flatMap((row) =>
      row.slots.map((s) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: row.days,
        opens: s.opens,
        closes: s.closes,
      })),
    )
  : null;

/* ── Prices and payments ─────────────────────────────────────────────────── */

for (const p of plans) {
  if (p.paymentUrl && !/^https:\/\/\S+$/.test(p.paymentUrl)) {
    configError(`paymentUrl for the ${p.name} plan must be a full https:// link`);
  }
}

const confirmedPrices = plans
  .filter((p) => !p.placeholder && p.price !== null)
  .map((p) => p.price as number);

const inr = new Intl.NumberFormat("en-IN");

/** e.g. "₹2,000 – ₹18,000", from confirmed plan prices only. Empty until at least one price is confirmed. */
export const priceRange = confirmedPrices.length
  ? Math.min(...confirmedPrices) === Math.max(...confirmedPrices)
    ? `${site.currencySymbol}${inr.format(confirmedPrices[0])}`
    : `${site.currencySymbol}${inr.format(Math.min(...confirmedPrices))} – ${site.currencySymbol}${inr.format(Math.max(...confirmedPrices))}`
  : "";

/** The plan's payment link, only once its price is confirmed. Otherwise null (button goes to the form). */
export function activePaymentUrl(plan: Plan): string | null {
  return plan.paymentUrl && !plan.placeholder && plan.price !== null ? plan.paymentUrl : null;
}

/* ── People ──────────────────────────────────────────────────────────────── */

/** Only confirmed coaches and member quotes are published; sections with none are hidden. */
export const publishedTrainers = trainers.filter((t) => !t.placeholder);
export const publishedTestimonials = testimonials.filter((t) => !t.placeholder);
