import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ChevronLeft, CircleAlert, FileCheck2, MapPin, ShieldCheck } from "lucide-react";
import { VehiclePhoto } from "@/components/vehicle-photo";
import { LedgerRow, Plate, Stamp } from "@/components/signature";
import { VehicleCard } from "@/components/vehicle-card";
import { FinanceCalculator } from "@/components/finance-calculator";
import { ActionsPanel } from "./actions-panel";
import { formatKm, getVehicle, publicVehicles, vehicleTitle } from "@/lib/data";
import { photoCredits } from "@/lib/photos";
import { fmt, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { attrValue, cardText, money, tv } from "@/i18n/values";

export function generateStaticParams() {
  return publicVehicles.map((v) => ({ id: v.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/vehicles/[id]">): Promise<Metadata> {
  const { t } = await getDictionary();
  const v = getVehicle((await params).id);
  return { title: v ? `${vehicleTitle(v)} ${v.variant}` : t.detail.notFound };
}

const inspectionScores = [96, 88, 100, 92, 85, 90];

export default async function VehiclePage({ params }: PageProps<"/[lang]/vehicles/[id]">) {
  const { id } = await params;
  const { lang, t } = await getDictionary();
  const d = t.detail;
  const vals = t.values;
  const v = getVehicle(id);
  if (!v || !["Listed", "Reserved"].includes(v.status)) notFound();
  const similar = publicVehicles.filter((x) => x.category === v.category && x.id !== v.id).slice(0, 3);
  const title = vehicleTitle(v);
  const credit = photoCredits[v.id];
  const branch = tv(vals.branch, v.location);

  const specs: [string, string][] = [
    [d.spec.year, String(v.year)],
    [d.spec.mileage, formatKm(v.mileage)],
    [d.spec.fuel, tv(vals.fuel, v.fuel)],
    [d.spec.transmission, tv(vals.transmission, v.transmission)],
    [d.spec.engine, v.engineCc ? `${v.engineCc} cc` : d.spec.electric],
    [d.spec.colour, v.color],
    [d.spec.owners, String(v.owners)],
    ...Object.entries(v.attributes).map(([k, val]): [string, string] => [tv(vals.attrKey, k), attrValue(vals, val)]),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Link href={href(lang, "/vehicles")} className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900">
        <ChevronLeft className="size-4" aria-hidden /> {d.back}
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-6">
          {/* Gallery */}
          <figure className="card overflow-hidden">
            <VehiclePhoto
              id={v.id}
              category={v.category}
              color={v.colorHex}
              className="aspect-[16/9] w-full"
              alt={fmt(t.card.photoAlt, { title })}
              sizes="(min-width: 1024px) 60vw, 100vw"
              preload
            />
            <figcaption className="space-y-0.5 border-t border-slate-200 px-4 py-2 text-xs text-slate-500">
              <p>{d.photoNote}</p>
              {credit && (
                <p>
                  <a href={credit.source} className="underline" rel="noopener noreferrer" target="_blank">
                    {fmt(d.photoBy, { author: credit.author, license: credit.license })}
                  </a>
                </p>
              )}
            </figcaption>
          </figure>

          {/* Mobile price summary (purchase panel sits below content on small screens) */}
          <div className="card flex flex-wrap items-center justify-between gap-3 p-4 lg:hidden">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs text-slate-500"><Plate>{v.stockNo}</Plate> {branch}</p>
              <p className="mt-1">{title}</p>
              <p className="whitespace-nowrap text-xl font-semibold">{money(t.currency, v.price)}</p>
            </div>
            <a href="#buy" className="btn-primary max-w-full">{d.testDriveReserve}</a>
          </div>

          {/* Specs */}
          <section className="card p-5">
            <h2 className="text-xl">{d.specs}</h2>
            <dl className="mt-3 grid border-t border-slate-200 sm:grid-cols-2 sm:gap-x-8">
              <LedgerRow label={d.spec.registration} value={<Plate rear>{v.regNo}</Plate>} />
              {specs.map(([k, val]) => (
                <LedgerRow key={k} label={k} value={val} />
              ))}
            </dl>
          </section>

          {/* Inspection */}
          <section className="card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-xl">{d.inspection}</h2>
                <p className="mt-1 font-mono text-xs text-slate-500">{v.inspectionScore}/100 · {d.points}</p>
              </div>
              <Stamp score={v.inspectionScore} label={t.card.checked} />
            </div>
            <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
              {d.groups.map((g, i) => {
                const score = inspectionScores[i];
                return (
                  <li key={g.name} className="flex items-center gap-4 py-3">
                    {score >= 90 ? (
                      <CheckCircle2 className="size-5 shrink-0 text-brand-600" aria-label={d.good} />
                    ) : (
                      <CircleAlert className="size-5 shrink-0 text-accent-600" aria-label={d.minor} />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{g.name}</p>
                      <p className="text-xs text-slate-500">{g.notes}</p>
                    </div>
                    <div className="w-24 shrink-0">
                      <div className="h-1 bg-slate-200">
                        <div className={`h-1 ${score >= 90 ? "bg-brand-600" : "bg-accent-400"}`} style={{ width: `${score}%` }} />
                      </div>
                      <p className="mt-1 text-right font-mono text-xs text-slate-500">{score}%</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-slate-500">{d.inspectedBy}</p>
          </section>

          {/* Documents */}
          <section className="card p-5">
            <h2 className="text-xl">{d.documents}</h2>
            <div className="mt-4 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
              {d.docs.map((doc) => (
                <div key={doc} className="flex items-center gap-2 bg-slate-50 px-3 py-3 text-sm">
                  <FileCheck2 className="size-4 shrink-0 text-brand-600" aria-hidden /> {doc}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky purchase panel */}
        <aside id="buy" className="scroll-mt-16 space-y-4 lg:sticky lg:top-16 lg:h-fit">
          <div className="card border-t-4 border-t-accent-400 p-5">
            <p className="flex min-w-0 items-center gap-2 text-sm text-slate-500"><Plate>{v.stockNo}</Plate> <span className="truncate">{v.variant}</span></p>
            <h1 className="mt-2 text-3xl font-light">{title}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <MapPin className="size-4" aria-hidden /> {fmt(d.branch, { branch })}
            </p>
            <p className="mt-4 whitespace-nowrap text-3xl font-semibold">{money(t.currency, v.price)}</p>
            <p className="text-xs text-slate-500">{d.negotiable}</p>
            <div className="mt-5">
              <ActionsPanel title={title} reserved={v.status === "Reserved"} t={t.actions} />
            </div>
          </div>
          <FinanceCalculator price={v.price} t={t.calc} currency={t.currency} />
          <div className="card flex gap-3 p-4 text-sm text-slate-600">
            <ShieldCheck className="size-5 shrink-0 text-brand-600" aria-hidden />
            {d.warranty}
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-normal">{d.similar}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <VehicleCard key={s.id} v={s} lang={lang} t={cardText(t)} />)}
          </div>
        </section>
      )}
    </div>
  );
}
