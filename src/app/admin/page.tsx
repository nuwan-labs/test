import Link from "next/link";
import { AlertTriangle, ArrowDownRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { PageHeader } from "@/components/admin-chrome";
import { HBars, StackedBars } from "@/components/charts";
import { auditLog, formatLKR, leads, monthly, vehicles } from "@/lib/data";

export default function Dashboard() {
  const inStock = vehicles.filter((v) => v.status !== "Sold");
  const stockValue = inStock.reduce((s, v) => s + v.price, 0);
  const aging = [
    { label: "0–30 days", value: inStock.filter((v) => v.daysInStock <= 30).length },
    { label: "31–60 days", value: inStock.filter((v) => v.daysInStock > 30 && v.daysInStock <= 60).length },
    { label: "61–90 days", value: inStock.filter((v) => v.daysInStock > 60 && v.daysInStock <= 90).length, note: "review price" },
    { label: "90+ days", value: Math.max(inStock.filter((v) => v.daysInStock > 90).length, 0) },
  ];
  const stages = ["New", "Contacted", "Test drive", "Negotiation", "Won"] as const;
  const funnel = stages.map((s) => ({ label: s, value: leads.filter((l) => l.stage === s).length * 7 + (5 - stages.indexOf(s)) * 4 }));

  const kpis = [
    { t: "Units sold (Nov)", v: "117", d: "+8.3%", up: true, sub: "vs Oct" },
    { t: "Gross profit (Nov)", v: "Rs 21.4M", d: "+5.1%", up: true, sub: "margin 9.6%" },
    { t: "Stock on hand", v: String(inStock.length * 14), d: formatLKR(stockValue * 14, true), up: true, sub: "at list price" },
    { t: "Avg days in stock", v: "29", d: "+3 days", up: false, sub: "target ≤ 30" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" sub="All branches · Month to date (prototype data)">
        <select className="input w-auto text-sm" aria-label="Period"><option>Last 12 months</option><option>This quarter</option><option>MTD</option></select>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.t} className="card p-5">
            <p className="text-xs font-medium text-slate-500">{k.t}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{k.v}</p>
            <p className="mt-1 flex items-center gap-1 text-xs">
              <span className={`flex items-center font-semibold ${k.up ? "text-emerald-700" : "text-amber-700"}`}>
                {k.up ? <ArrowUpRight className="size-3.5" aria-hidden /> : <ArrowDownRight className="size-3.5" aria-hidden />}
                {k.d}
              </span>
              <span className="text-slate-500">{k.sub}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="card p-5 xl:col-span-2">
          <h2 className="font-semibold">Units sold by type</h2>
          <p className="mb-4 text-xs text-slate-500">Last 12 months · hover a bar for the breakdown</p>
          <StackedBars data={monthly} />
        </section>
        <section className="card p-5">
          <h2 className="font-semibold">Lead funnel (30 days)</h2>
          <p className="mb-4 text-xs text-slate-500">Website, PWA, social &amp; walk-in</p>
          <HBars data={funnel} />
          <p className="mt-4 text-xs text-slate-500">Lead → sale conversion: <b className="text-slate-900">14.2%</b> · median first response <b className="text-slate-900">11 min</b></p>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="card p-5">
          <h2 className="font-semibold">Inventory aging</h2>
          <p className="mb-4 text-xs text-slate-500">Vehicles in stock by days since intake</p>
          <HBars data={aging} format={(n) => `${n} units`} />
        </section>
        <section className="card p-5">
          <h2 className="font-semibold">Needs attention</h2>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {[
              { i: AlertTriangle, c: "text-amber-600", t: "2 vehicles > 60 days — price review suggested", h: "/admin/inventory" },
              { i: Clock, c: "text-amber-600", t: "2 new leads unassigned > 1 h (SLA 30 min)", h: "/admin/leads" },
              { i: AlertTriangle, c: "text-rose-600", t: "Discount 1.6% on D-2204 awaiting approval", h: "/admin/sales" },
              { i: AlertTriangle, c: "text-rose-600", t: "1 staff account without MFA (locked)", h: "/admin/users" },
              { i: CheckCircle2, c: "text-emerald-600", t: "Nightly backup restore test passed", h: "/admin/security" },
            ].map((x) => (
              <li key={x.t}>
                <Link href={x.h} className="flex items-start gap-3 py-2.5 hover:text-brand-700">
                  <x.i className={`mt-0.5 size-4 shrink-0 ${x.c}`} aria-hidden /> {x.t}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent activity</h2>
            <Link href="/admin/audit" className="text-xs font-semibold text-brand-600">Audit log</Link>
          </div>
          <ul className="mt-3 space-y-3 text-sm">
            {auditLog.slice(0, 5).map((a) => (
              <li key={a.at} className="flex gap-3">
                <span className="font-mono text-xs text-slate-400">{a.at.slice(0, 5)}</span>
                <span className="min-w-0"><b className="font-medium">{a.actor}</b> <span className="text-slate-500">{a.action}</span> {a.target}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
