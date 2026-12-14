"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bell, SlidersHorizontal, X } from "lucide-react";
import { VehicleCard } from "@/components/vehicle-card";
import { branches, categories, type CategoryId, type Vehicle } from "@/lib/data";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fmt, money, tv, type CardText } from "@/i18n/values";

type Sort = "recommended" | "price-asc" | "price-desc" | "year-desc" | "km-asc";

export function Browser({ all, lang, t, card }: { all: Vehicle[]; lang: Locale; t: Dictionary["browse"]; card: CardText }) {
  const vals = card.values;
  const sp = useSearchParams();
  const [cat, setCat] = useState<CategoryId | "all">((sp.get("c") as CategoryId) ?? "all");
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [maxPrice, setMaxPrice] = useState(12_000_000);
  const [minYear, setMinYear] = useState(2010);
  const [fuel, setFuel] = useState<string[]>([]);
  const [trans, setTrans] = useState<string>("any");
  const [loc, setLoc] = useState<string>("any");
  const [sort, setSort] = useState<Sort>("recommended");
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const r = all.filter(
      (v) =>
        (cat === "all" || v.category === cat) &&
        (!needle || `${v.year} ${v.make} ${v.model} ${v.variant}`.toLowerCase().includes(needle)) &&
        v.price <= maxPrice &&
        v.year >= minYear &&
        (fuel.length === 0 || fuel.includes(v.fuel)) &&
        (trans === "any" || v.transmission === trans) &&
        (loc === "any" || v.location === loc),
    );
    const s = [...r];
    if (sort === "price-asc") s.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") s.sort((a, b) => b.price - a.price);
    if (sort === "year-desc") s.sort((a, b) => b.year - a.year);
    if (sort === "km-asc") s.sort((a, b) => a.mileage - b.mileage);
    if (sort === "recommended") s.sort((a, b) => b.inspectionScore - a.inspectionScore);
    return s;
  }, [all, cat, q, maxPrice, minYear, fuel, trans, loc, sort]);

  const filters = (
    <div className="space-y-6">
      <div>
        <span className="label">{t.keyword}</span>
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.keywordPlaceholder} />
      </div>
      <div>
        <span className="label">{fmt(t.maxPrice, { value: money(card.currency, maxPrice, true) })}</span>
        <input
          type="range" min={300_000} max={12_000_000} step={50_000} value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-brand-600"
          aria-label={t.maxPriceAria}
        />
      </div>
      <div>
        <span className="label">{fmt(t.yearFrom, { value: minYear })}</span>
        <input
          type="range" min={2005} max={2024} value={minYear}
          onChange={(e) => setMinYear(+e.target.value)} className="w-full accent-brand-600"
          aria-label={t.yearFromAria}
        />
      </div>
      <fieldset>
        <legend className="label">{t.fuel}</legend>
        <div className="flex flex-wrap gap-2">
          {["Petrol", "Diesel", "Hybrid", "Electric"].map((f) => {
            const on = fuel.includes(f);
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFuel(on ? fuel.filter((x) => x !== f) : [...fuel, f])}
                className={`chip border px-3 py-1.5 ${on ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-300 text-slate-600"}`}
              >
                {tv(vals.fuel, f)}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <span className="label">{t.transmission}</span>
        <select className="input" value={trans} onChange={(e) => setTrans(e.target.value)}>
          <option value="any">{t.any}</option>
          <option value="Auto">{vals.transmission.Auto}</option>
          <option value="Manual">{vals.transmission.Manual}</option>
        </select>
      </div>
      <div>
        <span className="label">{t.branch}</span>
        <select className="input" value={loc} onChange={(e) => setLoc(e.target.value)}>
          <option value="any">{t.allBranches}</option>
          {branches.map((b) => <option key={b} value={b}>{tv(vals.branch, b)}</option>)}
        </select>
      </div>
    </div>
  );

  return (
    <div className="mt-6">
      {/* Category pills */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {[{ id: "all" as const, enabled: true }, ...categories].map((c) => (
          <button
            key={c.id}
            disabled={!c.enabled}
            onClick={() => setCat(c.id as CategoryId | "all")}
            className={`chip shrink-0 border px-4 py-2 text-sm ${
              cat === c.id ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 bg-white text-slate-700"
            } disabled:opacity-40`}
          >
            {c.id === "all" ? t.all : vals.category[c.id].plural}
            {!c.enabled && ` ${t.soon}`}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="card hidden h-fit p-5 lg:block" aria-label={t.filters}>{filters}</aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <p className="mr-auto text-sm text-slate-600">
              {fmt(t.count, { n: results.length })}
            </p>
            <button className="btn-secondary lg:hidden" onClick={() => setOpen(true)}>
              <SlidersHorizontal className="size-4" aria-hidden /> {t.filters}
            </button>
            <button className="btn-secondary" onClick={() => setSaved(true)} disabled={saved}>
              <Bell className="size-4" aria-hidden /> {saved ? t.alertSaved : t.saveSearch}
            </button>
            <label className="sr-only" htmlFor="sort">{t.sort}</label>
            <select id="sort" className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              {(Object.keys(t.sortOptions) as Sort[]).map((k) => (
                <option key={k} value={k}>{t.sortOptions[k]}</option>
              ))}
            </select>
          </div>

          {results.length === 0 ? (
            <div className="card p-10 text-center text-slate-500">
              {t.empty}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((x) => <VehicleCard key={x.id} v={x} lang={lang} t={card} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t.filters}>
          <button className="absolute inset-0 bg-slate-900/40" aria-label={t.closeFilters} onClick={() => setOpen(false)} />
          <div className="pb-safe absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold">{t.filters}</p>
              <button className="btn-ghost p-2" onClick={() => setOpen(false)} aria-label={t.close}><X className="size-5" /></button>
            </div>
            {filters}
            <button className="btn-primary mt-6 w-full" onClick={() => setOpen(false)}>
              {fmt(t.show, { n: results.length })}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
