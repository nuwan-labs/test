import Link from "next/link";
import { BadgeCheck, Fuel, Gauge, MapPin, Settings2 } from "lucide-react";
import { VehicleArt } from "./vehicle-art";
import { formatKm, formatLKR, vehicleTitle, type Vehicle } from "@/lib/data";

export function VehicleCard({ v }: { v: Vehicle }) {
  const reserved = v.status === "Reserved";
  return (
    <Link
      href={`/vehicles/${v.id}`}
      className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative">
        <VehicleArt
          category={v.category}
          color={v.colorHex}
          className="aspect-[16/9] w-full"
          label={`${vehicleTitle(v)} in ${v.color}`}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {v.badges.slice(0, 2).map((b) => (
            <span
              key={b}
              className={`chip ${
                b === "Certified"
                  ? "bg-emerald-600 text-white"
                  : b === "Price drop"
                    ? "bg-accent-400 text-slate-900"
                    : b === "Reserved"
                      ? "bg-slate-900 text-white"
                      : "bg-white/90 text-slate-800"
              }`}
            >
              {b === "Certified" && <BadgeCheck className="size-3.5" aria-hidden />}
              {b}
            </span>
          ))}
        </div>
        {v.inspectionScore > 0 && (
          <span className="chip absolute right-3 top-3 bg-white/90 text-slate-800">
            {v.inspectionScore}/100
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-slate-500">{v.variant}</p>
        <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">{vehicleTitle(v)}</h3>
        <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-slate-600">
          <span className="flex items-center gap-1"><Gauge className="size-3.5" aria-hidden />{formatKm(v.mileage)}</span>
          <span className="flex items-center gap-1"><Fuel className="size-3.5" aria-hidden />{v.fuel}</span>
          <span className="flex items-center gap-1"><Settings2 className="size-3.5" aria-hidden />{v.transmission}</span>
        </div>
        <div className="mt-3 flex items-end justify-between border-t border-slate-100 pt-3">
          <div>
            <p className={`text-lg font-bold ${reserved ? "text-slate-400 line-through" : "text-slate-900"}`}>
              {formatLKR(v.price)}
            </p>
            <p className="text-xs text-slate-500">
              or ~{formatLKR(Math.round((v.price * 0.7 * 0.0233)), true)}/mo lease
            </p>
          </div>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="size-3.5" aria-hidden />
            {v.location}
          </span>
        </div>
      </div>
    </Link>
  );
}
