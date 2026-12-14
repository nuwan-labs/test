import type { Metadata } from "next";
import { PageHeader } from "@/components/admin-chrome";
import { VehicleArt } from "@/components/vehicle-art";
import { formatLKR, submissions } from "@/lib/data";

export const metadata: Metadata = { title: "Procurement" };

const cols = ["Submitted", "Valuation", "Inspection booked", "Offer sent", "Purchased"] as const;

export default function ProcurementPage() {
  return (
    <>
      <PageHeader title="Procurement & trade-ins" sub="Vehicles offered to us by the public via web/PWA, walk-ins and trade-ins">
        <button className="btn-primary">New walk-in valuation</button>
      </PageHeader>
      <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 md:-mx-6 md:px-6">
        {cols.map((c) => {
          const items = submissions.filter((s) => s.stage === c);
          return (
            <section key={c} className="w-72 shrink-0">
              <h2 className="mb-2 flex items-center justify-between px-1 text-sm font-semibold">
                {c} <span className="chip bg-slate-200 text-slate-700">{items.length}</span>
              </h2>
              <div className="space-y-3 rounded-2xl bg-slate-100 p-2 min-h-40">
                {items.map((s) => (
                  <article key={s.id} className="card p-3">
                    <div className="flex gap-3">
                      <VehicleArt category={s.category} color="#64748b" className="h-12 w-20 shrink-0 rounded-md" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{s.vehicle}</p>
                        <p className="text-xs text-slate-500">{s.id} · {s.seller} · {s.branch}</p>
                      </div>
                    </div>
                    <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div><dt className="text-slate-500">Asking</dt><dd className="font-medium">{formatLKR(s.asking, true)}</dd></div>
                      <div><dt className="text-slate-500">Our range</dt><dd className="font-medium">{formatLKR(s.estimate[0], true)}–{formatLKR(s.estimate[1], true).replace("Rs ", "")}</dd></div>
                    </dl>
                    {s.tradeIn && <span className="chip mt-2 bg-brand-50 text-brand-700">Trade-in</span>}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Purchases create an inventory Draft automatically and trigger an ownership/finance-clearance check before payment is released (maker-checker: Procurement Officer → Branch Manager).
      </p>
    </>
  );
}
