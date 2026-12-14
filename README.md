# AutoNest — Pre-owned vehicle dealership platform (UI prototype)

Clickable UI prototype for a second-hand vehicle dealership (motorbikes, three-wheelers, cars — extensible to new vehicle types) with a public website, installable PWA (Android / iOS / desktop) and a staff back-office. **All data is mock data** (`src/lib/data.ts`); no backend yet.

## What's inside

| Area | Routes |
|---|---|
| Storefront | `/` home · `/vehicles` browse & filters · `/vehicles/[id]` listing detail (inspection report, documents, leasing calculator, test drive / reserve) |
| Sell / trade-in | `/sell` 5-step valuation wizard |
| Finance | `/finance` leasing partners & calculator |
| Customer | `/login` (customer OTP / staff password + MFA, passkeys) · `/account` (saved, applications, privacy center) |
| Staff portal | `/admin` dashboard · inventory (+ schema-driven intake form) · procurement · leads kanban · sales · vehicle types · users & RBAC matrix · audit log · security center |
| Blueprint | `/architecture` — modules, logical architecture, tech stack, NFRs, security controls, roadmap, open questions |

PWA: `src/app/manifest.ts`, `public/sw.js` (offline shell, never caches `/admin`, `/account` or `/api`), install prompt, offline banner, safe-area aware bottom tab bar.
Security headers (CSP, HSTS, frame-ancestors, etc.) are set in `next.config.ts`.

## Run locally

```bash
npm install
npm run dev
```

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, lucide-react.
