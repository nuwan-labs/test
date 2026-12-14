import Link from "next/link";
import { ArrowRight, BadgeCheck, Fuel, Gauge, MapPin, Settings2 } from "lucide-react";
import { VehiclePhoto } from "./vehicle-photo";
import { Plate, Stamp } from "./signature";
import { formatKm, vehicleTitle, type Vehicle } from "@/lib/data";
import { fmt, href, type Locale } from "@/i18n/config";
import { money, tv, type CardText } from "@/i18n/values";

/** Carbon clickable tile: photo, score tile on the photo edge, plate + specs, price row with arrow. */
export function VehicleCard({ v, lang, t }: { v: Vehicle; lang: Locale; t: CardText }) {
  const reserved = v.status === "Reserved";
  const title = vehicleTitle(v);
  return (
    <Link
      href={href(lang, `/vehicles/${v.id}`)}
      className="card group flex min-w-0 flex-col transition-colors hover:border-brand-600 hover:bg-slate-50"
    >
      <div className="relative">
        <VehiclePhoto
          id={v.id}
          category={v.category}
          color={v.colorHex}
          className="aspect-[16/9] w-full"
          alt={fmt(t.card.photoAlt, { title })}
        />
        <div className="absolute top-0 left-0 flex flex-wrap">
          {v.badges.slice(0, 2).map((b) => (
            <span
              key={b}
              className={`inline-flex min-h-6 items-center gap-1 px-2 text-xs ${
                b === "Certified"
                  ? "bg-brand-600 text-white"
                  : b === "Price drop"
                    ? "bg-accent-400 text-brand-950"
                    : b === "Reserved"
                      ? "bg-ink text-white"
                      : "bg-white text-ink"
              }`}
            >
              {b === "Certified" && <BadgeCheck className="size-3.5" aria-hidden />}
              {tv(t.values.badge, b)}
            </span>
          ))}
        </div>
        {v.inspectionScore > 0 && (
          <Stamp score={v.inspectionScore} label={t.card.checked} className="absolute right-0 bottom-0" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex min-w-0 items-center gap-2">
          <Plate>{v.stockNo}</Plate>
          <p className="truncate text-xs text-slate-500">{v.variant}</p>
        </div>
        <h3 className="mt-2 text-lg leading-snug text-ink group-hover:text-brand-700">{title}</h3>
        <div className="mt-3 mb-4 grid grid-cols-3 gap-2 text-xs text-slate-600">
          <span className="flex min-w-0 items-center gap-1"><Gauge className="size-3.5 shrink-0" aria-hidden /><span className="truncate">{formatKm(v.mileage)}</span></span>
          <span className="flex min-w-0 items-center gap-1"><Fuel className="size-3.5 shrink-0" aria-hidden /><span className="truncate">{tv(t.values.fuel, v.fuel)}</span></span>
          <span className="flex min-w-0 items-center gap-1"><Settings2 className="size-3.5 shrink-0" aria-hidden /><span className="truncate">{tv(t.values.transmission, v.transmission)}</span></span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-200 pt-3">
          <div className="min-w-0">
            <p className={`text-xl whitespace-nowrap ${reserved ? "text-slate-400 line-through" : "font-semibold text-ink"}`}>
              {money(t.currency, v.price)}
            </p>
            <p className="text-xs text-slate-500">
              {fmt(t.card.lease, { amount: money(t.currency, Math.round(v.price * 0.7 * 0.0233), true) })}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="size-3.5" aria-hidden />
              {tv(t.values.branch, v.location)}
            </p>
          </div>
          <ArrowRight className="size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" aria-hidden />
        </div>
      </div>
    </Link>
  );
}
