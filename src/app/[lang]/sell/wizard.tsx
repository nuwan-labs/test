"use client";

import { useState } from "react";
import { Camera, Check, ChevronLeft, ChevronRight, Lock, Upload } from "lucide-react";
import { VehiclePhoto } from "@/components/vehicle-photo";
import { categories, branches, type CategoryId } from "@/lib/data";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fmt, money, tv, type Values } from "@/i18n/values";

const categoryPhoto: Record<string, string> = { bike: "v-3001", "three-wheeler": "v-2001", car: "v-1002" };
type Condition = "Excellent" | "Good" | "Fair";

export function SellWizard({ t, values, currency }: { t: Dictionary["sell"]; values: Values; currency: string }) {
  const steps = t.steps;
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState<CategoryId>("car");
  const [year, setYear] = useState(2017);
  const [km, setKm] = useState(60000);
  const [cond, setCond] = useState<Condition>("Good");
  const [tradeIn, setTradeIn] = useState(false);

  const base = cat === "car" ? 6_000_000 : cat === "three-wheeler" ? 1_250_000 : 520_000;
  const factor = (1 - (2024 - year) * 0.045) * (1 - km / 1_000_000) * (cond === "Excellent" ? 1.06 : cond === "Fair" ? 0.9 : 1);
  const mid = Math.max(base * factor, base * 0.25);
  const range: [number, number] = [Math.round((mid * 0.95) / 5000) * 5000, Math.round((mid * 1.03) / 5000) * 5000];

  return (
    <div className="mt-6">
      {/* Stepper */}
      <ol className="flex items-center gap-2" aria-label={t.progress}>
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${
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
              <span className="label">{t.vehicleType}</span>
              <div className="grid grid-cols-3 gap-3">
                {categories.filter((c) => c.enabled).map((c) => (
                  <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id}
                    className={`overflow-hidden rounded-xl border-2 text-sm font-medium ${cat === c.id ? "border-brand-600" : "border-transparent bg-slate-50"}`}>
                    <VehiclePhoto id={categoryPhoto[c.id]} category={c.id} color="#12644a" alt="" sizes="200px" className="aspect-[16/9] w-full" />
                    <span className="block px-1 py-2">{values.category[c.id].label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="label">{t.make}</span><input className="input" placeholder={cat === "car" ? "Toyota" : cat === "bike" ? "Honda" : "Bajaj"} /></label>
              <label><span className="label">{t.model}</span><input className="input" placeholder={cat === "car" ? "Aqua" : cat === "bike" ? "Dio" : "RE"} /></label>
              <label><span className="label">{t.year}</span>
                <select className="input" value={year} onChange={(e) => setYear(+e.target.value)}>
                  {Array.from({ length: 20 }, (_, i) => 2024 - i).map((y) => <option key={y}>{y}</option>)}
                </select>
              </label>
              <label><span className="label">{t.mileage}</span><input className="input" type="number" inputMode="numeric" value={km} onChange={(e) => setKm(+e.target.value)} /></label>
              <label className="sm:col-span-2"><span className="label">{t.reg}</span><input className="input" placeholder={t.regPlaceholder} /></label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <span className="label">{t.overall}</span>
              <div className="grid grid-cols-3 gap-3">
                {(["Excellent", "Good", "Fair"] as const).map((c) => (
                  <button key={c} type="button" onClick={() => setCond(c)} aria-pressed={cond === c}
                    className={`rounded-xl border-2 p-3 text-sm font-medium ${cond === c ? "border-brand-600 bg-brand-50" : "border-slate-200"}`}>{t.conditions[c]}</button>
                ))}
              </div>
            </div>
            <fieldset className="grid gap-2 sm:grid-cols-2">
              <legend className="label">{t.anything}</legend>
              {t.issues.map((x) => (
                <label key={x} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <input type="checkbox" className="accent-brand-600" /> {x}
                </label>
              ))}
            </fieldset>
            <label className="flex items-center gap-3 rounded-xl bg-brand-50 p-3 text-sm">
              <input type="checkbox" checked={tradeIn} onChange={(e) => setTradeIn(e.target.checked)} className="accent-brand-600" />
              {t.tradeIn}
            </label>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-sm text-slate-600">{t.photosHint}</p>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {t.shots.map((s) => (
                <label key={s} className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-center text-xs text-slate-500 hover:border-brand-500">
                  <Camera className="size-5" aria-hidden />
                  {s}
                  <input type="file" accept="image/*" capture="environment" className="sr-only" />
                </label>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Upload className="size-4 shrink-0" aria-hidden /> {t.uploads}
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="label">{t.fullName}</span><input className="input" autoComplete="name" /></label>
            <label><span className="label">{t.mobile}</span><input className="input" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" /></label>
            <label><span className="label">{t.nearest}</span>
              <select className="input">{branches.map((b) => <option key={b} value={b}>{tv(values.branch, b)}</option>)}</select>
            </label>
            <label><span className="label">{t.inspectionAt}</span>
              <select className="input"><option value="branch">{t.atBranch}</option><option value="home">{t.atHome}</option></select>
            </label>
            <p className="flex items-start gap-2 text-xs text-slate-500 sm:col-span-2">
              <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              {t.dataUse}
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <p className="text-sm text-slate-500">{t.estimate}</p>
            <p className="mt-2 text-3xl font-semibold">{money(currency, range[0])} – {money(currency, range[1])}</p>
            {tradeIn && <p className="mt-1 text-sm text-emerald-700">{fmt(t.bonus, { amount: money(currency, Math.round(range[1] * 0.02)) })}</p>}
            <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
              {t.finalOffer}
            </p>
            <button className="btn-primary mt-6">{t.book}</button>
          </div>
        )}

        <div className="mt-8 flex justify-between border-t border-slate-100 pt-5">
          <button className="btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ChevronLeft className="size-4" aria-hidden /> {t.back}
          </button>
          {step < steps.length - 1 && (
            <button className="btn-primary" onClick={() => setStep(step + 1)}>
              {step === steps.length - 2 ? t.seeEstimate : t.next} <ChevronRight className="size-4" aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
