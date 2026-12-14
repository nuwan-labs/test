"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bell, SlidersHorizontal, X } from "lucide-react";
import { VehicleCard } from "@/components/vehicle-card";
import { branches, categories, formatLKR, type CategoryId, type Vehicle } from "@/lib/data";

type Sort = "recommended" | "price-asc" | "price-desc" | "year-desc" | "km-asc";

export function Browser({ all }: { all: Vehicle[] }) {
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
        <span className="label">Keyword</span>
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Make, model, variant" />
      </div>
      <div>
        <span className="label">Max price — {formatLKR(maxPrice, true)}</span>
        <input
          type="range" min={300_000} max={12_000_000} step={50_000} value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-brand-600"
          aria-label="Maximum price"
        />
      </div>
      <div>
        <span className="label">Year from — {minYear}</span>
        <input
          type="range" min={2005} max={2024} value={minYear}
          onChange={(e) => setMinYear(+e.target.value)} className="w-full accent-brand-600"
          aria-label="Minimum year"
        />
      </div>
      <fieldset>
        <legend className="label">Fuel</legend>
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
                {f}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <span className="label">Transmission</span>
        <select className="input" value={trans} onChange={(e) => setTrans(e.target.value)}>
          <option value="any">Any</option>
          <option>Auto</option>
          <option>Manual</option>
        </select>
      </div>
      <div>
        <span className="label">Branch</span>
        <select className="input" value={loc} onChange={(e) => setLoc(e.target.value)}>
          <option value="any">All branches</option>
          {branches.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>
    </div>
  );

  return (
    <div className="mt-6">
      {/* Category pills */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {[{ id: "all", plural: "All", enabled: true }, ...categories].map((c) => (
          <button
            key={c.id}
            disabled={!c.enabled}
            onClick={() => setCat(c.id as CategoryId | "all")}
            className={`chip shrink-0 border px-4 py-2 text-sm ${
              cat === c.id ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 bg-white text-slate-700"
            } disabled:opacity-40`}
          >
            {c.plural}
            {!c.enabled && " (soon)"}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="card hidden h-fit p-5 lg:block" aria-label="Filters">{filters}</aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <p className="mr-auto text-sm text-slate-600">
              <b className="text-slate-900">{results.length}</b> vehicles
            </p>
            <button className="btn-secondary lg:hidden" onClick={() => setOpen(true)}>
              <SlidersHorizontal className="size-4" aria-hidden /> Filters
            </button>
            <button className="btn-secondary" onClick={() => setSaved(true)} disabled={saved}>
              <Bell className="size-4" aria-hidden /> {saved ? "Alert saved" : "Save search"}
            </button>
            <label className="sr-only" htmlFor="sort">Sort</label>
            <select id="sort" className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="recommended">Best inspected</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="year-desc">Newest</option>
              <option value="km-asc">Lowest mileage</option>
            </select>
          </div>

          {results.length === 0 ? (
            <div className="card p-10 text-center text-slate-500">
              No matches. Try widening the price or year range — or save this search to get notified.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((v) => <VehicleCard key={v.id} v={v} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button className="absolute inset-0 bg-slate-900/40" aria-label="Close filters" onClick={() => setOpen(false)} />
          <div className="pb-safe absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold">Filters</p>
              <button className="btn-ghost p-2" onClick={() => setOpen(false)} aria-label="Close"><X className="size-5" /></button>
            </div>
            {filters}
            <button className="btn-primary mt-6 w-full" onClick={() => setOpen(false)}>
              Show {results.length} vehicles
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
