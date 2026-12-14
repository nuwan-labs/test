import Link from "next/link";
import type { CSSProperties } from "react";
import { VehiclePhoto } from "./vehicle-photo";
import { Plate, Stamp } from "./signature";
import { getVehicle, vehicleTitle, type Vehicle } from "@/lib/data";
import { href, type Locale } from "@/i18n/config";
import { tv } from "@/i18n/values";
import type { Dictionary } from "@/i18n/dictionaries/en";

/*
 * Hero photos with the "inspection" effect: tiles wipe in, a Marigold scan line sweeps each listed vehicle
 * and its score tile pops in; the vehicle still in the workshop keeps scanning. Hover replays the scan.
 * Pure CSS (globals.css, .fx-*), disabled under prefers-reduced-motion.
 * Desktop: HeroMosaic (1 large + 2 small). Phones: HeroStrip (swipeable, snap-scrolling row).
 */

const vars = (v: Record<string, string>) => v as CSSProperties;
// Same `sizes` for the lead photo in both layouts, so the preload resolves to one file.
const LEAD_SIZES = "(min-width: 768px) 50vw, 88vw";

const heroVehicles = () => ({
  lead: getVehicle("v-1004")!, // listed
  workshop: getVehicle("v-2004")!, // in inspection, not public yet
  second: getVehicle("v-3002")!, // listed
});

type TileProps = {
  v: Vehicle;
  lang: Locale;
  t: Dictionary;
  className?: string;
  sizes: string;
  preload?: boolean;
  /** seconds after load: reveal, scan start */
  reveal: number;
  scan: number;
  kb: "a" | "b";
  index?: string;
};

function Counter({ index }: { index?: string }) {
  return index ? (
    <span className="absolute top-0 right-0 bg-brand-950/90 px-2 py-1 font-mono text-[11px] text-slate-200">{index}</span>
  ) : null;
}

/** A listed vehicle: links to its page, scans once, then shows its score. */
function ListedTile({ v, lang, t, className = "", sizes, preload, reveal, scan, kb, index }: TileProps) {
  return (
    <Link
      href={href(lang, `/vehicles/${v.id}`)}
      className={`group fx-reveal relative overflow-hidden ${className}`}
      style={vars({ "--fx-reveal-delay": `${reveal}s` })}
    >
      <VehiclePhoto id={v.id} category={v.category} color={v.colorHex} alt={vehicleTitle(v)} preload={preload} sizes={sizes} className={`fx-kb-${kb} h-full`} />
      <span className="fx-scan fx-scan-once" style={vars({ "--fx-delay": `${scan}s` })} aria-hidden />
      <Counter index={index} />
      <span
        className="fx-rise absolute bottom-0 left-0 flex max-w-[calc(100%-3.5rem)] items-center gap-2 bg-brand-950/90 px-3 py-2 text-xs text-white"
        style={vars({ "--fx-delay": `${scan + 0.2}s` })}
      >
        <Plate>{v.stockNo}</Plate>
        <span className="truncate">{vehicleTitle(v)}</span>
      </span>
      <Stamp score={v.inspectionScore} label={t.card.checked} className="fx-pop absolute right-0 bottom-0" style={vars({ "--fx-delay": `${scan + 1.2}s` })} />
    </Link>
  );
}

/** A vehicle still in the workshop: not public yet, so no link; scans in a loop. */
function WorkshopTile({ v, t, className = "", sizes, reveal, scan, kb, index }: TileProps) {
  return (
    <div className={`fx-reveal relative overflow-hidden ${className}`} style={vars({ "--fx-reveal-delay": `${reveal}s` })}>
      <VehiclePhoto id={v.id} category={v.category} color={v.colorHex} alt={vehicleTitle(v)} sizes={sizes} className={`fx-kb-${kb} h-full`} />
      <span className="fx-scan fx-scan-loop" aria-hidden />
      <Counter index={index} />
      <span
        className="fx-rise absolute top-0 left-0 flex items-center gap-2 bg-accent-400 px-2.5 py-1.5 text-xs text-brand-950"
        style={vars({ "--fx-delay": `${scan}s` })}
      >
        <span className="fx-pulse size-2 rounded-full bg-stamp" aria-hidden />
        {t.home.heroInspecting}
      </span>
      <span className="fx-rise absolute bottom-0 left-0 bg-brand-950/90 px-3 py-2 text-xs text-slate-200" style={vars({ "--fx-delay": `${scan + 0.1}s` })}>
        {tv(t.values.branch, v.location)}
      </span>
    </div>
  );
}

/** Tablet / desktop: one large photo over two small ones, filling the right half of the leadspace. */
export function HeroMosaic({ lang, t }: { lang: Locale; t: Dictionary }) {
  const { lead, workshop, second } = heroVehicles();
  const small = "(min-width: 768px) 25vw, 1px";
  return (
    <div className="relative hidden grid-cols-2 grid-rows-[3fr_2fr] gap-px bg-brand-900 md:grid">
      <ListedTile v={lead} lang={lang} t={t} sizes={LEAD_SIZES} preload reveal={0} scan={0.7} kb="a" className="col-span-2 min-h-64" />
      <WorkshopTile v={workshop} lang={lang} t={t} sizes={small} reveal={0.15} scan={1.1} kb="b" className="min-h-40" />
      <ListedTile v={second} lang={lang} t={t} sizes={small} reveal={0.3} scan={1.2} kb="a" className="min-h-40" />
    </div>
  );
}

/** Phones: full-bleed, swipeable row; the next photo peeks in so it reads as a carousel. */
export function HeroStrip({ lang, t }: { lang: Locale; t: Dictionary }) {
  const { lead, workshop, second } = heroVehicles();
  const tile = "aspect-[16/10] w-[88%] shrink-0 snap-start";
  return (
    <div
      className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
      aria-label={t.home.featured}
      role="region"
      tabIndex={0}
    >
      <ListedTile v={lead} lang={lang} t={t} sizes={LEAD_SIZES} preload reveal={0.1} scan={0.8} kb="a" index="01/03" className={tile} />
      <WorkshopTile v={workshop} lang={lang} t={t} sizes="88vw" reveal={0.25} scan={1.1} kb="b" index="02/03" className={tile} />
      <ListedTile v={second} lang={lang} t={t} sizes="88vw" reveal={0.4} scan={1.4} kb="a" index="03/03" className={tile} />
    </div>
  );
}
