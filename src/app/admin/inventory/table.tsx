"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, MoreHorizontal } from "lucide-react";
import { StatusChip } from "@/components/status";
import { VehiclePhoto } from "@/components/vehicle-photo";
import { formatKm, formatLKR, vehicleTitle, type Vehicle, type VehicleStatus } from "@/lib/data";

const tabs: (VehicleStatus | "All")[] = ["All", "Draft", "Inspection", "Reconditioning", "Listed", "Reserved", "Sold"];

export function InventoryTable({ rows }: { rows: Vehicle[] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string[]>([]);
  const [showCost, setShowCost] = useState(false);

  const data = useMemo(
    () =>
      rows.filter(
        (v) =>
          (tab === "All" || v.status === tab) &&
          `${v.stockNo} ${vehicleTitle(v)} ${v.regNo}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [rows, tab, q],
  );

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 p-3">
        <div className="-mx-1 flex gap-1 overflow-x-auto px-1">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium ${tab === t ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
              {t} <span className="ml-1 text-xs opacity-60">{t === "All" ? rows.length : rows.filter((r) => r.status === t).length}</span>
            </button>
          ))}
        </div>
        <input className="input ml-auto w-full sm:w-64" placeholder="Search stock / reg / model" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search inventory" />
        <button className="btn-ghost text-xs" onClick={() => setShowCost(!showCost)} aria-pressed={showCost}>
          {showCost ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />} Cost &amp; margin
        </button>
      </div>

      {sel.length > 0 && (
        <div className="flex items-center gap-2 bg-brand-50 px-4 py-2 text-sm">
          <b>{sel.length} selected</b>
          <button className="btn-ghost py-1 text-xs">Publish</button>
          <button className="btn-ghost py-1 text-xs">Transfer branch</button>
          <button className="btn-ghost py-1 text-xs">Adjust price…</button>
          <button className="btn-ghost py-1 text-xs" onClick={() => setSel([])}>Clear</button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-slate-50">
            <tr>
              <th className="th w-10">
                <input type="checkbox" aria-label="Select all" className="accent-brand-600"
                  checked={sel.length === data.length && data.length > 0}
                  onChange={(e) => setSel(e.target.checked ? data.map((d) => d.id) : [])} />
              </th>
              <th className="th">Vehicle</th>
              <th className="th">Status</th>
              <th className="th">Branch</th>
              <th className="th text-right">Mileage</th>
              <th className="th text-right">Days</th>
              <th className="th text-right">Insp.</th>
              {showCost && <th className="th text-right">Cost</th>}
              <th className="th text-right">List price</th>
              {showCost && <th className="th text-right">Margin</th>}
              <th className="th w-10"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((v) => {
              const margin = v.price ? ((v.price - v.cost) / v.price) * 100 : 0;
              return (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="td">
                    <input type="checkbox" aria-label={`Select ${v.stockNo}`} className="accent-brand-600" checked={sel.includes(v.id)}
                      onChange={(e) => setSel(e.target.checked ? [...sel, v.id] : sel.filter((x) => x !== v.id))} />
                  </td>
                  <td className="td">
                    <div className="flex items-center gap-3">
                      <VehiclePhoto id={v.id} category={v.category} color={v.colorHex} alt="" sizes="64px" className="h-10 w-16 shrink-0 rounded-md" />
                      <div>
                        <p className="font-medium text-slate-900">
                          {v.status === "Listed" || v.status === "Reserved" ? <Link href={`/en/vehicles/${v.id}`} className="hover:underline">{vehicleTitle(v)}</Link> : vehicleTitle(v)}
                        </p>
                        <p className="font-mono text-xs text-slate-500">{v.stockNo} · {v.regNo}</p>
                      </div>
                    </div>
                  </td>
                  <td className="td"><StatusChip s={v.status} /></td>
                  <td className="td">{v.location}</td>
                  <td className="td text-right tabular-nums">{formatKm(v.mileage)}</td>
                  <td className={`td text-right tabular-nums ${v.daysInStock > 60 ? "font-semibold text-amber-700" : ""}`}>{v.daysInStock}</td>
                  <td className="td text-right tabular-nums">{v.inspectionScore || "—"}</td>
                  {showCost && <td className="td text-right tabular-nums">{v.cost ? formatLKR(v.cost) : "—"}</td>}
                  <td className="td text-right font-medium tabular-nums">{v.price ? formatLKR(v.price) : "—"}</td>
                  {showCost && <td className="td text-right tabular-nums">{v.price ? `${margin.toFixed(1)}%` : "—"}</td>}
                  <td className="td"><button className="btn-ghost p-1.5" aria-label={`Actions for ${v.stockNo}`}><MoreHorizontal className="size-4" /></button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
        Cost &amp; margin columns are permission-gated (Pricing &amp; cost: read) and every reveal is audit-logged.
      </p>
    </div>
  );
}
