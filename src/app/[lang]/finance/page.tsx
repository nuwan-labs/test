import type { Metadata } from "next";
import { Building2, Clock, FileText, ShieldCheck } from "lucide-react";
import { FinanceCalculator } from "@/components/finance-calculator";
import { fmt } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.finance.title };
}

const partners = [
  { rate: "13.9%", years: 5, ltv: "80%" },
  { rate: "14.5%", years: 5, ltv: "75%" },
  { rate: "15.2%", years: 4, ltv: "85%" },
];

export default async function FinancePage() {
  const { t: all } = await getDictionary();
  const t = all.finance;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-light">{t.title}</h1>
      <p className="text-sm text-slate-500">{t.subtitle}</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[Clock, FileText, ShieldCheck].map((i, n) => ({ i, ...t.points[n] })).map((x) => (
              <div key={x.t} className="card p-4">
                <x.i className="size-5 text-brand-600" aria-hidden />
                <p className="mt-2 font-semibold">{x.t}</p>
                <p className="text-sm text-slate-600">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead className="border-b border-slate-100"><tr><th className="th">{t.partner}</th><th className="th">{t.from}</th><th className="th">{t.maxTerm}</th><th className="th">{t.maxLtv}</th><th className="th"></th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {partners.map((p, n) => (
                  <tr key={p.rate}>
                    <td className="td flex items-center gap-2 font-medium text-slate-900"><Building2 className="size-4 shrink-0 text-slate-400" aria-hidden />{t.partners[n]}</td>
                    <td className="td">{p.rate}</td><td className="td">{fmt(t.yrs, { n: p.years })}</td><td className="td">{p.ltv}</td>
                    <td className="td text-right"><button className="btn-secondary whitespace-nowrap py-1.5 text-xs">{t.prequalify}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">{t.disclaimer}</p>
        </div>
        <FinanceCalculator price={0} t={all.calc} currency={all.currency} />
      </div>
    </div>
  );
}
