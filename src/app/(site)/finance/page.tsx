import type { Metadata } from "next";
import { Building2, Clock, FileText, ShieldCheck } from "lucide-react";
import { FinanceCalculator } from "@/components/finance-calculator";

export const metadata: Metadata = { title: "Leasing & finance" };

const partners = [
  { name: "Partner Bank A", rate: "13.9%", max: "5 yrs", ltv: "80%" },
  { name: "Partner Finance Co. B", rate: "14.5%", max: "5 yrs", ltv: "75%" },
  { name: "Partner Finance Co. C", rate: "15.2%", max: "4 yrs", ltv: "85%" },
];

export default function FinancePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Leasing &amp; finance</h1>
      <p className="text-sm text-slate-500">One application, multiple offers. Decision in 24 hours.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { i: Clock, t: "24 h decision", d: "Soft check — no impact until you accept." },
              { i: FileText, t: "Upload once", d: "NIC, payslips / bank statements, utility bill." },
              { i: ShieldCheck, t: "Encrypted docs", d: "Shared only with the financier you choose." },
            ].map((x) => (
              <div key={x.t} className="card p-4">
                <x.i className="size-5 text-brand-600" aria-hidden />
                <p className="mt-2 font-semibold">{x.t}</p>
                <p className="text-sm text-slate-600">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead className="border-b border-slate-100"><tr><th className="th">Partner</th><th className="th">From</th><th className="th">Max term</th><th className="th">Max LTV</th><th className="th"></th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {partners.map((p) => (
                  <tr key={p.name}>
                    <td className="td flex items-center gap-2 font-medium text-slate-900"><Building2 className="size-4 text-slate-400" aria-hidden />{p.name}</td>
                    <td className="td">{p.rate}</td><td className="td">{p.max}</td><td className="td">{p.ltv}</td>
                    <td className="td text-right"><button className="btn-secondary py-1.5 text-xs">Pre-qualify</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">Partner names are placeholders. Rates indicative; integrate via financier APIs or secure document exchange.</p>
        </div>
        <FinanceCalculator price={0} />
      </div>
    </div>
  );
}
