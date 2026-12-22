/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE STRENGTH CULTURE — business configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every gym-specific fact on the website comes from this file.
 *  Nothing here has been invented: anything marked `placeholder: true`, or left
 *  as an empty string / null, must be confirmed by the gym before launch.
 *
 *  Empty string / null → the item is hidden, or shown with a "Placeholder" tag.
 *  placeholder: true   → the item is shown with a visible "Placeholder" tag.
 *
 *  The README's "Setup checklist" walks through every value in this file.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

/** Times are 24-hour "HH:MM", e.g. "06:00" or "21:30". */
export type TimeSlot = { opens: string; closes: string };

export type OpeningHours = {
  days: Weekday[];
  /** One slot for a single shift, two for a morning and an evening shift. Empty array = closed. */
  slots: TimeSlot[];
};

type SiteConfig = {
  name: string;
  wordmark: readonly [string, string];
  url: string;
  description: string;
  keywords: string[];
  locale: string;
  currencySymbol: string;
  contact: {
    address: {
      street: string;
      area: string;
      city: string;
      state: string;
      pinCode: string;
      country: "IN";
    };
    geo: { latitude: number | null; longitude: number | null };
    phone: string;
    email: string;
    hours: OpeningHours[];
    mapEmbedUrl: string;
    directionsUrl: string;
  };
  whatsapp: { number: string; greeting: string };
  social: { label: string; href: string }[];
  established: string;
  demoMode: boolean;
  showPhotos: boolean;
  showLogo: boolean;
};

/** Live site URL: NEXT_PUBLIC_SITE_URL, else the Vercel production domain, else localhost. */
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

export const site: SiteConfig = {
  name: "The Strength Culture",
  /** Two-line wordmark used in the header and footer. */
  wordmark: ["The Strength", "Culture"] as const,
  url: siteUrl(),
  description:
    "The Strength Culture is a strength training gym with coached programs, personal training and flexible memberships. Train with structure, in a room that takes the work seriously.",
  keywords: [
    "strength training gym",
    "personal training",
    "weight training",
    "muscle building",
    "functional training",
    "gym membership",
  ],
  locale: "en_IN",
  currencySymbol: "₹",

  contact: {
    /**
     * Postal address. `area` is the locality or neighbourhood (e.g. the part of
     * the city people search for). City and area are also added to the page
     * title and description for local search.
     */
    address: {
      street: "Plot No. 5, Opposite Kamla Palace, Link Road",
      area: "Talab Tillo",
      city: "Jammu",
      state: "Jammu and Kashmir",
      pinCode: "180002",
      country: "IN",
    },
    /** Google Maps → right-click the gym's pin → click the coordinates to copy them. */
    geo: { latitude: 32.7397934, longitude: 74.8324131 },
    /** Phone as it should be displayed. The tap-to-call link (tel:+919596887888) is built from it. */
    phone: "+91 95968 87888",
    /** Empty hides email everywhere on the site. */
    email: "",
    /** Use 24-hour times. Leave opens/closes empty until the gym confirms them. */
    hours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        slots: [{ opens: "05:30", closes: "23:00" }],
      },
      { days: ["Sunday"], slots: [{ opens: "06:30", closes: "16:00" }] },
    ],
    /**
     * URL shown in the map iframe: either Google Maps → Share → Embed a map →
     * the src="…" URL (https://www.google.com/maps/embed?pb=…), or a
     * https://www.google.com/maps?q=LAT,LNG&z=16&output=embed link.
     */
    mapEmbedUrl: "https://www.google.com/maps?q=32.7397934,74.8324131&z=16&output=embed",
    /** Opens Google Maps directions to the gym. Used for the "Get directions" button. */
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=32.7397934,74.8324131",
  },

  whatsapp: {
    /** Digits only, with country code, e.g. 919876543210. Empty hides WhatsApp buttons. */
    number: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
    greeting: "Hi, I'd like to know more about training at The Strength Culture.",
  },

  /** Leave href empty to hide a network. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/thestrengthculture_/" },
    { label: "Facebook", href: "" },
    { label: "YouTube", href: "" },
  ],

  /** Founding year shown in the footer. Empty hides it. Leave empty until the owner confirms it (OWNER-QUESTIONS.md). */
  established: "",

  /**
   * Logo symbol (public/brand/logo-symbol.png, cut from public/brand/logo-source.jpg) beside the
   * text in the header and footer. Set to false to go back to the text-only logo.
   * Also switches the favicon, Apple touch icon and manifest icons (public/icons/*.v2.png) back to the
   * original text-logo icon (public/icon-text.svg).
   */
  showLogo: true,

  /**
   * Concept / pitch mode. While true, the footer says "Concept website, not the
   * official site." and search engines are told not to index the site.
   * Set to false only once the gym has approved the site as its official one.
   */
  demoMode: true,

  /**
   * Photo layouts. false = a type-only design with no images anywhere: the hero
   * uses a drawn barbell plate, sections use text layouts and the gallery is
   * hidden. Set to true once real photos are in /public/images to bring back the
   * photo layouts (hero image, About images, program photos, the "Why choose us"
   * band, gallery and trainer photos).
   */
  showPhotos: false,
};

/* ── Membership ─────────────────────────────────────────────────────────────
 * Prices are not confirmed yet: while `price` is null the card shows "Ask for
 * current price". Set `price` to a number (e.g. 2499) and `placeholder: false`
 * once the gym confirms pricing.
 *
 * Online payments (optional, off by default): paste a Razorpay link into
 * `paymentUrl` and "Get membership" opens it in a new tab. It only switches on
 * once the plan's price is confirmed (price set and placeholder: false), so a
 * visitor never pays against a placeholder price. Leave it empty to keep the
 * button going to the enquiry form.
 */
export type Plan = {
  id: "monthly" | "quarterly" | "annual";
  name: string;
  /** Shown under the price, e.g. "per month". */
  term: string;
  /** Shown instead while the price is not set, e.g. "1 month". Phone cards show the number large. */
  duration: string;
  /** One short line for the phone cards. */
  shortLine: string;
  price: number | null;
  note: string;
  includes: string[];
  recommended?: boolean;
  placeholder: boolean;
  /** Razorpay Payment Page / Payment Link URL (https://…). Empty = no online payment. */
  paymentUrl: string;
};

export const plans: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    term: "per month",
    duration: "1 month",
    shortLine: "A simple way to start.",
    price: null,
    note: "For getting started, or training around a changing schedule.",
    includes: ["Full gym floor access"],
    placeholder: true,
    paymentUrl: "",
  },
  {
    id: "quarterly",
    name: "Quarterly",
    term: "for 3 months",
    duration: "3 months",
    shortLine: "Time for a full training block.",
    price: null,
    note: "Long enough to follow a full training block and see it through.",
    includes: ["Full gym floor access"],
    recommended: true,
    placeholder: true,
    paymentUrl: "",
  },
  {
    id: "annual",
    name: "Annual",
    term: "for 12 months",
    duration: "12 months",
    shortLine: "For members who train all year.",
    price: null,
    note: "For members who already know this is part of their week.",
    includes: ["Full gym floor access"],
    placeholder: true,
    paymentUrl: "",
  },
];

/* ── Trainers ───────────────────────────────────────────────────────────────
 * Only entries with `placeholder: false` are shown. While none are, the whole
 * Trainers section and its menu link are hidden. The entries below are
 * templates: fill one in with a real coach, replace its photo
 * (/public/images/trainer-1.jpg and so on) and set `placeholder: false`.
 */
export type Trainer = {
  name: string;
  role: string;
  focus: string[];
  bio: string;
  image: { src: string; alt: string };
  placeholder: boolean;
};

export const trainers: Trainer[] = [
  {
    name: "Trainer name",
    role: "Head coach",
    focus: ["Strength training", "Barbell technique"],
    bio: "Add a two-line bio: certifications, years coaching and the kind of member they work best with.",
    image: { src: "/images/trainer-1.jpg", alt: "Photo of the head coach to be added" },
    placeholder: true,
  },
  {
    name: "Trainer name",
    role: "Strength and conditioning coach",
    focus: ["Muscle building", "Conditioning"],
    bio: "Add a two-line bio: certifications, years coaching and the kind of member they work best with.",
    image: { src: "/images/trainer-2.jpg", alt: "Photo of the strength and conditioning coach to be added" },
    placeholder: true,
  },
  {
    name: "Trainer name",
    role: "Personal trainer",
    focus: ["Weight loss", "Beginners"],
    bio: "Add a two-line bio: certifications, years coaching and the kind of member they work best with.",
    image: { src: "/images/trainer-3.jpg", alt: "Photo of the personal trainer to be added" },
    placeholder: true,
  },
];

/* ── Testimonials ───────────────────────────────────────────────────────────
 * Only publish real words from real members, with their permission. Do not
 * copy Google reviews. Only entries with `placeholder: false` are shown; while
 * none are, the Member stories section is hidden.
 */
export type Testimonial = { quote: string; name: string; detail: string; placeholder: boolean };

export const testimonials: Testimonial[] = [
  {
    quote: "A real member's words go here — in their own voice, shared with their permission.",
    name: "Member name",
    detail: "Member since — year",
    placeholder: true,
  },
  {
    quote: "A second member story. Short and specific reads best: what they came for, and what changed.",
    name: "Member name",
    detail: "Program they follow",
    placeholder: true,
  },
];

/* ── Photography ────────────────────────────────────────────────────────────
 * Every photo is a local file in /public/images. The files shipped with the
 * site are labelled placeholders: replace each one with a photo of the gym,
 * keeping the same file name, and update its `alt` to describe the new photo.
 * While demoMode is on, a line under the gallery says the photos are samples.
 * Sizes for each file are listed in the README. Use photos the gym supplies
 * and has the rights to; do not copy photos from Instagram or Google.
 */
export const images = {
  hero: {
    src: "/images/hero.jpg",
    alt: "Training floor at The Strength Culture",
  },
  aboutMain: {
    src: "/images/about-main.jpg",
    alt: "A member training at The Strength Culture",
  },
  aboutDetail: {
    src: "/images/about-detail.jpg",
    alt: "Close-up of equipment at The Strength Culture",
  },
  whyBand: {
    src: "/images/why-band.jpg",
    alt: "Equipment on the gym floor at The Strength Culture",
  },
  gallery: [
    { src: "/images/gallery-1.jpg", alt: "Free weights area", caption: "Free weights" },
    { src: "/images/gallery-2.jpg", alt: "Dumbbell rack", caption: "Dumbbell rack" },
    { src: "/images/gallery-3.jpg", alt: "Lifting platform", caption: "Lifting platform" },
    { src: "/images/gallery-4.jpg", alt: "Cardio area", caption: "Cardio deck" },
    { src: "/images/gallery-5.jpg", alt: "Conditioning area", caption: "Conditioning" },
  ],
} as const;
