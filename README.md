# The Strength Culture — website

Marketing site for The Strength Culture gym. Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Contents

1. [Handover checklist](#handover-checklist)
1. [Run it](#run-it)
2. [Setup checklist](#setup-checklist)
3. [Photos the gym must supply](#photos-the-gym-must-supply)
4. [Enquiries to a Google Sheet](#enquiries-to-a-google-sheet)
5. [Online payments with Razorpay (optional)](#online-payments-with-razorpay-optional)
6. [Local SEO](#local-seo)
7. [Deploying to Vercel](#deploying-to-vercel)
8. [Structure and design notes](#structure-and-design-notes)

## Handover checklist

The site is currently a **concept demo** (`demoMode: true`). Before handing it over as the gym's official site:

- [ ] **WhatsApp number:** `NEXT_PUBLIC_WHATSAPP_NUMBER` is set to a demo number (`.env.local`). Replace it with the gym's number in `.env.local` and in Vercel → Settings → Environment Variables, **then redeploy**. The number is built into the pages, so it only changes after a new deploy.
- [ ] **Photos:** the site currently runs without photos (`showPhotos: false` in `src/config/site.ts`). That is a finished, type-only design: a drawn barbell plate in the hero, text layouts for About, Programs and "Why choose us", and no gallery. When the gym sends its photos, save them over the files in `public/images/` ([sizes below](#photos-the-gym-must-supply)), update the `alt` texts, set `showPhotos: true` and redeploy. That brings back the photo layouts and the gallery.
- [ ] **Logo:** Get the original logo file and the owner's written permission. The site currently uses a symbol cut from a small 150 × 150 px copy (`public/brand/logo-source.jpg` → `public/brand/logo-symbol.png`, shown in the header and the footer, and on black as the favicon (16, 32, 48 px), Apple touch icon (180 px) and manifest icons (192, 512 px) in `public/icons/`). The large icons show the symbol at its real size, which is small; with the original file, re-cut the symbol at a higher resolution, regenerate the icons under a new version in the file names (e.g. `.v3.png`) and update the links in `src/app/layout.tsx` and `src/app/manifest.ts`. Set `showLogo: false` in `src/config/site.ts` to go back to the text-only logo and the original favicon (`public/icon-text.svg`). The logo is not used in the hero or the share image (`public/og-image.jpg`) until there is a high-quality file.
- [ ] **Owner questions:** go through `OWNER-QUESTIONS.md` with the owner and update the copy to match the answers.
- [ ] **Prices, trainers, testimonials, email:** fill them in once the gym confirms them ([Setup checklist](#setup-checklist)).
- [ ] **Enquiries:** set up the Google Sheet and `ENQUIRY_WEBHOOK_URL` ([guide](#enquiries-to-a-google-sheet)), then redeploy.
- [ ] **Domain:** connect it and set `NEXT_PUBLIC_SITE_URL` ([guide](#deploying-to-vercel)).
- [ ] **Go live:** set `demoMode: false` in `src/config/site.ts` **only after the gym approves**, then redeploy. This removes the "Concept website" and "Sample photos" lines and allows search engines to index the site.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Node 18.18 or newer.

---

## Setup checklist

Nothing about the business has been invented. Every gym fact lives in **`src/config/site.ts`**, and anything not yet filled in shows a dashed **Placeholder** tag on the site (or stays hidden) until it is. Work through this list with the gym owner before launch.

If a value is filled in but in the wrong format (a 5-digit PIN, `6pm` instead of `18:00`, a payment link without `https://`), `npm run build` stops with a message that says what to fix. The site never goes live with a broken value.

### Address — `contact.address`

- [ ] `street`: building or shop number, floor and street
- [ ] `area`: locality or neighbourhood (optional, but recommended: it goes into the page title for local search)
- [ ] `city`
- [ ] `state`
- [ ] `pinCode`: 6 digits

```ts
address: {
  street: "2nd Floor, 14 Example Road",
  area: "Example Nagar",
  city: "Example City",
  state: "Example State",
  pinCode: "560000",
  country: "IN",
},
```

The Placeholder tag on the address disappears once street, city, state and PIN code are filled in.

### Location on the map — `contact.geo`, `contact.mapEmbedUrl`, `contact.directionsUrl`

- [ ] **Coordinates.** In Google Maps, right-click the gym's pin. The first line of the menu is the coordinates; click it to copy them. Then fill in `geo: { latitude: 12.9716, longitude: 77.5946 }` with the gym's own values. Used only for search engines.
- [ ] **Map embed.** Either use Google Maps → **Share → Embed a map → Copy HTML** and paste only the URL inside `src="…"` (it starts with `https://www.google.com/maps/embed?pb=`), or use a coordinates link such as `https://www.google.com/maps?q=LAT,LNG&z=16&output=embed`.
- [ ] **Directions link** for the "Get directions" button: a Google Maps link, e.g. `https://www.google.com/maps/dir/?api=1&destination=LAT,LNG`.

### Phone and email — `contact.phone`, `contact.email`

- [ ] `phone` exactly as it should be displayed, e.g. `"+91 98765 43210"`. The site builds the tap-to-call link from it.
- [ ] `email` (optional). While it's empty, email is hidden everywhere and the contact block is titled "Call".

### WhatsApp number — environment variable

- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and in Vercel: digits only, with the country code and no `+`, e.g. `919876543210`. Empty hides every WhatsApp button.
- [ ] Optional: change the prefilled first message in `site.whatsapp.greeting`.

### Opening hours — `contact.hours`

- [ ] Times are **24-hour `HH:MM`**. Each row lists its days and one or more time slots. Use two slots for a split morning/evening shift, and an empty list for a closed day.

```ts
hours: [
  {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    slots: [{ opens: "05:30", closes: "11:00" }, { opens: "16:00", closes: "22:00" }],
  },
  { days: ["Sunday"], slots: [] }, // closed
],
```

That example displays as "Monday to Saturday: 5:30 AM – 11:00 AM, 4:00 PM – 10:00 PM" and "Sunday: Closed". The Placeholder tag goes once every slot has both times. Once all hours are filled in, the same hours also:

- answer the FAQ "When is the gym open?" automatically, and
- drive the "Open now / Closed now" line in the contact section. This is worked out in the visitor's browser using the gym's time zone (Asia/Kolkata), so it's right wherever the visitor is. It doesn't know about public holidays.

### Membership prices — `plans`

- [ ] For each plan, set `price` to a number in rupees (e.g. `2499`) and `placeholder: false`. While `price` is `null`, the card shows only the plan length (`duration`, e.g. "3 months") and an **"Ask for price"** button that opens WhatsApp with the plan filled in (or the enquiry form if no WhatsApp number is set). Setting a price brings back the price, the `term` and the "Get membership" button. On phones (below 768 px) each plan is one card that opens WhatsApp: "Ask for price" without a price, "Join" with the price shown once it is set (the Razorpay page instead, if `paymentUrl` is active). The card's short line is `shortLine`.
- [ ] Replace "Inclusions to be confirmed" in `includes` with what the plan really includes, and check `note` and `term`.
- [ ] Optional: add a Razorpay link to `paymentUrl` ([see below](#online-payments-with-razorpay-optional)).


### Trainers — `trainers`

- [ ] The **Trainers section and its menu link stay hidden** until at least one coach has `placeholder: false`. Only confirmed coaches are shown; the sample entries are templates.
- [ ] For each coach: `name`, `role`, `focus` (2–3 short items), a two-line `bio` (certifications, years coaching, who they work best with), then `placeholder: false`.
- [ ] Replace `public/images/trainer-1.jpg` (and so on) with the coach's photo, and update the `alt` text.
- [ ] Add or remove entries to match the real team. The layout handles any number.

### Testimonials — `testimonials`

- [ ] The **Member stories section stays hidden** until at least one entry has `placeholder: false`.
- [ ] Only real words from real members, **with their written permission**. Don't copy Google reviews onto the site. Fill in `quote`, `name` (first name and initial is fine) and `detail` (e.g. "Member since 2023"), then `placeholder: false`.

### Social links — `social`

- [ ] Paste each full profile URL into `href`, e.g. `https://www.instagram.com/yourgym/`. Empty links are hidden. Add or remove networks freely.

### Concept mode — `demoMode`

- [ ] While `demoMode: true`, the footer reads "Concept website, not the official site.", every page carries a `noindex` tag so search engines leave it out, and the sitemap isn't advertised in `robots.txt`.
- [ ] Set `demoMode: false` **only after the gym approves the site** as its official one. That removes the footer line and lets search engines index it.

### Also check

- [ ] `established`: the founding year for the footer (empty hides it).
- [ ] Gallery captions in `images.gallery` (e.g. "Cardio deck"): change them to match the gym's real areas.
- [ ] FAQ answers in `src/config/content.ts` → `faq`: check them against the gym's real policies. Answers marked `askGym: true` show "Please ask the gym." with a WhatsApp link; replace them with the real answer and remove the flag once confirmed.
- [ ] Brand copy (hero, about, programs, why choose us) in `src/config/content.ts`.
- [ ] Photos: see the next section.

---

## Photos the gym must supply

> While `showPhotos` is `false`, no image from this folder appears anywhere on the site. Set it to `true` only once the real photos are in place.

Every image is a local file in `public/images/`. Each file shipped with the site is a labelled placeholder showing its own file name and size. To replace one, **save the gym's photo under the same file name**, overwriting the placeholder. No code change is needed. Then update the matching `alt` text in `src/config/site.ts` (or `src/config/content.ts` for programs) to describe what the new photo shows.

Photos are served as they are (there is no resizing service), so **export at the sizes below and compress them**: JPG, quality 75–80, sRGB, ideally under 400 KB each (hero up to 600 KB). [Squoosh](https://squoosh.app) does this for free in the browser.

| File | Where it appears | Recommended size | Notes |
| --- | --- | --- | --- |
| `hero.jpg` | Full-screen opening image | 2400 × 1600, landscape | The headline sits over the lower half, and phones show only the middle third. Keep the subject centred and in the upper half. Dark, moody shots work best. |
| `about-main.jpg` | About section, large image | 1600 × 2000, portrait 4:5 | A member or coach mid-lift. |
| `about-detail.jpg` | About section, small inset | 1200 × 1600, portrait 3:4 | A close-up detail: hands on a bar, chalk, a plate. |
| `why-band.jpg` | Wide band behind "Why choose us" | 2400 × 1200, wide | Shown in black and white. Phones show only the centre. Equipment or the floor works well. |
| `gallery-1.jpg` | Gallery, large tile | 1600 × 2000, portrait | The best wide view of the floor. |
| `gallery-2.jpg` | Gallery | 1600 × 1200, landscape | Shown portrait on phones and landscape on desktop: keep the subject centred. |
| `gallery-3.jpg` | Gallery | 1600 × 1200, landscape | As above. |
| `gallery-4.jpg` | Gallery, wide strip | 2400 × 1200, wide | A panoramic view. |
| `gallery-5.jpg` | Gallery | 1600 × 1200, landscape | Keep the subject centred. |
| `program-strength.jpg` | Programs: Strength Training | 1600 × 2000, portrait | Phones crop program photos to landscape: keep the subject in the middle. |
| `program-personal.jpg` | Programs: Personal Training | 1600 × 2000, portrait | A coach working one-to-one with a member. |
| `program-weight-loss.jpg` | Programs: Weight Loss | 1600 × 2000, portrait | Conditioning work. |
| `program-muscle.jpg` | Programs: Muscle Building | 1600 × 2000, portrait | |
| `program-functional.jpg` | Programs: Functional Training | 1600 × 2000, portrait | Sleds, ropes, kettlebells, carries. |
| `program-general.jpg` | Programs: General Fitness | 1600 × 2000, portrait | |
| `trainer-1.jpg` … `trainer-3.jpg` | Trainer cards | 1200 × 1500, portrait 4:5 | Shown in black and white until hovered. Shoot all coaches in the same spot and light, waist up. |
| `public/og-image.jpg` | Preview image when the site is shared on WhatsApp, Instagram, Facebook, etc. | 1200 × 630 | Already branded; replacing it is optional. |

Every person in a photo must have agreed to appear on the website. Use photos the gym supplies and has the rights to; don't copy them from Instagram or Google.

While `demoMode` is on, a small line under the gallery reads "Sample photos. Your gym's photos go here." It disappears when `demoMode` is set to `false`.

---

## Enquiries to a Google Sheet

The contact form validates in the browser and again on the server (`src/app/api/enquiry/route.ts`, rules in `src/lib/enquiry.ts`). The server then posts each enquiry to `ENQUIRY_WEBHOOK_URL`. Pointed at the Google Apps Script below, every enquiry becomes a new row in a Google Sheet the gym owns, with an optional email alert.

What a visitor sees:

- **Webhook set and working:** the button says "Send enquiry", and the visitor sees "Enquiry sent".
- **Webhook set but the Sheet can't be reached:** the enquiry opens in WhatsApp, prefilled, and the visitor just presses send.
- **No webhook, WhatsApp number set:** the button says **"Send on WhatsApp"**. The form checks the details, then opens WhatsApp with them filled in. It never says "sent", because the visitor still has to press send.
- **Neither configured:** a message asking them to try again or call. Set at least one before launch.

Whether a webhook is set is decided when the site is built, so redeploy after adding or changing `ENQUIRY_WEBHOOK_URL`.

### 1. Create the Sheet

1. Signed in to the **gym's** Google account, create a new Google Sheet, e.g. "The Strength Culture — Enquiries".
2. **File → Settings → Time zone → (GMT+05:30) India Standard Time**, then save. Timestamps use this.

### 2. Add the script

1. In the Sheet, open **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste the code below.
3. Optional: set `NOTIFY_EMAIL` to the address that should get an email for every enquiry.
4. Click **Save**.

```js
/**
 * The Strength Culture — website enquiries → Google Sheet.
 * Receives enquiries from the website and adds one row per enquiry.
 */
const SHEET_NAME = "Enquiries";
const NOTIFY_EMAIL = ""; // optional, e.g. "owner@example.com"; empty = no email alerts

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Optional shared secret (Project Settings → Script properties → SECRET).
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (secret && data.secret !== secret) return reply({ ok: false, error: "unauthorised" });

    getSheet().appendRow([
      new Date(),
      asText(data.name),
      asText(data.phone),
      asText(data.email),
      asText(data.interest),
      asText(data.message),
      asText(data.source),
    ]);

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail(NOTIFY_EMAIL, "New website enquiry: " + String(data.name || ""), String(data.text || ""));
      } catch (mailError) {
        console.error(mailError); // the row is saved even if the email fails
      }
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Received", "Name", "Phone", "Email", "Interested in", "Message", "Source"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stored as plain text, so "+91…" numbers keep their format and nothing is ever read as a formula.
function asText(value) {
  const s = String(value == null ? "" : value).slice(0, 2000);
  return s ? "'" + s : "";
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
```

### 3. Optional: add a shared secret

The webhook URL is never shown to visitors (only the server uses it), but a secret means nobody else can write to the Sheet even if the URL leaks.

1. In Apps Script, open **Project Settings** (gear icon) → **Script properties** → **Add script property**.
2. Property `SECRET`; value: a long random string (30+ letters and numbers). Save.
3. Use the same value for `ENQUIRY_WEBHOOK_SECRET` in step 5.

### 4. Deploy it as a web app

1. Click **Deploy → New deployment**. Next to "Select type", click the gear and choose **Web app**.
2. Description: "Website enquiries". **Execute as: Me**. **Who has access: Anyone**. (It must be "Anyone", not "Anyone with a Google account", or the website can't reach it.)
3. Click **Deploy**, then **Authorize access** and choose the gym's account. Google shows "Google hasn't verified this app" because the script is the gym's own: click **Advanced → Go to … (unsafe)** → **Allow**. The permission list includes sending email because of the optional alert.
4. Copy the **Web app URL**. It ends in `/exec`.

### 5. Connect it to the website

Set these in `.env.local` for local testing, and in Vercel (**Settings → Environment Variables**) for the live site, then redeploy:

```bash
ENQUIRY_WEBHOOK_URL=https://script.google.com/macros/s/XXXXXXXX/exec
ENQUIRY_WEBHOOK_SECRET=the-same-value-as-the-SECRET-property   # only if you did step 3
```

### 6. Test it

Send an enquiry from the live site's contact form. A row should appear in the "Enquiries" tab within a few seconds. You can also test the script on its own (drop the `secret` field if you skipped step 3):

```bash
curl -L -H "Content-Type: application/json" \
  -d '{"name":"Test","phone":"+91 90000 00000","interest":"General enquiry","source":"test","secret":"YOUR-SECRET"}' \
  "https://script.google.com/macros/s/XXXXXXXX/exec"
# → {"ok":true}
```

### If it doesn't work

- **You edited the script and nothing changed.** Apps Script keeps serving the old version until you redeploy: **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**. The URL stays the same.
- **The form keeps falling back to WhatsApp.** Open Vercel → your project → **Logs** and look for `[enquiry] delivery failed`. The message after it says why. Common causes: access not set to "Anyone", a URL that doesn't end in `/exec`, or a secret that doesn't match.
- **A Sheet column was renamed or reordered.** That's fine: the script appends by position, so keep the first seven columns in order and add your own columns to the right (e.g. "Called back?").

---

## Online payments with Razorpay (optional)

Off by default. Each plan in `src/config/site.ts` has a `paymentUrl`. When it holds a link **and the plan's price is confirmed** (`price` set and `placeholder: false`), that plan's "Get membership" button opens the link in a new tab. Otherwise the button goes to the enquiry form, as before. The rule about confirmed prices means a visitor never pays against a placeholder price.

1. The gym needs an activated Razorpay account (KYC complete) to accept live payments.
2. **Use a Payment Page, not a single Payment Link.** Razorpay's standard Payment Links accept payment from a single customer ([Razorpay FAQ](https://razorpay.com/docs/payments/payment-links/faqs/)), so one link on a public button would close after the first member pays. For a plan button many people will use, create a **Payment Page** in the Razorpay Dashboard: one per plan, with a fixed amount that matches the website price, collecting name, phone and email.
3. Publish the page and copy its URL.
4. Paste it into that plan's `paymentUrl` (it must start with `https://`) and redeploy.

```ts
{ id: "monthly", name: "Monthly", price: 2499, placeholder: false, paymentUrl: "https://rzp.io/…", … }
```

The website doesn't record payments. Razorpay emails the gym and lists each payment in the Dashboard, and the gym follows up with the new member. When a price changes, update it in **both** places: the Razorpay page and `site.ts`.

---

## Local SEO

Filled-in details from `src/config/site.ts` are used automatically:

- **Page title:** "The Strength Culture — Strength Training Gym in *Area*, *City*" once `city` (and `area`) are set.
- **Description:** adds "Visit us in *Area*, *City*." Keywords gain "gym in *City*", "gym near *Area*" and similar.
- **Structured data:** a schema.org `HealthClub` block (`src/components/StructuredData.tsx`) that search engines read for local results. Each property appears only once its value is real:

  | Property | Added when |
  | --- | --- |
  | `address` | street, city, state and PIN code are filled in |
  | `geo` | latitude and longitude are set |
  | `openingHoursSpecification` | every opening and closing time is filled in |
  | `priceRange` | at least one plan price is confirmed (shown as the lowest to the highest confirmed price) |
  | `telephone`, `email`, `hasMap`, `sameAs` | phone, email, directions link and social links are set |

- **Social previews** use `public/og-image.jpg` (1200 × 630).

After launch, check the page with Google's [Rich Results Test](https://search.google.com/test/rich-results). The single biggest local-search step is outside this code: claim the gym's **Google Business Profile**, add the website URL to it, and use exactly the same name, address and phone number as on the site.

---

## Deploying to Vercel

> **Plan:** Vercel's free Hobby plan is for personal, non-commercial use. A gym's website is commercial, so put it on a **Pro** plan (or the gym's own Pro team). Check Vercel's current pricing and terms.

### 1. Import the project

1. Push this folder to a GitHub (or GitLab/Bitbucket) repository. A private repo is fine. `.env.local` is git-ignored and must never be committed.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. Vercel detects Next.js; leave the build settings at their defaults.

### 2. Set the environment variables

Before the first deploy, open **Environment Variables** on the import screen (later: **Project → Settings → Environment Variables**) and add:

| Name | Value | Required |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The final address, e.g. `https://www.yourgym.in` (no trailing slash) | Yes, once the domain is connected. Until then the Vercel address is used automatically. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | e.g. `919876543210` | Recommended |
| `ENQUIRY_WEBHOOK_URL` | The Apps Script `/exec` URL | Recommended |
| `ENQUIRY_WEBHOOK_SECRET` | Same as the script's `SECRET` | Only if you set one |

Apply them to **Production** (and Preview, if you want preview links to send enquiries too). Variables starting with `NEXT_PUBLIC_` are built into the pages, so **after changing any variable, redeploy**: **Deployments → ⋯ on the latest → Redeploy**.

### 3. Deploy

Click **Deploy**. Every later push to the main branch redeploys automatically, and other branches get preview links.

### 4. Connect the gym's domain

1. In the project, open **Settings → Domains** and add the domain, e.g. `yourgym.in`. Accept Vercel's suggestion to add `www.yourgym.in` too, with one redirecting to the other.
2. At the domain registrar (GoDaddy, Hostinger, BigRock, Namecheap and so on), open the DNS settings and add **exactly the records Vercel shows** on the Domains page. Typically that's an **A** record for `@` pointing to `76.76.21.21` and a **CNAME** for `www` pointing to `cname.vercel-dns.com`, but use the values Vercel gives. Delete any old A/CNAME records for the same names that point elsewhere.
3. Wait for Vercel to show the domain as valid. Usually this takes minutes, occasionally up to 48 hours. HTTPS certificates are issued automatically.
4. Set `NEXT_PUBLIC_SITE_URL` to the primary address (the one the other redirects to) and **redeploy**, so search engines and share previews use the real domain.

### 5. After launch

- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://www.yourgym.in/sitemap.xml`.
- Add the website to the gym's Google Business Profile.
- Send one test enquiry and, if payments are on, open each plan's payment page once.

---

## Structure and design notes

```
public/
  images/         gym photos (labelled placeholders until replaced)
  og-image.jpg    social share preview
src/
  app/            layout (metadata, icons), page, 404, robots, sitemap, manifest, /api/enquiry
  components/     one file per section, plus ui/ helpers
  config/         site.ts (business facts), content.ts (brand copy)
  lib/            business.ts (address, hours, SEO data from the config),
                  WhatsApp links, form schema, image loader
```

- Type: Big Shoulders Display (condensed headlines) and Instrument Sans (body), self-hosted through `next/font`, so there are no third-party font requests.
- Colour: strictly black and white. `#080808` black, `#141414` charcoal, white, and `#A1A1AA` grey for secondary text. White marks buttons, active states and a few rules. The only other colour is the red used for form errors.
- Motion: one load sequence in the hero, one image reveal in About, and transitions that answer clicks and hovers. All of it switches off under "reduce motion".
- Images: local files only, served as-is by a small custom loader (`src/lib/image-loader.ts`), so no Vercel image-optimisation quota is used. The loader refuses remote URLs.
