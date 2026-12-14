"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fmt, money } from "@/i18n/values";

// Indicative only — real rates come from partner financiers via the Finance service.
export function FinanceCalculator({
  price,
  compact = false,
  t,
  currency,
}: {
  price: number;
  compact?: boolean;
  t: Dictionary["calc"];
  currency: string;
}) {
  const [vehiclePrice, setVehiclePrice] = useState(price);
  const [downPct, setDownPct] = useState(30);
  const [years, setYears] = useState(5);
  const rate = 14.5; // % p.a. placeholder
  const principal = vehiclePrice * (1 - downPct / 100);
  const r = rate / 100 / 12;
  const n = years * 12;
  const emi = principal > 0 ? (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1) : 0;

  return (
    <div className={compact ? "" : "card p-5"}>
      {!compact && <p className="font-semibold">{t.title}</p>}
      <div className="mt-3 space-y-4 text-sm">
        {price === 0 && (
          <label className="block">
            <span className="label">{t.vehiclePrice}</span>
            <input className="input" type="number" inputMode="numeric" value={vehiclePrice}
              onChange={(e) => setVehiclePrice(Math.max(0, +e.target.value))} />
          </label>
        )}
        <label className="block">
          <span className="label">
            {fmt(t.down, { pct: downPct, amount: money(currency, Math.round((vehiclePrice * downPct) / 100)) })}
          </span>
          <input type="range" min={10} max={70} value={downPct} onChange={(e) => setDownPct(+e.target.value)} className="w-full accent-brand-600" />
        </label>
        <div>
          <span className="label">{t.term}</span>
          <div className="grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5].map((y) => (
              <button key={y} type="button" aria-pressed={years === y} onClick={() => setYears(y)}
                className={`rounded-lg border py-1.5 text-sm font-medium ${years === y ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-300 text-slate-600"}`}>
                {fmt(t.years, { n: y })}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-brand-50 p-4">
          <p className="text-xs text-brand-700">{t.monthly}</p>
          <p className="text-2xl font-semibold text-brand-900">{money(currency, Math.round(emi))}</p>
          <p className="mt-1 text-xs text-slate-500">{fmt(t.note, { rate, n })}</p>
        </div>
      </div>
    </div>
  );
}
