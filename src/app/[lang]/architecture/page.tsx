import type { Metadata } from "next";
import Link from "next/link";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";

export const metadata: Metadata = { title: "System blueprint" };

const modules = [
  ["Storefront (web + PWA)", "Search & filters, listing detail, inspection report, test-drive booking, online reservation, leasing calculator, saved searches & price alerts."],
  ["Sell / trade-in", "Instant valuation, guided photo capture, inspection booking, offer & acceptance, payout."],
  ["Customer portal", "Saved vehicles, bookings, lease application tracking, documents, privacy center (export / delete / consent)."],
  ["Inventory", "Intake → inspection → reconditioning → listed → reserved → sold. Multi-branch, transfers, cost & margin, aging, bulk pricing."],
  ["Vehicle-type engine", "Types are data: attributes, filters, checklist & listing template per type. Vans, lorries, heavy machinery = configuration."],
  ["Procurement", "Submissions pipeline, valuations, ownership/finance-clearance checks, maker-checker payment release."],
  ["CRM / leads", "Omnichannel capture (web, PWA, WhatsApp, Facebook, walk-in), auto-assignment, SLA timers, follow-up tasks."],
  ["Sales & finance", "Deals, discount approvals, invoices/credit notes, payments, leasing partners, RMV ownership-transfer tracking."],
  ["Workshop / inspection", "Checklist jobs on tablet (offline-capable), photos, parts & labour cost rolled into vehicle cost."],
  ["Reporting", "Sales, margin, aging, funnel, staff performance; scheduled exports; read-replica / warehouse later."],
  ["IAM & admin", "Staff SSO + MFA/passkeys, RBAC scoped by branch, four-eyes on sensitive changes, session management."],
  ["Audit & compliance", "Append-only hash-chained audit log, PII access logging, retention jobs, DSAR tooling."],
];

const stack = [
  ["Web + PWA", "Next.js (App Router, React Server Components) on Vercel; one codebase for desktop, Android & iOS (installable). Optional Capacitor shell later if app-store presence is required."],
  ["API / domain", "TypeScript modular monolith (bounded contexts: inventory, crm, sales, procurement, iam) exposed via server actions + versioned REST for partners. Zod validation at every boundary."],
  ["Database", "PostgreSQL (Neon via Vercel Marketplace) with row-level branch scoping; Drizzle/Prisma migrations; read replica for reporting."],
  ["Cache / rate limit", "Redis (Upstash) for sessions, rate limiting, idempotency keys; Vercel CDN + ISR for public listings."],
  ["Files", "Vercel Blob — public bucket for listing photos (image-optimised), private bucket for CR/NIC/finance docs with signed short-lived URLs."],
  ["Background work", "Vercel Queues + Workflows: image processing, notifications, price-drop alerts, retention purges, report generation."],
  ["Auth", "Managed IdP (e.g. Clerk / Better Auth): passkeys, TOTP, SMS OTP for customers, SSO for staff, org/role claims."],
  ["Notifications", "Web Push (VAPID), SMS gateway (local provider), email, WhatsApp Business API."],
  ["Payments", "PCI-DSS Level-1 gateway (card / LankaQR) via hosted checkout — no card data on our servers."],
  ["Observability", "OpenTelemetry traces, structured logs → log drain/SIEM, Sentry errors, Vercel Speed Insights, uptime checks, SLO alerts."],
  ["Delivery", "GitHub → CI (lint, typecheck, tests, SAST, dependency & secret scan) → preview deploy per PR → rolling release to production with feature flags."],
];

const nfrs = [
  ["Availability", "99.9% monthly for storefront & staff portal; multi-AZ DB; graceful degradation (read-only mode)."],
  ["Performance", "Public pages LCP < 2.5 s on mid-range Android / 4G, INP < 200 ms; API p95 < 300 ms; search < 500 ms."],
  ["Scalability", "10k+ active listings, 100k MAU, 300 concurrent staff; horizontal autoscaling; stateless functions."],
  ["Backup & DR", "PITR, RPO ≤ 15 min, RTO ≤ 1 h; nightly backup restore test; documented runbooks."],
  ["Security", "OWASP ASVS Level 2 target; OWASP Top-10 mitigations; annual pen-test; vulnerability SLA (critical 48 h)."],
  ["Privacy & compliance", "Sri Lanka PDPA No. 9 of 2022: lawful basis, consent records, DSAR (export/delete) ≤ 30 days, retention schedule, DPO contact."],
  ["Accessibility", "WCAG 2.2 AA: keyboard navigation, focus states, contrast, screen-reader labels, reduced motion."],
  ["Localisation", "English, Sinhala & Tamil storefront (locale sub-paths /en /si /ta, Accept-Language + cookie detection, self-hosted Noto fonts); staff portal English first; LKR formatting; multi-currency & multi-tax ready."],
  ["Offline / mobile", "Installable PWA, offline shell & recently viewed listings, queued enquiries, camera capture, safe-area aware UI."],
  ["Observability", "Golden-signal dashboards, distributed tracing, business metrics (leads, reservations), alert on SLO burn."],
  ["Maintainability", "Typed end-to-end, ≥ 80% domain test coverage, ADRs, design system tokens, Storybook for components."],
  ["Auditability", "Every write is attributable (who/what/when/where), immutable log retained 7 years."],
];

const security = [
  ["Authentication", "Passkeys + TOTP for staff (MFA mandatory), SMS OTP / Google / passkeys for customers, breached-password check, progressive lockout, new-device alerts."],
  ["Authorisation", "RBAC + branch scoping enforced server-side on every query; ownership checks (IDOR-proof); four-eyes for role changes, large discounts, refunds."],
  ["Sessions", "httpOnly, Secure, SameSite=Lax cookies; short-lived access + rotating refresh; idle & absolute timeouts; remote revoke."],
  ["Input & output", "Schema validation (Zod) on all inputs; parameterised queries; output encoding; file-type sniffing + AV scan + EXIF strip on uploads."],
  ["Transport & headers", "TLS 1.2+, HSTS preload, CSP (nonce-based in production), X-Frame-Options DENY, Referrer-Policy, Permissions-Policy."],
  ["Edge protection", "WAF managed rules, per-route rate limits, bot protection on login/forms/valuation, DDoS mitigation."],
  ["Data protection", "Encryption at rest & in transit; field-level encryption for NIC/phone; PII masked by default with logged, step-up-auth unmask; watermarked exports."],
  ["Secrets", "Environment-scoped secrets, OIDC to cloud services, no secrets in repo, rotation schedule."],
  ["Supply chain", "Lockfiles, Dependabot/Renovate, SAST, secret scanning, SBOM, signed deploys."],
  ["Monitoring & response", "Security events to SIEM, anomaly alerts (mass export, impossible travel), incident runbook, breach-notification procedure."],
];

const roadmap = [
  ["Phase 0 · 2–3 wks", "Discovery & UI refinement (this prototype), domain model, ADRs, design system."],
  ["Phase 1 · MVP ~10 wks", "Storefront + PWA, inventory, leads/CRM, staff IAM + MFA, audit log, basic reports."],
  ["Phase 2 · ~8 wks", "Sell/trade-in, online reservation & payments, leasing partner integration, workshop app, push notifications."],
  ["Phase 3 · ongoing", "New vehicle types, multi-company / franchise tenancy, analytics warehouse, AI pricing assistant & listing copy."],
];

const questions = [
  "Single company with branches, or a multi-dealer marketplace / franchise (multi-tenant) later?",
  "Is app-store presence (Play Store / App Store) required, or is an installable PWA enough for v1?",
  "Which leasing partners and payment gateway do you already work with?",
  "Accounting system to integrate (e.g. QuickBooks, Xero, local ERP) or invoices in-system only?",
  "Who signs off Sinhala & Tamil copy (native-speaker review, legal wording for finance/privacy text), and should the staff portal be translated too?",
  "Do workshops need offline inspection on tablets (poor connectivity at yards)?",
  "Brand name, colours and logo (AutoNest + blue is a placeholder).",
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Table({ rows, head }: { rows: string[][]; head: [string, string] }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-50"><tr><th className="th w-1/4">{head[0]}</th><th className="th">{head[1]}</th></tr></thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(([a, b]) => (
            <tr key={a} className="align-top"><td className="td font-semibold text-slate-900">{a}</td><td className="td">{b}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function ArchitecturePage() {
  const { lang, t } = await getDictionary();
  const toc = [
    ["modules", "Modules"], ["arch", "Architecture"], ["stack", "Tech stack"], ["nfr", "Non-functional"],
    ["security", "Security"], ["roadmap", "Roadmap"], ["questions", "Open questions"],
  ];
  return (
    <div lang="en" className="mx-auto max-w-6xl px-4 py-10">
      {t.blueprint.notice && (
        <p lang={lang} className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">{t.blueprint.notice}</p>
      )}
      <p className="text-sm font-semibold text-brand-600">Draft v0.1 · for discussion</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">System blueprint</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Pre-owned vehicle dealership platform — bikes, three-wheelers and cars, built to add new vehicle types
        without code changes. One codebase serves the public website, the installable mobile app (PWA for
        Android &amp; iOS) and the staff back-office. Explore the{" "}
        <Link href={href(lang, "/")} className="font-medium text-brand-600 underline">storefront</Link> and the{" "}
        <Link href="/admin" className="font-medium text-brand-600 underline">staff portal</Link>.
      </p>

      <nav className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4" aria-label="Sections">
        {toc.map(([id, t]) => <a key={id} href={`#${id}`} className="chip shrink-0 border border-slate-300 bg-white px-3 py-1.5 text-slate-700">{t}</a>)}
      </nav>

      <div className="mt-10 space-y-14">
        <Section id="modules" title="Functional modules">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(([t, d]) => (
              <div key={t} className="card p-4"><p className="font-semibold">{t}</p><p className="mt-1 text-sm text-slate-600">{d}</p></div>
            ))}
          </div>
        </Section>

        <Section id="arch" title="Logical architecture">
          <div className="card overflow-x-auto p-6">
            <div className="grid min-w-[720px] gap-3 text-center text-sm">
              <div className="grid grid-cols-3 gap-3">
                {["Customers — browser", "Customers — installed PWA (Android / iOS)", "Staff — web & tablet PWA"].map((x) => (
                  <div key={x} className="rounded-xl border border-slate-300 bg-slate-50 p-3 font-medium">{x}</div>
                ))}
              </div>
              <div className="text-slate-400">▼ HTTPS · TLS 1.2+</div>
              <div className="rounded-xl bg-slate-900 p-3 font-medium text-white">Edge: CDN · WAF · rate limiting · bot protection · DDoS</div>
              <div className="text-slate-400">▼</div>
              <div className="rounded-xl border-2 border-brand-600 bg-brand-50 p-4">
                <p className="font-semibold text-brand-900">Next.js application (Vercel Functions, Fluid Compute)</p>
                <div className="mt-3 grid grid-cols-6 gap-2 text-xs">
                  {["Storefront & SEO (ISR)", "Customer portal", "Staff portal", "Server actions / BFF", "Public REST API v1", "Webhooks in"].map((x) => (
                    <div key={x} className="rounded-lg bg-white p-2">{x}</div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-6 gap-2 text-xs">
                  {["inventory", "vehicle-types", "procurement", "crm", "sales", "iam + audit"].map((x) => (
                    <div key={x} className="rounded-lg bg-brand-600 p-2 font-mono text-white">{x}</div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-brand-700">Modular monolith · each bounded context owns its tables · split into services only when scale demands</p>
              </div>
              <div className="text-slate-400">▼</div>
              <div className="grid grid-cols-5 gap-3 text-xs">
                {["PostgreSQL (primary + replica, PITR)", "Redis (sessions, rate limits)", "Blob storage (public photos / private docs)", "Queues & workflows (jobs)", "Search index"].map((x) => (
                  <div key={x} className="rounded-xl border border-slate-300 p-3">{x}</div>
                ))}
              </div>
              <div className="text-slate-400">▼ integrations</div>
              <div className="grid grid-cols-6 gap-2 text-xs">
                {["Identity provider (SSO, passkeys)", "Payment gateway", "Leasing partners", "SMS / WhatsApp / Push", "Accounting / ERP", "Logs, traces → SIEM"].map((x) => (
                  <div key={x} className="rounded-xl border border-dashed border-slate-400 p-2">{x}</div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="stack" title="Proposed tech stack"><Table rows={stack} head={["Layer", "Choice & rationale"]} /></Section>
        <Section id="nfr" title="Non-functional requirements"><Table rows={nfrs} head={["Quality", "Target"]} /></Section>
        <Section id="security" title="Security controls"><Table rows={security} head={["Control area", "Approach"]} /></Section>

        <Section id="roadmap" title="Delivery roadmap (indicative)">
          <ol className="grid gap-4 md:grid-cols-4">
            {roadmap.map(([p, d], i) => (
              <li key={p} className="card p-4">
                <span className="grid size-7 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{i}</span>
                <p className="mt-3 font-semibold">{p}</p>
                <p className="mt-1 text-sm text-slate-600">{d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="questions" title="Open questions to refine">
          <ul className="card divide-y divide-slate-100">
            {questions.map((q, i) => (
              <li key={q} className="flex gap-3 p-4 text-sm"><span className="font-mono text-slate-400">Q{i + 1}</span>{q}</li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
