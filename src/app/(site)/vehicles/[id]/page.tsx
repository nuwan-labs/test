import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BadgeCheck, CheckCircle2, ChevronLeft, CircleAlert, FileCheck2, MapPin, ShieldCheck } from "lucide-react";
import { VehicleArt } from "@/components/vehicle-art";
import { VehicleCard } from "@/components/vehicle-card";
import { FinanceCalculator } from "@/components/finance-calculator";
import { ActionsPanel } from "./actions-panel";
import { formatKm, formatLKR, getVehicle, publicVehicles, vehicleTitle } from "@/lib/data";

export function generateStaticParams() {
  return publicVehicles.map((v) => ({ id: v.id }));
}

export async function generateMetadata({ params }: PageProps<"/vehicles/[id]">): Promise<Metadata> {
  const v = getVehicle((await params).id);
  return { title: v ? `${vehicleTitle(v)} ${v.variant}` : "Vehicle not found" };
}

const inspectionGroups = [
  { name: "Engine & transmission", score: 96, notes: "No leaks, smooth idle, clutch/gearbox OK" },
  { name: "Body & chassis", score: 88, notes: "Minor scuff rear bumper — refinished" },
  { name: "Electrical & lights", score: 100, notes: "All lights, horn, indicators working" },
  { name: "Brakes & suspension", score: 92, notes: "Pads 70%, no knocks on road test" },
  { name: "Tyres", score: 85, notes: "Front 6 mm, rear 5 mm tread" },
  { name: "Interior & AC", score: 90, notes: "Cleaned & sanitized, AC 6°C vent temp" },
];

export default async function VehiclePage({ params }: PageProps<"/vehicles/[id]">) {
  const { id } = await params;
  const v = getVehicle(id);
  if (!v || !["Listed", "Reserved"].includes(v.status)) notFound();
  const similar = publicVehicles.filter((x) => x.category === v.category && x.id !== v.id).slice(0, 3);

  const specs: [string, string][] = [
    ["Year", String(v.year)],
    ["Mileage", formatKm(v.mileage)],
    ["Fuel", v.fuel],
    ["Transmission", v.transmission],
    ["Engine", v.engineCc ? `${v.engineCc} cc` : "Electric motor"],
    ["Colour", v.color],
    ["Owners", String(v.owners)],
    ["Registration", v.regNo],
    ...Object.entries(v.attributes),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Link href="/vehicles" className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900">
        <ChevronLeft className="size-4" aria-hidden /> Back to results
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Gallery */}
          <div className="card overflow-hidden">
            <VehicleArt category={v.category} color={v.colorHex} className="aspect-[16/9] w-full" label={`${vehicleTitle(v)} main photo`} />
            <div className="grid grid-cols-5 gap-2 p-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className={`overflow-hidden rounded-lg ${i === 0 ? "ring-2 ring-brand-600" : "opacity-70"}`}>
                  <VehicleArt category={v.category} color={v.colorHex} className="aspect-[4/3] w-full" label={`Photo ${i + 1}`} />
                </div>
              ))}
            </div>
            <p className="border-t border-slate-100 px-4 py-2 text-xs text-slate-500">
              32 photos · 360° walk-around · engine-start video (production)
            </p>
          </div>

          {/* Mobile price summary (purchase panel sits below content on small screens) */}
          <div className="card flex items-center justify-between gap-3 p-4 lg:hidden">
            <div>
              <p className="text-xs text-slate-500">{v.stockNo} · {v.location}</p>
              <p className="font-semibold">{vehicleTitle(v)}</p>
              <p className="text-xl font-bold">{formatLKR(v.price)}</p>
            </div>
            <a href="#buy" className="btn-primary shrink-0">Test drive / reserve</a>
          </div>

          {/* Specs */}
          <section className="card p-5">
            <h2 className="font-semibold">Specifications</h2>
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
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Inspection report</h2>
              <span className="chip bg-emerald-50 text-emerald-700">
                <BadgeCheck className="size-3.5" aria-hidden /> {v.inspectionScore}/100 · 150 points
              </span>
            </div>
            <ul className="mt-4 divide-y divide-slate-100">
              {inspectionGroups.map((g) => (
                <li key={g.name} className="flex items-center gap-4 py-3">
                  {g.score >= 90 ? (
                    <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-label="Good" />
                  ) : (
                    <CircleAlert className="size-5 shrink-0 text-amber-500" aria-label="Minor issue" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{g.name}</p>
                    <p className="text-xs text-slate-500">{g.notes}</p>
                  </div>
                  <div className="w-24">
                    <div className="h-1.5 rounded-full bg-slate-100">
                      <div className="h-1.5 rounded-full bg-brand-600" style={{ width: `${g.score}%` }} />
                    </div>
                    <p className="mt-1 text-right text-xs text-slate-500">{g.score}%</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">Inspected by certified technician · signed PDF report available on request.</p>
          </section>

          {/* Documents */}
          <section className="card p-5">
            <h2 className="font-semibold">Documents verified</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {["Certificate of Registration (CR)", "Revenue licence — valid", "Insurance — valid", "No finance / leasing outstanding", "Chassis & engine no. match", "Emission test — passed"].map((d) => (
                <div key={d} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm">
                  <FileCheck2 className="size-4 text-emerald-600" aria-hidden /> {d}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky purchase panel */}
        <aside id="buy" className="scroll-mt-20 space-y-4 lg:sticky lg:top-20 lg:h-fit">
          <div className="card p-5">
            <p className="text-sm text-slate-500">{v.stockNo} · {v.variant}</p>
            <h1 className="text-2xl font-bold">{vehicleTitle(v)}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <MapPin className="size-4" aria-hidden /> {v.location} branch
            </p>
            <p className="mt-4 text-3xl font-bold">{formatLKR(v.price)}</p>
            <p className="text-xs text-slate-500">Negotiable · trade-in accepted</p>
            <div className="mt-5">
              <ActionsPanel title={vehicleTitle(v)} reserved={v.status === "Reserved"} />
            </div>
          </div>
          <FinanceCalculator price={v.price} />
          <div className="card flex gap-3 p-4 text-sm text-slate-600">
            <ShieldCheck className="size-5 shrink-0 text-emerald-600" aria-hidden />
            7-day exchange · 3-month engine &amp; gearbox warranty · free first service.
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold">Similar vehicles</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <VehicleCard key={s.id} v={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
