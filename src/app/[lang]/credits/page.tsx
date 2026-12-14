import type { Metadata } from "next";
import { getVehicle, vehicleTitle } from "@/lib/data";
import { photoCredits } from "@/lib/photos";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.credits.title };
}

export default async function CreditsPage() {
  const { t } = await getDictionary();
  const c = t.credits;
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-light">{c.title}</h1>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">{c.intro}</p>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-slate-100">
            <tr><th className="th">{c.vehicle}</th><th className="th">{c.photo}</th><th className="th">{c.author}</th><th className="th">{c.license}</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {Object.entries(photoCredits).map(([id, p]) => {
              const v = getVehicle(id);
              return (
                <tr key={id}>
                  <td className="td font-medium text-slate-900">{v ? vehicleTitle(v) : id}</td>
                  <td className="td"><a className="text-brand-700 underline" href={p.source} rel="noopener noreferrer" target="_blank">{p.file}</a></td>
                  <td className="td">{p.author}</td>
                  <td className="td whitespace-nowrap">
                    {p.licenseUrl ? <a className="underline" href={p.licenseUrl} rel="noopener noreferrer" target="_blank">{p.license}</a> : p.license}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
