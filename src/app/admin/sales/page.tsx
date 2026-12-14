import type { Metadata } from "next";
import { PageHeader } from "@/components/admin-chrome";
import { deals, formatLKR, getVehicle, vehicleTitle } from "@/lib/data";

export const metadata: Metadata = { title: "Sales & finance" };

const flow = ["Reservation", "Documentation", "Finance approval", "Delivery", "Completed"];

export default function SalesPage() {
  return (
    <>
      <PageHeader title="Sales & finance" sub="Deals, invoices, payments, leasing and ownership transfer (RMV)">
        <button className="btn-secondary">Daily cash-up</button>
        <button className="btn-primary">New deal</button>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-4">
        {[["Open deals", "3"], ["Awaiting finance", "1"], ["Transfers pending", "4"], ["Receivables", "Rs 6.1M"]].map(([t, v]) => (
          <div key={t} className="card p-4"><p className="text-xs text-slate-500">{t}</p><p className="text-xl font-semibold">{v}</p></div>
        ))}
      </div>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[960px]">
          <thead className="bg-slate-50"><tr>
            <th className="th">Deal</th><th className="th">Customer</th><th className="th">Vehicle</th><th className="th text-right">Price</th>
            <th className="th">Payment</th><th className="th">Progress</th><th className="th">Transfer</th><th className="th">Sales</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100">
            {deals.map((d) => {
              const v = getVehicle(d.vehicleId)!;
              const idx = flow.indexOf(d.stage);
              return (
                <tr key={d.id}>
                  <td className="td font-mono text-xs">{d.id}</td>
                  <td className="td font-medium text-slate-900">{d.customer}</td>
                  <td className="td">{vehicleTitle(v)}<p className="font-mono text-xs text-slate-500">{v.stockNo}</p></td>
                  <td className="td text-right tabular-nums">{formatLKR(d.price)}</td>
                  <td className="td">{d.payment}{d.financier && <p className="text-xs text-slate-500">{d.financier}</p>}</td>
                  <td className="td">
                    <div className="flex gap-1" aria-label={`Stage ${idx + 1} of ${flow.length}: ${d.stage}`}>
                      {flow.map((f, i) => <span key={f} className={`h-1.5 w-6 rounded-full ${i <= idx ? "bg-brand-600" : "bg-slate-200"}`} />)}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{d.stage}</p>
                  </td>
                  <td className="td"><span className={`chip ${d.transfer === "Completed" ? "bg-emerald-50 text-emerald-700" : d.transfer === "Not started" ? "bg-slate-100 text-slate-600" : "bg-sky-50 text-sky-700"}`}>{d.transfer}</span></td>
                  <td className="td">{d.salesperson}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">Invoices are immutable once issued (credit-note to correct). Discounts above role threshold route for approval. Card payments tokenised by gateway — no PAN stored.</p>
    </>
  );
}
