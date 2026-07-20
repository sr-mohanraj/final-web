# United Enterprises — Seafood Export Website

A production-ready, installable Progressive Web App for United Enterprises, a seafood
processing and frozen fish export company based in Chennai, India. Built with Next.js 14
(App Router), TypeScript, Tailwind CSS, and Framer Motion.

> **Everything here is placeholder-ready.** Company figures, testimonials, certifications,
> and some contact details are marked `PLACEHOLDER` throughout the data files and UI so the
> client can find and replace them before launch. Address, phone, and email in
> `data/company.json` were sourced from the company's existing cold-storage brochure and are
> real; export market figures, certifications, and testimonials are illustrative only.

## Tech stack

- **Next.js 14** (App Router, TypeScript, static generation)
- **Tailwind CSS** with a custom ocean blue + maroon design system (see `tailwind.config.ts`: `navy`/`teal`/`seafoam` are the ocean-blue family, `maroon` is the warm accent) and a Fraunces (display) + Inter (body) type system, self-hosted via `next/font/google` (see `lib/fonts.ts`)
- **Framer Motion** for scroll reveals, the rotating hero, and the mobile slide-in menu
- **next-pwa** for the service worker, offline fallback, and install support
- **react-hook-form + zod** for the RFQ (Request a Quote) and newsletter forms
- **next-themes** for light/dark mode
- JSON data layer (`/data`) so content editors never need to touch component code

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000 (dev mode; PWA/service worker disabled)
npm run build     # production build (generates the service worker + static pages)
npm run start     # serve the production build locally
npm run lint      # ESLint
```

Node 18.18+ (or 20+) is recommended.

### Environment variables

Create a `.env.local` for local overrides (all optional):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, sitemap, and JSON-LD. Defaults to a placeholder URL. |
| `RFQ_WEBHOOK_URL` | POST endpoint (Zapier, Make, CRM, email API) that receives quote requests submitted via `/api/rfq`. Without it, submissions are validated and logged server-side only. |
| `NEWSLETTER_WEBHOOK_URL` | Same idea for newsletter signups via `/api/newsletter`. |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (e.g. `G-XXXXXXXXXX`). `components/Analytics.tsx` renders nothing at all unless this is set, so no placeholder tracking ID ships to production — set it once a real GA4 property exists and analytics activate automatically, no code changes needed. |

## Content editing (no code required)

All editable business content lives in `/data` as JSON:

- `company.json` — name, stats (years in business, capacity, export markets), contact info, addresses
- `products.json` — full catalog: category, processing types, sizes, packing, shelf life, certifications, image
- `certifications.json` — HACCP/BRCGS/etc. cards shown on the About page, each linking to a PDF
- `timeline.json` — About page milestone timeline
- `markets.json` — export regions/countries and logistics (ports, lead times, documentation)
- `processes.json` — the four freezing methods shown on Home and the Process page

Edit these files and redeploy — no component changes needed. Product detail pages and the
sitemap are generated automatically from `products.json`.

## Typography (changed 2026-07-19)

The whole site previously rendered in a plain `"Times New Roman", Times, Georgia, serif`
system-font stack for *both* body text and headings (`tailwind.config.ts` had `sans` and
`display` pointing at the same stack) — functional, but generic, and it read as an unstyled
fallback rather than an intentional choice. Replaced with two real typefaces, self-hosted via
`next/font/google` (`lib/fonts.ts`, no runtime requests to Google): **Fraunces** (`font-display`,
weights 500/600/700 + italic) for headings, and **Inter** (`font-sans`, weights 400–700) for
body text and UI labels. Both are wired through CSS variables into `tailwind.config.ts`, so
every existing `font-display`/`font-sans` class across the codebase picked up the new fonts
automatically — no component changes needed. Chosen with a nod to the reference site the client
asked to benchmark against (visulux.webflow.io, an interior-design studio site) without copying
its actual visual identity, which wouldn't fit a seafood exporter — Fraunces gives headings real
presence the way that reference's display type does, while staying in the same "established
trade house" register as the navy/maroon palette, rather than pivoting to a trendy lifestyle-brand
look. Verified: clean build, lint, and 0 axe-core violations across all main pages, light and
dark mode.

## Images & branding

- Source photography was pulled from `images for website/` (Desktop) into `public/images/`,
  organized into `products/`, `harvest/`, `facility/`, `people/`, and `hero/`.
- The company logo mark (`unnamed (1).png`) was cleaned up (background removed, cropped to
  the icon) and used to generate every PWA icon size — see `public/images/brand/` and
  `public/icons/`.
- The logo source was swapped again on 2026-07-19 for a higher-resolution version of the same
  mark (`logo.png` in the Desktop folder, 262x161 vs. the previous 159x124 — same design, just
  a cleaner source). Old source kept at `logomark-source-lowres-backup.png`. Re-ran
  `generate-icons.mjs`, `generate-splash.mjs`, and `generate-pdfs.mjs` afterward so every
  favicon, PWA icon, splash screen, and PDF picks up the sharper source.
- `Logo.tsx` dropped the circular ring/badge treatment around the icon on 2026-07-19, at the
  client's request to match a reference site's flatter, simpler logo lockup (icon directly next
  to the wordmark, no border). Applies everywhere `<Logo>` is used (header, footer, mobile menu)
  since it's one shared component.
- The desktop nav's active-page indicator changed from a white underline to a
  `seafoam`-tinted treatment (also 2026-07-19, same reference request) — text becomes
  `seafoam-50` with a `seafoam-300` underline, rather than the reference's plain light-blue text.
  A direct color swap to `seafoam-300` text only reached 2.95:1 against the header's
  `bannerblue` background (needs 4.5:1); even the lightest tint in that color family
  (`seafoam-100`, 4.38:1) fell just short. `seafoam-50` clears it at 4.86:1, measured via axe-core
  before landing on it — verify again if the header background color ever changes.
- The header/footer logo mark was enlarged on 2026-07-19 (client feedback: "too small") from
  40x44px to 80x80px at the `sm` breakpoint (640px) and above — covers tablet and desktop, where
  it's now a clearly prominent lockup element rather than a small icon next to the wordmark.
  Below `sm` (phones), the icon stayed at its original 40px: the mobile header row (icon +
  wordmark + hamburger button, ~335px of container width) has no room for both a bigger icon and
  an unwrapped "United Enterprises" wordmark — the wordmark alone needs ~275px at its existing
  font size/tracking. This was already tight before this change (the old 40px icon left the
  wordmark only ~239px, 36px short), so it's a pre-existing constraint, not a regression. Also
  hid the small "Global Seafood Exports / Chennai, India" tagline line below `sm` (it has no room
  either, and was wrapping to 2-3 lines) so the mobile header shows a clean single-line wordmark
  next to the icon instead of a multi-line stack. Rebuilt, re-ran the full axe-core sweep (0
  violations) and visually verified desktop/tablet/mobile header, footer, inner pages, and the
  mobile slide-out menu.
- Silver Pomfret (`public/images/products/silver-pomfret.jpg`) uses a properly-licensed
  **Creative Commons photo, not client-supplied or paid stock** — sourced from Wikimedia
  Commons on 2026-07-17 after the client's own source folder and paid-stock candidates were
  checked and ruled out (wrong species, too low-res, or the same unlicensed-preview problem
  described below). License: **CC BY-SA 4.0**, photographer **Nithin bolar k**, original at
  <https://commons.wikimedia.org/wiki/File:White_Pomfret.JPG>. CC BY-SA requires visible
  attribution and a link to the license wherever the image is used — this README note satisfies
  that for the source repo, but **the live public site should also credit it somewhere
  (e.g. a small caption or a site-wide photo credits section)** before launch. Replace with the
  client's own photography when available, at which point this attribution requirement goes
  away entirely.
- Seer Fish / King Mackerel (`public/images/products/seer-fish-basin.jpg`) was swapped to
  another **Creative Commons photo** on 2026-07-17 at the client's request — the client's
  source folder had no usable king mackerel photo (the one visual match there was a
  313×161px, no-EXIF web thumbnail, the same unverified-origin pattern flagged elsewhere in
  this file). License: **CC BY-SA 4.0**, via Wikimedia Commons, "A catch of Narrow-banded
  Spanish Mackerel" <https://commons.wikimedia.org/wiki/File:A_catch_of_Narrow-banded_Spanish_Mackerel.jpg>.
  Same attribution requirement and same before-launch action item as the Silver Pomfret photo
  above. The original `seer-fish-crate.jpg` (client-supplied) is left on disk, unreferenced, in
  case you'd rather revert to it.
- The Hero carousel's cold-storage racking slide (`public/images/facility/cold-storage-01.jpg`)
  was dropped on 2026-07-18 at the client's request (it read as an empty warehouse, not
  "seafood"). At the time it was left on the About page, where it illustrated the facility
  itself — but the client later asked to replace that occurrence too (see the
  `shrimp-sorting-01.jpg` note further down); `cold-storage-01.jpg` is now unreferenced anywhere
  on the site, kept on disk in case either page should ever want it back. Its Hero replacement,
  `public/images/processing/
  seafood-processing-01-conveyor-sorting.jpg`, is an **Unsplash License photo** — free for
  commercial use, no attribution legally required — by photographer Bernd Dittrich,
  cropped from <https://unsplash.com/photos/jOxcNppTO1w> (fish landing/sorting line, Sagres,
  Portugal). Not a United Enterprises facility photo; swap for real processing-floor photography
  if/when the client has it. See "Stock photo licensing" below for why the client's own
  "seafood processing image 1-5.jpg" files couldn't be used instead.
- Octopus (`public/images/products/octopus.jpg`) was replaced on 2026-07-18 with a client-supplied
  photo (`octuopus image.webp` in the Desktop source folder — confirmed by the client as their
  own photography, no stock metadata found). The old image is kept at
  `octopus-illustration-backup.jpg`, unreferenced, in case you'd rather revert. Indian Squid and
  Cuttlefish were NOT updated in the same pass despite a client request to do so: the candidate
  files (`indian squid.jpg`, `cuttle fish image.webp`) are unchanged copies of the same
  Getty/iStock-tagged photos flagged earlier in this file, not new photography. Both also appear
  to show the same species (elongated body, terminal fin — squid anatomy) despite one being
  labeled cuttlefish, so even setting licensing aside, one of the two labels is likely wrong.
- Cuttlefish (`public/images/products/cuttlefish.jpg`) got a real photo on 2026-07-18, replacing
  the illustration graphic (still on disk at `cuttlefish.webp`, unreferenced). Source file
  `cuttlefish image 1.jpg` in the Desktop folder — no stock metadata (checked for the same
  Getty/iStock/Adobe Stock markers as everywhere else in this file), correct cuttlefish anatomy
  (broad flat mantle, full-perimeter fin, two long feeding tentacles), upscaled from a small
  353x417 original so it's a little soft at full size. Indian Squid's companion file from the
  same batch (`indian squid 1.jpg`) was NOT used — its embedded metadata contains
  `adobe:docid:stock:7a0da2f4-a4f9-4690-813f-dd6029a0699c`, i.e. it's a licensed Adobe Stock
  asset rather than client photography, the same underlying problem as the Getty files just
  from a different stock provider.
- Indian Squid (`public/images/products/indian-squid.jpg`) got its first real photo on
  2026-07-18, replacing the "Photography coming soon" placeholder. Source file
  `new squid image.jpg` in the Desktop folder — no stock metadata. Client accepted this one
  knowingly with a caveat: it's styled with herb/chili garnish (a menu-style presentation shot),
  unlike every other product photo on the site, which are plain isolated whole-animal shots.
  Worth swapping for a plain shot if the client ever sources one, purely for visual consistency
  with the rest of the catalog — not a licensing or accuracy issue.
- The homepage "What our importers say" testimonials section was removed entirely on 2026-07-18
  (`Testimonials.tsx` and `testimonials.json` deleted, no longer imported in `app/page.tsx`). The
  client first asked to use quotes headed "Fresh Catch Seafood Exports" — a different company,
  not United Enterprises — with buyer profiles (individual restaurants in Miami and London) that
  didn't match this site's bulk-export-to-importers business model either. Rather than publish
  quotes that weren't actually about this business, the client opted to drop the section rather
  than provide real ones. Re-add if real buyer testimonials become available.
- The About page's cold-storage racking photo was replaced on 2026-07-18 with
  `public/images/processing/shrimp-sorting-01.jpg` (source: `processing image.jpeg` in the
  Desktop folder — no stock metadata, workers in gloves sorting fresh shrimp, real-looking motion
  blur and lighting). Upscaled from a small 547x365 original, same as the other recent additions.
  Pairs better with the section's "cold storage & processing facility" heading than the old photo
  did, since the two images now show processing and storage respectively.
- Mohan Raj's title on the About page leadership card changed on 2026-07-19 from "Founder &
  Managing Director" to "Director & Head of Sales and Procurement", at the client's request. The
  bio text's `PLACEHOLDER:` prefix was also removed (`components/about/Leadership.tsx`) — the
  sentence itself ("Over a decade of experience...") is now treated as final copy, not a
  placeholder. His photo (`public/images/people/leadership-01.jpg`) was also a soft/blurry
  2400x2400 image (visible even at its small 64px avatar size) — rather than a low source
  resolution, sharp's metadata showed it was already 2400x2400, so the softness is inherent to
  the source photo itself (likely an upscaled phone photo), not something a resize could fix.
  Applied a tuned unsharp-mask + slight micro-contrast pass with `sharp` (same file, same
  dimensions) to improve perceived clarity — this sharpens edges/local contrast but can't
  recover detail that was never captured, so don't expect a dramatic change at full resolution.
  Original kept at `leadership-01-presharpen-backup.jpg`. Replace with a sharper client-supplied
  photo if one becomes available.
- Senthil Kumar's leadership card was filled in on 2026-07-19: role changed from "Export & Cold
  Chain Consultation" to "Chairman & Founder of United Enterprises", the bio's `PLACEHOLDER:`
  prefix was removed, and he got a real photo (`public/images/people/leadership-02.jpg`, cropped
  square from `chairmans photo .jpeg` in the Desktop source folder — clean, no stock/EXIF
  metadata at all, a proper studio headshot, no sharpening needed unlike the Mohan Raj photo).
  Deliberately did **not** change `company.contact.contactRole` in `company.json` even though
  `Leadership.tsx` used to source this card's role from it — that field is shared with the
  Contact page's "Ask for Senthil Kumar - Export & Cold Chain Consultation" line, which is a
  functional routing hint for buyers, not his leadership title, and swapping it there would have
  broken that sentence. The leadership card's role is now hardcoded in `Leadership.tsx`
  independently of `company.json`, mirroring how Mohan Raj's entry already worked.
- Indian Mackerel, Yellowfin Tuna, Cuttlefish, Octopus, Mud Crab, and Spiny Lobster now use
  species-reference photos supplied by the client (`public/images/products/`). These are
  clean, isolated product/species shots rather than the client's own harvest photography —
  **note two accuracy caveats worth raising with the client before launch**: the mud crab and
  spiny lobster photos show the cooked (red) presentation, not the raw/live product actually
  exported, and the cuttlefish image is an illustration rather than a photograph. Replace with
  real raw-product photography when available.
- The About and Process page hero backgrounds were swapped on 2026-07-19 from
  `cold-storage-04-corridor.jpg` to a new file, `public/images/facility/cold-storage-05-packing-line.jpg`
  (renamed rather than overwritten in place, since the new photo doesn't show a corridor —
  see caveats below). Source: `coldstorage.jpeg` in the Desktop folder. **Flagged before use,
  overridden by explicit client instruction to proceed anyway** — recorded here for transparency:
  (1) the file is 312x161px, the same low-res/no-EXIF "stock preview thumbnail" pattern flagged
  elsewhere in this file on a different, unrelated candidate photo, though no embedded stock
  metadata was found on this one either way; (2) its content is a processing/packing room with
  staff, not a cold-storage corridor. Upscaled 7.7x via `sharp` (lanczos3 + unsharp mask) to
  2400x1238 — visibly soft up close, most noticeable on the Process page where there's no dark
  overlay; barely noticeable on the About page, where a heavier gradient sits on top of it. Old
  `cold-storage-04-corridor.jpg` kept on disk, now unreferenced. The other two cold-storage
  photos (`cold-storage-02-exit.jpg` on About, `cold-storage-03-racking.jpg` on the homepage
  "Why Us" section) were **not** touched — only the corridor/hero one was in scope for this
  request.

### Stock photo licensing (fixed 2026-07-17)

An earlier pass of this site used several stock photos (`pomfret.webp`, `squid.webp`, the
original `red-snapper.webp`, `shrimp-qc-line.webp`) that turned out to be **unlicensed
Dreamstime preview downloads with a visible watermark** — not safe to ship on a live commercial
site. They have been removed:
- `red-snapper.webp` was replaced with a clean, client-supplied species photo (no watermark).
- `pomfret.webp` and `squid.webp` had no clean replacement available, so those products now
  fall back to the `PlaceholderPhoto` component ("Photography coming soon") until real or
  properly licensed photography is sourced.
- `shrimp-qc-line.webp` (used in the Hero carousel and the Process page banner) was replaced
  with existing genuine, watermark-free photos of the client's own harvest and cold storage
  facility.

**2026-07-18 update:** the client's Desktop source folder (`united enterprises website/images
for website/`) turned out to contain a second batch of unlicensed stock, this time from
Getty Images/iStock rather than Dreamstime — confirmed the same way, by scanning each file's
raw bytes for embedded XMP rights metadata rather than trusting the filename. `seafood
processing image 1.jpg` through `5.jpg` (note: file 2 is misspelled `procesiing`), `cuttle fish
image.webp`, `indian squid.jpg`, and `king mackerel image.jpg` all carry `photoshop:Credit="Getty
Images"`, a real `GettyImagesGIFT:AssetID`, and an `xmpRights:WebStatement` linking to
istockphoto.com's license-purchase page — i.e. these are free preview/comp downloads (612×408,
iStock's standard non-watermarked preview size), not licensed images. None of them were used.
The genuine (non-stock) photos in that same folder — five `WhatsApp Image ...jpg` files — are
authentic client photos (confirmed via the matching cold-storage tri-fold brochure elsewhere in
the folder) but show empty cold-storage corridors/doors, not seafood or processing activity, so
they didn't fit the Hero's "seafood processing" brief either. The Hero's new processing photo
was sourced from Unsplash instead (see "Images & branding" above). If the client can find the
*originals* of the Getty-tagged photos (e.g. from whoever they were licensed through, at full
resolution) or has any other real photos of their processing floor in use, either would be a
better long-term replacement than the current Unsplash photo.

### Hero video considered and rejected (2026-07-17)

`images for website/united enterprises website/landing page 1.mp4` and `landing page 2.mp4`
look like real footage shot for this site at first glance (the folder is literally named
"united enterprises website", filenames are "landing page 1/2"), but they are actually a
screen recording of an unrelated website template/theme demo — a "MENU / ABOUT / PROMO" nav
bar, a shopping cart icon, and a large "salmon" text overlay from someone else's UI are baked
into the video frame. Not United Enterprises content, not appropriate for this site regardless
of licensing. The Hero stays the existing image crossfade. If the client wants a video hero,
it needs real footage of the harbour/factory shot specifically for that purpose — check any
future video the same way photos are checked above (actually watch it, don't trust the
filename).

Before adding any new stock photography, check the image for a visible watermark and confirm
the license actually covers commercial web use — a downloaded "preview" image is not licensed.

### Regenerating icons / PDFs / image quality / splash screens

Four scripts regenerate derived assets from source files — re-run them if the logo, product
data, or photography changes:

```bash
node scripts/generate-icons.mjs   # rebuilds public/icons/* and public/images/brand/* from
                                   # public/images/brand/logomark-source.png
node scripts/generate-pdfs.mjs    # rebuilds public/documents/catalog.pdf and the
                                   # certification placeholder PDFs from data/*.json
node scripts/enhance-images.mjs   # upscales (Lanczos3) + sharpens + re-encodes any photo in
                                   # public/images below 2400px on its long edge
node scripts/generate-splash.mjs  # rebuilds public/splash/* (iOS "Add to Home Screen" launch
                                   # screens) from the same transparent logo mark
```

All four are one-off Node scripts (using `sharp` and `pdf-lib`), not part of the build pipeline.

**On the iOS splash screens:** `public/splash/` covers 9 representative device sizes (common
iPhone SE/standard/Pro Max classes and iPad sizes), linked from `app/layout.tsx`'s
`metadata.icons.other` via `apple-touch-startup-image` + a `media` query matching each device's
exact width/height/pixel-ratio — iOS has no fallback for an unmatched device, so a phone outside
this list just skips the custom splash and shows a plain themed screen for a moment instead of
looking broken. Re-run `generate-splash.mjs` with updated dimensions if Apple ships new device
sizes this list doesn't cover yet.

**A note on image resolution:** every photo on the site has been upscaled to at least 2400px
on its long edge and re-encoded at quality 95 via `scripts/enhance-images.mjs` — that's the
archival/source quality stored on disk. This is the practical ceiling for these source
files — several of the original photos (phone snapshots, small stock images) were under
400px wide, and no amount of upscaling recovers detail that was never captured. Upscaling
them to true 8K (7680×4320) would multiply that softness across a much larger canvas and look
worse, not better, than the current output. For genuinely 8K-sharp photography, the client
would need new professional shoots at that resolution, or the (much smaller) subset of photos
that are already high-res could be used as full-bleed hero imagery where the extra resolution
actually matters.

Every `next/image` usage is set to `quality={82}` (down from an earlier `95`) — that's the
separate, *runtime* quality Next re-encodes at when serving a resized copy to the browser, not
the stored source quality above. A Lighthouse run flagged the hero's largest-contentful-paint
image at 239KB with ~156KB (65%) of that flagged as pure compression waste with no visible
quality difference — 95 was well past the point of diminishing returns for photographic
JPEG/WebP content. 82 is the standard "imperceptible loss, meaningfully smaller" sweet spot;
raise it back per-image if a specific photo visibly benefits from it.

## PWA install testing

The service worker and manifest are only active in **production builds** (`npm run build && npm run start`
or a real deployment) — `next dev` intentionally disables PWA features for faster iteration.

**Android (Chrome):**
1. Open the deployed HTTPS URL (or `http://localhost` during local testing) in Chrome.
2. Chrome should show an install banner automatically, or use the in-page "Install the United
   Enterprises app" banner (bottom of screen) / the install card on the Contact page.
3. Confirm the app icon, splash screen, and standalone window (no browser chrome) appear.

**iOS (Safari):**
- iOS Safari does not support automatic install prompts. The site detects iOS and shows
  step-by-step instructions instead: **Share → Add to Home Screen → Add**.
- Verify the resulting home screen icon uses the maskable/apple-touch icon (not a screenshot).

**Desktop (Edge/Chrome, Windows/macOS):**
- Look for the install icon in the address bar, or use the same in-page install banner.
- Verify the installed window is responsive down to a narrow width and that dark mode follows
  the OS theme (or the in-app toggle in the header).

**Offline:**
- After visiting a few pages once online, use DevTools → Network → Offline (or airplane mode)
  and reload. Previously visited pages should still render; unvisited routes fall back to the
  `/offline` page rather than a browser error.

## Accessibility & responsiveness notes

- All interactive targets meet the 44×44px minimum tap size; hover-only affordances are gated
  behind `@media (hover: hover)` so touch devices never lose functionality to a stuck `:hover` state.
- Scroll-reveal animations (Framer Motion) respect `prefers-reduced-motion` and fall back to
  instantly-visible content.
- The mobile nav is a slide-in panel (not a full-page takeover), closes on `Escape` or backdrop
  click, and traps scroll on the body while open.
- A "Skip to main content" link is present for keyboard users.
- Layout is fluid from 320px phones to 4K desktop; there are no fixed-width breakpoints below `xl`.

## SEO

- Per-page `metadata` (title templates, descriptions, canonical URLs, Open Graph) via the App Router `metadata` export.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt` automatically,
  including every product detail page.
- `Organization` JSON-LD in the root layout and `Product` JSON-LD on each product detail page.

## Known placeholders to replace before launch

- Silver Pomfret and Seer Fish / King Mackerel both use properly-licensed CC BY-SA photos, not
  client photography — need an on-site credit before launch (see "Images & branding" above),
  and ideally replacement with the client's own photography whenever that becomes available.
- The Hero's seafood-processing photo (Unsplash, no credit legally required) is a Portuguese
  fish-landing facility, not United Enterprises' own — replace with real processing-floor
  photography if the client can get it, since none of the client's own Desktop photos of
  processing activity turned out to be usable (see "Stock photo licensing" above).
- Mud crab and spiny lobster photos show the cooked/red presentation rather than the raw
  export product; the cuttlefish photo is an illustration, not a photograph.
- Company stats and certifications' issuer/expiry details (all marked `PLACEHOLDER`).
- Certification and catalog PDFs in `public/documents/` are generated stand-ins — replace with
  real scanned certificates and a designed catalog before distributing to buyers.
- Social links in `company.json` point to placeholder URLs.
- `NEXT_PUBLIC_SITE_URL` should be set to the real production domain (affects canonical URLs,
  sitemap, and JSON-LD).
- GA4 is not wired up yet (see Environment variables above).

## Security notes

- `npm audit` currently flags advisories against Next.js 14.x that are only fully resolved in
  the Next.js 15/16 line, and a transitive `workbox-build`/`serialize-javascript` advisory via
  `next-pwa` (a build-time dependency, not shipped to the browser). Both are tracked upstream;
  consider a Next.js major-version upgrade post-launch once `next-pwa` (largely unmaintained)
  is replaced with `@ducanh2912/next-pwa` or Serwist, which track current Next.js releases.

## Deployment

Ready for Vercel (`vercel deploy`) or any Node hosting that supports Next.js 14. The app is
fully static-generated (`○` routes in the build output) except the two form API routes
(`/api/rfq`, `/api/newsletter`), which need a Node runtime — Vercel handles this automatically.

## Project structure

```
app/                  Routes (App Router): home, about, products, process, export, contact, api
components/           Shared UI, organized by page (home/, about/, products/, process/)
data/                 Editable JSON content
lib/                  Types, taxonomy labels, site config, form schema, hooks
public/images/        Photography, organized by source (products, harvest, facility, people, brand)
public/icons/         Generated PWA icons (all sizes + maskable)
public/documents/     Generated catalog + certification PDFs
scripts/              One-off Node scripts to regenerate icons/PDFs from source assets
```
