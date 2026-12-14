import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BadgeCheck, CheckCircle2, ChevronLeft, CircleAlert, FileCheck2, MapPin, ShieldCheck } from "lucide-react";
import { VehiclePhoto } from "@/components/vehicle-photo";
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
    [d.spec.registration, v.regNo],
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
            <figcaption className="space-y-0.5 border-t border-slate-100 px-4 py-2 text-xs text-slate-500">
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
              <p className="text-xs text-slate-500">{v.stockNo} · {branch}</p>
              <p className="font-semibold">{title}</p>
              <p className="whitespace-nowrap text-xl font-bold">{money(t.currency, v.price)}</p>
            </div>
            <a href="#buy" className="btn-primary max-w-full text-center">{d.testDriveReserve}</a>
          </div>

          {/* Specs */}
          <section className="card p-5">
            <h2 className="font-semibold">{d.specs}</h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {specs.map(([k, val]) => (
                <div key={k}>
                  <dt className="text-xs text-slate-500">{k}</dt>
                  <dd className="text-sm font-medium">{val}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Inspection */}
          <section className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{d.inspection}</h2>
              <span className="chip bg-emerald-50 text-emerald-700">
                <BadgeCheck className="size-3.5" aria-hidden /> {v.inspectionScore}/100 · {d.points}
              </span>
            </div>
            <ul className="mt-4 divide-y divide-slate-100">
              {d.groups.map((g, i) => {
                const score = inspectionScores[i];
                return (
                  <li key={g.name} className="flex items-center gap-4 py-3">
                    {score >= 90 ? (
                      <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-label={d.good} />
                    ) : (
                      <CircleAlert className="size-5 shrink-0 text-amber-500" aria-label={d.minor} />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{g.name}</p>
                      <p className="text-xs text-slate-500">{g.notes}</p>
                    </div>
                    <div className="w-24 shrink-0">
                      <div className="h-1.5 rounded-full bg-slate-100">
                        <div className="h-1.5 rounded-full bg-brand-600" style={{ width: `${score}%` }} />
                      </div>
                      <p className="mt-1 text-right text-xs text-slate-500">{score}%</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-slate-500">{d.inspectedBy}</p>
          </section>

          {/* Documents */}
          <section className="card p-5">
            <h2 className="font-semibold">{d.documents}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.docs.map((doc) => (
                <div key={doc} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm">
                  <FileCheck2 className="size-4 shrink-0 text-emerald-600" aria-hidden /> {doc}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky purchase panel */}
        <aside id="buy" className="scroll-mt-20 space-y-4 lg:sticky lg:top-20 lg:h-fit">
          <div className="card p-5">
            <p className="text-sm text-slate-500">{v.stockNo} · {v.variant}</p>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <MapPin className="size-4" aria-hidden /> {fmt(d.branch, { branch })}
            </p>
            <p className="mt-4 whitespace-nowrap text-3xl font-bold">{money(t.currency, v.price)}</p>
            <p className="text-xs text-slate-500">{d.negotiable}</p>
            <div className="mt-5">
              <ActionsPanel title={title} reserved={v.status === "Reserved"} t={t.actions} />
            </div>
          </div>
          <FinanceCalculator price={v.price} t={t.calc} currency={t.currency} />
          <div className="card flex gap-3 p-4 text-sm text-slate-600">
            <ShieldCheck className="size-5 shrink-0 text-emerald-600" aria-hidden />
            {d.warranty}
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold">{d.similar}</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <VehicleCard key={s.id} v={s} lang={lang} t={cardText(t)} />)}
          </div>
        </section>
      )}
    </div>
  );
}
