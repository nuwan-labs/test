import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  ClipboardCheck,
  FileCheck2,
  RefreshCcw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { VehicleArt } from "@/components/vehicle-art";
import { VehicleCard } from "@/components/vehicle-card";
import { InstallAppCard } from "@/components/pwa";
import { categories, publicVehicles } from "@/lib/data";

export default function Home() {
  const featured = publicVehicles.filter((v) => v.featured).slice(0, 6);
  const counts = Object.fromEntries(
    categories.map((c) => [c.id, publicVehicles.filter((v) => v.category === c.id).length]),
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="chip bg-white/15 text-white">
              <BadgeCheck className="size-3.5" aria-hidden /> 150-point inspected · 7-day exchange
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Pre-owned bikes, three-wheelers &amp; cars you can trust.
            </h1>
            <p className="mt-4 max-w-lg text-lg text-brand-100">
              Every vehicle inspected, documents verified and priced transparently. Lease approval in 24 hours.
            </p>
            <form action="/vehicles" className="mt-8 flex max-w-xl gap-2 rounded-2xl bg-white p-2 shadow-xl">
              <label htmlFor="q" className="sr-only">Search vehicles</label>
              <div className="flex flex-1 items-center gap-2 px-2">
                <Search className="size-5 text-slate-400" aria-hidden />
                <input
                  id="q"
                  name="q"
                  placeholder="Try “Aqua 2017” or “Bajaj RE”"
                  className="w-full bg-transparent py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button className="btn-primary">Search</button>
            </form>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-brand-100">
              <span><b className="text-white">1,240+</b> vehicles sold</span>
              <span><b className="text-white">4.8★</b> Google rating</span>
              <span><b className="text-white">5</b> branches</span>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -inset-6 rounded-[2rem] bg-white/10 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <VehicleArt category="car" color="#e8e6df" className="col-span-2 rounded-2xl shadow-2xl" />
              <VehicleArt category="three-wheeler" color="#1f6b46" className="rounded-2xl shadow-2xl" />
              <VehicleArt category="bike" color="#1d4fb8" className="rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Shop by type</h2>
          <Link href="/vehicles" className="text-sm font-semibold text-brand-600">View all</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={c.enabled ? `/vehicles?c=${c.id}` : "/admin/vehicle-types"}
              className={`card group overflow-hidden ${c.enabled ? "hover:shadow-lg" : "opacity-70"}`}
            >
              <VehicleArt category={c.id} color={c.id === "van" ? "#9aa3ad" : "#2f6bf0"} className="aspect-[16/9] w-full" />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold">{c.plural}</p>
                  <p className="text-xs text-slate-500">{c.blurb}</p>
                </div>
                {c.enabled ? (
                  <span className="chip bg-brand-50 text-brand-700">{counts[c.id]}</span>
                ) : (
                  <span className="chip bg-slate-100 text-slate-600">Soon</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 pb-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Featured this week</h2>
            <p className="text-sm text-slate-500">Hand-picked, certified and ready to drive away.</p>
          </div>
          <Link href="/vehicles" className="hidden items-center gap-1 text-sm font-semibold text-brand-600 sm:flex">
            Browse inventory <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => (
            <VehicleCard key={v.id} v={v} />
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-2xl font-bold">Why buy from AutoNest</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ClipboardCheck, t: "150-point inspection", d: "Engine, chassis, electrics and hybrid battery health — full report on every listing." },
              { icon: FileCheck2, t: "Verified documents", d: "Registration (CR), revenue licence, insurance and ownership history checked before listing." },
              { icon: Banknote, t: "Leasing in 24 h", d: "Compare offers from partner banks & finance companies. Apply once, online." },
              { icon: RefreshCcw, t: "7-day exchange", d: "Not happy? Exchange within 7 days / 500 km. 3-month engine & gearbox warranty." },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl bg-slate-50 p-6">
                <f.icon className="size-7 text-brand-600" aria-hidden />
                <p className="mt-4 font-semibold">{f.t}</p>
                <p className="mt-1 text-sm text-slate-600">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sell CTA + install */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 lg:grid-cols-3">
        <div className="card flex flex-col justify-between gap-6 bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white lg:col-span-2">
          <div>
            <h2 className="text-2xl font-bold">Selling or trading in?</h2>
            <p className="mt-2 max-w-lg text-slate-300">
              Get an instant price range in 2 minutes, book a free inspection, and get paid the same day.
            </p>
          </div>
          <Link href="/sell" className="btn w-fit bg-accent-400 text-slate-900 hover:bg-accent-500">
            Get my valuation <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          <InstallAppCard />
          <div className="card flex items-start gap-3 p-4 text-sm text-slate-600">
            <ShieldCheck className="size-5 shrink-0 text-emerald-600" aria-hidden />
            Your data is encrypted and never sold. We follow Sri Lanka&apos;s Personal Data Protection Act.
          </div>
        </div>
      </section>
    </>
  );
}
