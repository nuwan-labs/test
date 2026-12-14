import type { Metadata } from "next";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { PageHeader } from "@/components/admin-chrome";

export const metadata: Metadata = { title: "Security center" };

const posture = [
  { area: "Identity", items: [["MFA enforced for all staff", true], ["Passkeys enabled", true], ["Password policy ≥ 12 chars + breach check", true], ["1 account not enrolled (locked)", false]] },
  { area: "Network & edge", items: [["WAF managed rules + rate limiting", true], ["Bot protection on login / forms", true], ["TLS 1.2+ / HSTS preload", true], ["Admin IP allow-list (optional)", false]] },
  { area: "Data", items: [["Encryption at rest (AES-256) & in transit", true], ["PII field-level encryption (NIC, phone)", true], ["Nightly backups + PITR, restore tested", true], ["Retention jobs (leads 2y, valuations 90d)", true]] },
  { area: "App & supply chain", items: [["Dependency & secret scanning in CI", true], ["CSP + security headers", true], ["SAST on every PR", true], ["Annual 3rd-party pen-test", false]] },
] as const;

export default function SecurityPage() {
  return (
    <>
      <PageHeader title="Security center" sub="Posture overview, session policy and data-protection controls" />
      <div className="grid gap-6 lg:grid-cols-2">
        {posture.map((p) => (
          <section key={p.area} className="card p-5">
            <h2 className="font-semibold">{p.area}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {p.items.map(([t, ok]) => (
                <li key={t} className="flex items-center gap-2">
                  {ok ? <CheckCircle2 className="size-4 text-emerald-600" aria-label="Pass" /> : <CircleAlert className="size-4 text-amber-600" aria-label="Action needed" />}
                  <span className={ok ? "" : "font-medium text-amber-800"}>{t}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="font-semibold">Session policy</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
            <label><span className="label">Idle timeout (staff)</span><select className="input"><option>15 minutes</option><option>30 minutes</option></select></label>
            <label><span className="label">Absolute session</span><select className="input"><option>12 hours</option><option>8 hours</option></select></label>
            <label><span className="label">Lockout after</span><select className="input"><option>5 failed attempts</option><option>10 failed attempts</option></select></label>
            <label><span className="label">Step-up auth for</span><select className="input"><option>PII unmask, exports, refunds</option></select></label>
          </div>
        </section>
        <section className="card p-5">
          <h2 className="font-semibold">Active sessions</h2>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {[["Pawan J.", "Chrome · macOS · Colombo", "now"], ["Nimali H.", "PWA · Android · Colombo", "14 min"], ["Sahan A.", "Safari · iPhone · Kandy", "1 h"]].map(([u, d, t]) => (
              <li key={u} className="flex items-center justify-between py-2.5">
                <span><b className="font-medium">{u}</b> <span className="text-slate-500">· {d}</span></span>
                <span className="flex items-center gap-3 text-xs text-slate-500">{t}<button className="font-semibold text-rose-700">Revoke</button></span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
