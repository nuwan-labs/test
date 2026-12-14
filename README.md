# Ratha — Pre-owned vehicle dealership platform (UI prototype)

Clickable UI prototype for a second-hand vehicle dealership (motorbikes, three-wheelers, cars — extensible to new vehicle types) with a public website, installable PWA (Android / iOS / desktop) and a staff back-office. **All data is mock data** (`src/lib/data.ts`); no backend yet.

## What's inside

| Area | Routes |
|---|---|
| Storefront | `/[lang]` home (`/en`, `/si`, `/ta`) · `/vehicles` browse & filters · `/vehicles/[id]` listing detail (inspection report, documents, leasing calculator, test drive / reserve) |
| Sell / trade-in | `/sell` 5-step valuation wizard |
| Finance | `/finance` leasing partners & calculator |
| Customer | `/login` (customer OTP / staff password + MFA, passkeys) · `/account` (saved, applications, privacy center) |
| Staff portal | `/admin` dashboard · inventory (+ schema-driven intake form) · procurement · leads kanban · sales · vehicle types · users & RBAC matrix · audit log · security center |
| Blueprint | `/architecture` — modules, logical architecture, tech stack, NFRs, security controls, roadmap, open questions (English) |
| Photo credits | `/credits` — source, author and licence for every listing photo |
| Brand book | `/brand` — name, mark, palette, type, signature elements, voice (English) |

Storefront routes live under `/[lang]` (shown above without the prefix).

PWA: `src/app/manifest.ts`, `public/sw.js` (offline shell, never caches `/admin`, `/account` or `/api`), install prompt, offline banner, safe-area aware bottom tab bar.
Security headers (CSP, HSTS, frame-ancestors, etc.) are set in `next.config.ts`.

### Brand & theme

- **Ratha** (working name): රථ = vehicle in Sinhala, ரதம் = chariot in Tamil. The mark is a wheel with a Marigold inspection tick. Trademark, `.lk` domain and social-handle checks are still open; brand values live in `src/lib/brand.ts` and the dictionaries.
- The UI follows the open-source **Carbon** design language (2x grid, flat tiles, square corners, 48px controls, IBM Plex Sans / Mono) with a custom palette in place of IBM blue: **Tea** (interactive), **Marigold** (highlight), **Graphite** (green-tinted neutrals) and **Lanka red** (errors). No IBM logos, colours or product names are used.
- Tokens are in `src/app/globals.css` (`brand-*` = Tea, `accent-*` = Marigold, `slate-*` = Graphite; all radii are 0). Signature components (number plate, score tile, overline, structured list) are in `src/components/signature.tsx`.

### Languages (English · සිංහල · தமிழ்)

- Locale sub-paths: `/en`, `/si`, `/ta`. `src/proxy.ts` redirects un-prefixed URLs using the `NEXT_LOCALE` cookie (set by the header language switcher), then `Accept-Language`, then English.
- Strings live in typed dictionaries `src/i18n/dictionaries/{en,si,ta}.ts` (`en.ts` defines the shape; a missing key is a type error). Server components call `getDictionary()` (`src/i18n/server.ts`, via `next/root-params`); client components receive their slice as props.
- Stored values (fuel, transmission, branch, badges, attributes) stay English in data and are translated at render time (`src/i18n/values.ts`).
- Noto Sans Sinhala / Tamil are self-hosted via `next/font` and only downloaded when those glyphs render.
- The staff portal (`/admin`) is a separate root layout and is English-only for now.
- **Sinhala and Tamil copy is a draft and needs native-speaker review before launch.**

### Photos

Listing photos in `public/photos/` are representative model images from Wikimedia Commons under free licences (CC0 / public domain / CC BY / CC BY-SA), cropped to 16:9 WebP. Credits are in `src/lib/photos.ts` and shown on each listing and at `/credits`. They are not photos of real stock; production listings would use the dealership's own uploads.

## Run locally

```bash
npm install
npm run dev
```

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, lucide-react.
