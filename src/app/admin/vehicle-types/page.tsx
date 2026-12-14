import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/admin-chrome";
import { VehicleArt } from "@/components/vehicle-art";
import { vehicleTypes } from "@/lib/vehicle-types";
import type { CategoryId } from "@/lib/data";

export const metadata: Metadata = { title: "Vehicle types" };

export default function VehicleTypesPage() {
  return (
    <>
      <PageHeader title="Vehicle types" sub="Extend the catalogue without a release: attributes, filters, inspection checklist and listing template per type.">
        <button className="btn-primary"><Plus className="size-4" aria-hidden /> New type</button>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2">
        {vehicleTypes.map((t) => (
          <section key={t.id} className="card overflow-hidden">
            <div className="flex items-center gap-4 border-b border-slate-100 p-4">
              <VehicleArt category={t.id as CategoryId} color="#12644a" className="h-14 w-24 rounded-lg" />
              <div className="mr-auto">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-slate-500">{t.fields.length} attributes · {t.checklistItems}-point checklist · {t.listings} listings</p>
              </div>
              <span className={`chip ${t.status === "Live" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{t.status}</span>
            </div>
            <table className="w-full">
              <thead><tr><th className="th">Attribute</th><th className="th">Type</th><th className="th">Required</th><th className="th">Filter</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {t.fields.map((f) => (
                  <tr key={f.key}>
                    <td className="td font-medium text-slate-900">{f.label}</td>
                    <td className="td"><span className="font-mono text-xs">{f.type}{f.options ? `(${f.options.length})` : ""}</span></td>
                    <td className="td">{f.required ? "Yes" : "—"}</td>
                    <td className="td">{f.filterable ? "Yes" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {t.status === "Draft" && (
              <div className="flex justify-end gap-2 border-t border-slate-100 p-3">
                <button className="btn-secondary text-xs">Preview listing</button>
                <button className="btn-primary text-xs">Publish type (requires approval)</button>
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
