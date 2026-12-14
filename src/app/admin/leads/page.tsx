import type { Metadata } from "next";
import { Clock, Banknote } from "lucide-react";
import { PageHeader } from "@/components/admin-chrome";
import { formatLKR, getVehicle, leads, vehicleTitle, type LeadStage } from "@/lib/data";

export const metadata: Metadata = { title: "Leads & CRM" };

const stages: LeadStage[] = ["New", "Contacted", "Test drive", "Negotiation", "Won", "Lost"];

export default function LeadsPage() {
  return (
    <>
      <PageHeader title="Leads & CRM" sub="Auto-assigned round-robin per branch · first-response SLA 30 min">
        <button className="btn-secondary">Export (masked)</button>
        <button className="btn-primary">Add lead</button>
      </PageHeader>
      <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 md:-mx-6 md:px-6">
        {stages.map((s) => {
          const items = leads.filter((l) => l.stage === s);
          const total = items.reduce((a, l) => a + l.value, 0);
          return (
            <section key={s} className="w-72 shrink-0">
              <h2 className="mb-2 flex items-center justify-between px-1 text-sm font-semibold">
                {s} <span className="text-xs font-normal text-slate-500">{items.length} · {formatLKR(total, true)}</span>
              </h2>
              <div className="min-h-40 space-y-3 rounded-2xl bg-slate-100 p-2">
                {items.map((l) => {
                  const v = getVehicle(l.vehicleId)!;
                  const late = l.stage === "New" && l.ageHours >= 1;
                  return (
                    <article key={l.id} className="card p-3 text-sm">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold">{l.name}</p>
                        <span className="chip bg-slate-100 text-[10px] text-slate-600">{l.source}</span>
                      </div>
                      <p className="font-mono text-xs text-slate-500">{l.phone}</p>
                      <p className="mt-2 truncate text-xs">{vehicleTitle(v)} · {formatLKR(l.value, true)}</p>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className={`flex items-center gap-1 ${late ? "font-semibold text-amber-700" : "text-slate-500"}`}>
                          <Clock className="size-3.5" aria-hidden /> {l.ageHours < 24 ? `${l.ageHours}h` : `${Math.round(l.ageHours / 24)}d`}{late && " · SLA"}
                        </span>
                        {l.financing && <span className="flex items-center gap-1 text-brand-700"><Banknote className="size-3.5" aria-hidden />Lease</span>}
                        <span className="grid size-6 place-items-center rounded-full bg-slate-200 text-[10px] font-semibold" title={l.owner}>
                          {l.owner === "Unassigned" ? "?" : l.owner[0]}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
