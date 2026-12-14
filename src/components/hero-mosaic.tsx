import Link from "next/link";
import type { CSSProperties } from "react";
import { VehiclePhoto } from "./vehicle-photo";
import { Plate, Stamp } from "./signature";
import { getVehicle, vehicleTitle, type Vehicle } from "@/lib/data";
import { href, type Locale } from "@/i18n/config";
import { tv } from "@/i18n/values";
import type { Dictionary } from "@/i18n/dictionaries/en";

const delay = (s: number) => ({ "--fx-delay": `${s}s` }) as CSSProperties;

/**
 * Hero photo mosaic with the "inspection" effect: tiles wipe in, a Marigold scan line sweeps each listed
 * vehicle and its score tile pops in; the vehicle still in the workshop keeps scanning. Hover replays the scan.
 * Pure CSS (see globals.css, .fx-*), disabled under prefers-reduced-motion.
 */
export function HeroMosaic({ lang, t }: { lang: Locale; t: Dictionary }) {
  const big = getVehicle("v-1004")!; // listed
  const workshop = getVehicle("v-2004")!; // in inspection, not public yet
  const small = getVehicle("v-3002")!; // listed

  const caption = (v: Vehicle, d: number) => (
    <span className="fx-rise absolute bottom-0 left-0 flex max-w-[calc(100%-3.5rem)] items-center gap-2 bg-brand-950/90 px-3 py-2 text-xs text-white" style={delay(d)}>
      <Plate>{v.stockNo}</Plate>
      <span className="truncate">{vehicleTitle(v)}</span>
    </span>
  );

  return (
    <div className="relative hidden grid-cols-2 grid-rows-[3fr_2fr] gap-px bg-brand-900 md:grid">
      <Link href={href(lang, `/vehicles/${big.id}`)} className="group fx-reveal relative col-span-2 min-h-64 overflow-hidden">
        <VehiclePhoto id={big.id} category={big.category} color={big.colorHex} alt={vehicleTitle(big)} preload sizes="(min-width: 768px) 50vw, 1px" className="fx-kb-a h-full" />
        <span className="fx-scan fx-scan-once" style={delay(0.7)} aria-hidden />
        {caption(big, 0.9)}
        <Stamp score={big.inspectionScore} label={t.card.checked} className="fx-pop absolute right-0 bottom-0" style={delay(1.9)} />
      </Link>

      <div className="fx-reveal relative min-h-40 overflow-hidden" style={{ "--fx-reveal-delay": "150ms" } as CSSProperties}>
        <VehiclePhoto id={workshop.id} category={workshop.category} color={workshop.colorHex} alt={vehicleTitle(workshop)} sizes="(min-width: 768px) 25vw, 1px" className="fx-kb-b h-full" />
        <span className="fx-scan fx-scan-loop" aria-hidden />
        <span className="fx-rise absolute top-0 left-0 flex items-center gap-2 bg-accent-400 px-2.5 py-1.5 text-xs text-brand-950" style={delay(1.1)}>
          <span className="fx-pulse size-2 rounded-full bg-stamp" aria-hidden />
          {t.home.heroInspecting}
        </span>
        <span className="fx-rise absolute bottom-0 left-0 bg-brand-950/90 px-3 py-2 text-xs text-slate-200" style={delay(1.2)}>
          {tv(t.values.branch, workshop.location)}
        </span>
      </div>

      <Link href={href(lang, `/vehicles/${small.id}`)} className="group fx-reveal relative min-h-40 overflow-hidden" style={{ "--fx-reveal-delay": "300ms" } as CSSProperties}>
        <VehiclePhoto id={small.id} category={small.category} color={small.colorHex} alt={vehicleTitle(small)} sizes="(min-width: 768px) 25vw, 1px" className="fx-kb-a h-full" />
        <span className="fx-scan fx-scan-once" style={delay(1.2)} aria-hidden />
        {caption(small, 1.3)}
        <Stamp score={small.inspectionScore} label={t.card.checked} className="fx-pop absolute right-0 bottom-0" style={delay(2.3)} />
      </Link>
    </div>
  );
}
