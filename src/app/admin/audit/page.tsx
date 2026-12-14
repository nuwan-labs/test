import type { Metadata } from "next";
import { PageHeader } from "@/components/admin-chrome";
import { auditLog } from "@/lib/data";

export const metadata: Metadata = { title: "Audit log" };

const risk: Record<string, string> = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-amber-50 text-amber-800",
  high: "bg-rose-600 text-white",
};

export default function AuditPage() {
  return (
    <>
      <PageHeader title="Audit log" sub="Append-only, tamper-evident (hash-chained), retained 7 years. Streamed to SIEM.">
        <button className="btn-secondary">Export (signed)</button>
      </PageHeader>
      <div className="mb-4 flex flex-wrap gap-2">
        <input className="input w-full sm:w-72" placeholder="Filter by actor, action, target…" aria-label="Filter audit log" />
        <select className="input w-auto" aria-label="Risk"><option>All risk levels</option><option>High</option><option>Medium</option><option>Low</option></select>
        <select className="input w-auto" aria-label="Date"><option>Today</option><option>Last 7 days</option><option>Custom…</option></select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-slate-50"><tr><th className="th">Time</th><th className="th">Actor</th><th className="th">Action</th><th className="th">Target</th><th className="th">Detail</th><th className="th">IP</th><th className="th">Risk</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {auditLog.map((a) => (
              <tr key={a.at + a.action}>
                <td className="td font-mono text-xs">{a.at}</td>
                <td className="td">{a.actor}</td>
                <td className="td font-mono text-xs text-slate-900">{a.action}</td>
                <td className="td">{a.target}</td>
                <td className="td">{a.detail}</td>
                <td className="td font-mono text-xs">{a.ip}</td>
                <td className="td"><span className={`chip ${risk[a.risk]}`}>{a.risk}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
