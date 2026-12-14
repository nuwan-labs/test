"use client";

import { useState } from "react";
import { Camera, Check, ChevronLeft, ChevronRight, Lock, Upload } from "lucide-react";
import { VehicleArt } from "@/components/vehicle-art";
import { categories, formatLKR, branches, type CategoryId } from "@/lib/data";

const steps = ["Vehicle", "Condition", "Photos", "Contact", "Estimate"];

export function SellWizard() {
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState<CategoryId>("car");
  const [year, setYear] = useState(2017);
  const [km, setKm] = useState(60000);
  const [cond, setCond] = useState("Good");
  const [tradeIn, setTradeIn] = useState(false);

  const base = cat === "car" ? 6_000_000 : cat === "three-wheeler" ? 1_250_000 : 520_000;
  const factor = (1 - (2024 - year) * 0.045) * (1 - km / 1_000_000) * (cond === "Excellent" ? 1.06 : cond === "Fair" ? 0.9 : 1);
  const mid = Math.max(base * factor, base * 0.25);
  const range: [number, number] = [Math.round((mid * 0.95) / 5000) * 5000, Math.round((mid * 1.03) / 5000) * 5000];

  return (
    <div className="mt-6">
      {/* Stepper */}
      <ol className="flex items-center gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                i < step ? "bg-emerald-600 text-white" : i === step ? "bg-brand-600 text-white" : "bg-slate-200 text-slate-500"
              }`}
              aria-current={i === step ? "step" : undefined}
            >
              {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={`hidden text-xs font-medium sm:block ${i === step ? "text-slate-900" : "text-slate-500"}`}>{s}</span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-slate-200" />}
          </li>
        ))}
      </ol>

      <div className="card mt-6 p-6">
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <span className="label">Vehicle type</span>
              <div className="grid grid-cols-3 gap-3">
                {categories.filter((c) => c.enabled).map((c) => (
                  <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id}
                    className={`overflow-hidden rounded-xl border-2 text-sm font-medium ${cat === c.id ? "border-brand-600" : "border-transparent bg-slate-50"}`}>
                    <VehicleArt category={c.id} color="#2f6bf0" className="aspect-[16/9] w-full" />
                    <span className="block py-2">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="label">Make</span><input className="input" placeholder={cat === "car" ? "Toyota" : cat === "bike" ? "Honda" : "Bajaj"} /></label>
              <label><span className="label">Model</span><input className="input" placeholder={cat === "car" ? "Aqua" : cat === "bike" ? "Dio" : "RE"} /></label>
              <label><span className="label">Year of manufacture</span>
                <select className="input" value={year} onChange={(e) => setYear(+e.target.value)}>
                  {Array.from({ length: 20 }, (_, i) => 2024 - i).map((y) => <option key={y}>{y}</option>)}
                </select>
              </label>
              <label><span className="label">Mileage (km)</span><input className="input" type="number" inputMode="numeric" value={km} onChange={(e) => setKm(+e.target.value)} /></label>
              <label className="sm:col-span-2"><span className="label">Registration no.</span><input className="input" placeholder="e.g. CAB-1234 (used only for ownership check)" /></label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <span className="label">Overall condition</span>
              <div className="grid grid-cols-3 gap-3">
                {["Excellent", "Good", "Fair"].map((c) => (
                  <button key={c} type="button" onClick={() => setCond(c)} aria-pressed={cond === c}
                    className={`rounded-xl border-2 p-3 text-sm font-medium ${cond === c ? "border-brand-600 bg-brand-50" : "border-slate-200"}`}>{c}</button>
                ))}
              </div>
            </div>
            <fieldset className="grid gap-2 sm:grid-cols-2">
              <legend className="label">Anything we should know?</legend>
              {["Accident history", "Engine / gearbox repairs", "Repainted panels", "Outstanding lease", "Modified parts", "Service records available"].map((x) => (
                <label key={x} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <input type="checkbox" className="accent-brand-600" /> {x}
                </label>
              ))}
            </fieldset>
            <label className="flex items-center gap-3 rounded-xl bg-brand-50 p-3 text-sm">
              <input type="checkbox" checked={tradeIn} onChange={(e) => setTradeIn(e.target.checked)} className="accent-brand-600" />
              I want to trade this in against another vehicle (+2% trade-in bonus)
            </label>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-sm text-slate-600">Add 4–12 photos. Guided shots get a tighter estimate.</p>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {["Front ¾", "Rear ¾", "Left side", "Right side", "Dashboard / meter", "Engine bay", "CR book", "Interior"].map((s) => (
                <label key={s} className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-center text-xs text-slate-500 hover:border-brand-500">
                  <Camera className="size-5" aria-hidden />
                  {s}
                  <input type="file" accept="image/*" capture="environment" className="sr-only" />
                </label>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Upload className="size-4" aria-hidden /> Uploads are virus-scanned, EXIF/GPS stripped and stored encrypted.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="label">Full name</span><input className="input" autoComplete="name" /></label>
            <label><span className="label">Mobile (OTP verification)</span><input className="input" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" /></label>
            <label><span className="label">Nearest branch</span>
              <select className="input">{branches.map((b) => <option key={b}>{b}</option>)}</select>
            </label>
            <label><span className="label">Preferred inspection</span>
              <select className="input"><option>At branch</option><option>At my home (+Rs 1,500)</option></select>
            </label>
            <p className="flex items-start gap-2 text-xs text-slate-500 sm:col-span-2">
              <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              We only use your details to process this valuation. Retained 90 days unless you sell to us.
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <p className="text-sm text-slate-500">Your instant estimate</p>
            <p className="mt-2 text-3xl font-bold">{formatLKR(range[0])} – {formatLKR(range[1])}</p>
            {tradeIn && <p className="mt-1 text-sm text-emerald-700">+ {formatLKR(Math.round(range[1] * 0.02))} trade-in bonus</p>}
            <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
              Final offer after a 30-minute inspection. Offer valid 7 days. Payment by bank transfer on handover of CR + transfer papers (MTA 6/8).
            </p>
            <button className="btn-primary mt-6">Book free inspection</button>
          </div>
        )}

        <div className="mt-8 flex justify-between border-t border-slate-100 pt-5">
          <button className="btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ChevronLeft className="size-4" aria-hidden /> Back
          </button>
          {step < steps.length - 1 && (
            <button className="btn-primary" onClick={() => setStep(step + 1)}>
              {step === steps.length - 2 ? "See estimate" : "Continue"} <ChevronRight className="size-4" aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
