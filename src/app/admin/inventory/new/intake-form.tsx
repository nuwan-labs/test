"use client";

import { useState } from "react";
import { Camera, Save } from "lucide-react";
import { branches } from "@/lib/data";
import type { VehicleTypeDef } from "@/lib/vehicle-types";

export function IntakeForm({ types }: { types: VehicleTypeDef[] }) {
  const [typeId, setTypeId] = useState(types[0].id);
  const def = types.find((t) => t.id === typeId)!;

  return (
    <form className="grid gap-6 xl:grid-cols-[1fr_340px]" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-6">
        <section className="card p-5">
          <span className="label">Vehicle type</span>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button key={t.id} type="button" onClick={() => setTypeId(t.id)} aria-pressed={typeId === t.id}
                className={`rounded-xl border px-4 py-2 text-sm font-medium ${typeId === t.id ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-300"}`}>
                {t.name} {t.status === "Draft" && <span className="text-xs text-slate-400">(draft)</span>}
              </button>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-semibold">{def.name} details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {def.fields.map((f) => (
              <label key={f.key} className={f.type === "boolean" ? "flex items-center gap-2 self-end pb-2 text-sm" : ""}>
                {f.type === "boolean" ? (
                  <><input type="checkbox" className="accent-brand-600" /> {f.label}</>
                ) : (
                  <>
                    <span className="label">{f.label}{f.required && <span className="text-rose-600"> *</span>}</span>
                    {f.type === "select" ? (
                      <select className="input" required={f.required}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                    ) : (
                      <input className="input" type={f.type} required={f.required} inputMode={f.type === "number" ? "numeric" : undefined} />
                    )}
                  </>
                )}
              </label>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-semibold">Registration &amp; ownership</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label><span className="label">Reg. no. *</span><input className="input" required /></label>
            <label><span className="label">Chassis no. *</span><input className="input font-mono" required /></label>
            <label><span className="label">Engine no. *</span><input className="input font-mono" required /></label>
            <label><span className="label">Previous owners</span><input className="input" type="number" /></label>
            <label><span className="label">Source</span><select className="input"><option>Purchased from public</option><option>Trade-in</option><option>Auction</option><option>Consignment</option></select></label>
            <label><span className="label">Branch</span><select className="input">{branches.map((b) => <option key={b}>{b}</option>)}</select></label>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-semibold">Photos &amp; documents</h2>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {Array.from({ length: 6 }, (_, i) => (
              <label key={i} className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-xs text-slate-500">
                <Camera className="size-5" aria-hidden /> {i === 0 ? "Cover" : `Photo ${i + 1}`}
                <input type="file" accept="image/*" className="sr-only" />
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">Direct-to-storage signed uploads · auto background blur of number plates (optional) · CR scan stored in private bucket.</p>
        </section>
      </div>

      <aside className="space-y-4">
        <section className="card p-5">
          <h2 className="font-semibold">Pricing</h2>
          <div className="mt-4 space-y-4">
            <label className="block"><span className="label">Purchase cost</span><input className="input" type="number" /></label>
            <label className="block"><span className="label">Reconditioning budget</span><input className="input" type="number" /></label>
            <label className="block"><span className="label">List price</span><input className="input" type="number" /></label>
            <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">Market guide (similar sold, 90 days): <b>Rs 7.2M – 7.6M</b></p>
          </div>
        </section>
        <section className="card p-5 text-sm">
          <h2 className="font-semibold">Next step</h2>
          <p className="mt-1 text-slate-600">Saving creates a <b>Draft</b> and opens a {def.checklistItems}-point inspection job for the workshop.</p>
          <button className="btn-primary mt-4 w-full"><Save className="size-4" aria-hidden /> Save draft</button>
        </section>
      </aside>
    </form>
  );
}
