# Willows Beauty Salon — Website & 14-Day Social Pack

Static concept preview website (`index.html`) and 14-day social media content pack (`social/index.html`) for **Willows Beauty Salon** (Atlantis, Western Cape, South Africa).

---

## 1. How to Open & Preview

- **Direct from disk (no build step required):** Double-click `index.html` (or open `file:///.../index.html` in any browser). All scripts use classic `<script>` tags with vendored local libraries (`vendor/gsap/`, `vendor/flatpickr/`) and self-hosted fonts (`assets/fonts/`), making zero external network requests.
- **Social pack preview:** Open `social/index.html` (or click **14-Day Social Pack** in the top preview bar).
- **Local static server:** Run `npx serve .` or `npm run dev` (serves on `http://localhost:3000`).

---

## 2. How to Edit Content, Prices, WhatsApp Number & Hours

Everything on both the website and the 14-day social pack reads from **one file**: `js/content.js`.

- **Business name / apostrophe choice:** Edit `BRAND.wordmark` (`'Willows'`) and `BRAND.fullName` in `js/content.js`.
- **WhatsApp & phone number:** Edit `CONTACT.phoneDisplay`, `CONTACT.phoneRaw`, `CONTACT.whatsappIntl`, and `CONTACT.whatsappBaseUrl` in `js/content.js`.
- **Prices & services:** Edit `SERVICE_CATEGORIES` and `HOUSE_CALLS` in `js/content.js`. After editing `js/content.js`, re-run:
  ```bash
  node tools/generate-social-docs.mjs
  node tools/check-content-integrity.mjs
  ```
- **Opening hours & street address:** Replace `DEMO_DATA.hours` and `DEMO_DATA.location` in `js/content.js`, and update `status` from `'DEMO'` to `'VERIFIED'` once confirmed by the owner.
- **Gallery photos:** Place consented client photos inside `assets/gallery/` and update `DEMO_DATA.gallery.items` in `js/content.js`.

---

## 3. Verification & Social PNG Export Tooling

- `node --test tests/booking.test.mjs` — runs unit tests for the 2-day advance booking rule, South African mobile validation, estimate maths, house-call fees, and `wa.me` URL encoding.
- `node tools/check-content-integrity.mjs` — verifies every price matches `js/content.js`, every content item has a status (`VERIFIED`, `DRAFT COPY`, `DEMO`, `UNKNOWN`), zero third-party CDN requests exist, calendar rules hold, and JS/page budgets stay under 200 KB gzipped / 1.5 MB.
- `node tools/generate-social-docs.mjs` — regenerates `social/content-calendar.csv`, `social/content-calendar.md`, `social/reel-kit.md`, `social/extras-copy.md`, and `social/CANVA-HANDOFF.md` from `js/content.js`.
- `node tools/render-social.mjs` — exports exact-pixel textless Canva background PNGs (`social/exports/backgrounds/`), example renders (`social/exports/examples/`), and 6 highlight covers (`social/exports/highlights/`).
- `npx eslint js/*.js tools/*.mjs` — lints all JavaScript files.

---

## 4. How to Deploy (Zero-Config Static Hosting)

Upload the project root (`index.html`, `css/`, `js/`, `vendor/`, `assets/`, `social/`) directly to **Netlify** (drag-and-drop), **Vercel**, or **GitHub Pages**. No build command or Node server is required in production (or run `npm run build` to output a clean copy in `dist/`).

---

## 5. Confirm with the Client

> Note: Source filenames cited below (`sign.jpg`, `pricelist-nails.jpg`, `pricelist-hair.jpg`, `services.jpg`) match the reference brief; original image binaries were not mounted in the workspace, so every price and wording item should be double-checked directly with the owner before publishing live.

1. **Business name spelling & logo file:** Shopfront sign reads `Willows Beauty Salon`, while price lists read `Willow's Beauty`, `Willow's Nails`, and `Willow's Hair`. Confirm preferred spelling and request her original logo/wreath artwork file.
2. **Lashes availability & pricing:** `Lashes` appears on the shopfront sign (`sign.jpg`) but is omitted on `services.jpg`. Confirm whether Lashes are currently offered and confirm pricing.
3. **Nail-art units:** Confirm whether **French (R50)**, **Other art (R10)**, **Charms (R20)**, and **Chrome (R50)** are priced per nail or per full set (partly obscured on `pricelist-nails.jpg`).
4. **Cropped pedicure lines:** At least one line was cropped at the bottom of `pricelist-nails.jpg` under Pedicure (currently showing Gel toes R100 and Gel pedicure R200). Confirm any missing treatments and prices.
5. **Whether Nail "Special" prices are permanent:** `pricelist-nails.jpg` is titled "Special" — confirm if R10–R200 rates are standard pricing or temporary.
6. **Hair service scope:** `pricelist-hair.jpg` lists **Short (R70)**, **Long (R90)**, **Xtralong (R200)** without stating which treatment is included (e.g. wash & blow-dry, flat-iron/straightening, etc.). Confirm exact service included.
7. **Meaning of "Pensioner (R100)" on Hair list:** Confirm which hair service and eligibility days/conditions apply to the Pensioner R100 rate.
8. **Unpriced services:** Confirm starting prices or quote ranges for **Brows**, **Lashes**, **Makeup**, and **Massage** (currently displayed as *"Price on request, ask on WhatsApp"*).
9. **Every DEMO item currently standing in as sample content:**
   - **Opening hours** (`Tuesday–Friday 09:00–17:30`, `Saturday 08:30–16:00`, `Sunday & Monday By arrangement`)
   - **Street address & map pin** (currently Atlantis placeholder only)
   - **Availability time slots** (`09:00`, `10:30`, `12:00`, `14:00`, `15:30`, `17:00`)
   - **Gallery lookbook images** (6 sample SVG artworks waiting for consented client photos)
   - **About studio story box** (waiting for owner's own welcome paragraph)
   - **Sample testimonials** (3 sample placeholder quotes — replace with real client quotes and permission)
   - **FAQ policy answers** (deposit policy, reschedule/cancellation rules, and appointment prep instructions)
   - **Social templates marked Sample** (service spotlights, before/after frame, testimonial card, open slots, meet the studio, story countdown, and giveaway)
