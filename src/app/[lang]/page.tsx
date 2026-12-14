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
import { VehiclePhoto } from "@/components/vehicle-photo";
import { VehicleCard } from "@/components/vehicle-card";
import { InstallAppCard } from "@/components/pwa";
import { categories, publicVehicles } from "@/lib/data";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { cardText } from "@/i18n/values";

// Representative photo per category tile (van has no stock yet → illustration).
const categoryPhoto: Record<string, string | undefined> = { bike: "v-3004", "three-wheeler": "v-2001", car: "v-1001" };

export default async function Home() {
  const { lang, t } = await getDictionary();
  const h = t.home;
  const ct = cardText(t);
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
              <BadgeCheck className="size-3.5" aria-hidden /> {h.heroChip}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {h.heroTitle}
            </h1>
            <p className="mt-4 max-w-lg text-lg text-brand-100">
              {h.heroText}
            </p>
            <form action={href(lang, "/vehicles")} className="mt-8 flex max-w-xl gap-2 rounded-2xl bg-white p-2 shadow-xl">
              <label htmlFor="q" className="sr-only">{h.searchLabel}</label>
              <div className="flex flex-1 items-center gap-2 px-2">
                <Search className="size-5 text-slate-400" aria-hidden />
                <input
                  id="q"
                  name="q"
                  placeholder={h.searchPlaceholder}
                  className="w-full bg-transparent py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button className="btn-primary">{h.search}</button>
            </form>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-brand-100">
              <span><b className="text-white">1,240+</b> {h.statSold}</span>
              <span><b className="text-white">4.8★</b> {h.statRating}</span>
              <span><b className="text-white">5</b> {h.statBranches}</span>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -inset-6 rounded-[2rem] bg-white/10 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <VehiclePhoto id="v-1004" category="car" color="#ecebe6" alt="" preload sizes="(min-width: 768px) 40vw, 1px" className="col-span-2 aspect-[16/9] rounded-2xl shadow-2xl" />
              <VehiclePhoto id="v-2004" category="three-wheeler" color="#1f6b46" alt="" sizes="(min-width: 768px) 20vw, 1px" className="aspect-[16/9] rounded-2xl shadow-2xl" />
              <VehiclePhoto id="v-3002" category="bike" color="#b3262e" alt="" sizes="(min-width: 768px) 20vw, 1px" className="aspect-[16/9] rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">{h.shopByType}</h2>
          <Link href={href(lang, "/vehicles")} className="text-sm font-semibold text-brand-600">{h.viewAll}</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={c.enabled ? href(lang, `/vehicles?c=${c.id}`) : "/admin/vehicle-types"}
              className={`card group overflow-hidden ${c.enabled ? "hover:shadow-lg" : "opacity-70"}`}
            >
              <VehiclePhoto id={categoryPhoto[c.id]} category={c.id} color="#9aa3ad" alt="" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[16/9] w-full" />
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <p className="font-semibold">{t.values.category[c.id].plural}</p>
                  <p className="text-xs text-slate-500">{t.values.category[c.id].blurb}</p>
                </div>
                {c.enabled ? (
                  <span className="chip shrink-0 bg-brand-50 text-brand-700">{counts[c.id]}</span>
                ) : (
                  <span className="chip shrink-0 bg-slate-100 text-slate-600">{h.soon}</span>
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
            <h2 className="text-2xl font-bold">{h.featured}</h2>
            <p className="text-sm text-slate-500">{h.featuredSub}</p>
          </div>
          <Link href={href(lang, "/vehicles")} className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 sm:flex">
            {h.browse} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => (
            <VehicleCard key={v.id} v={v} lang={lang} t={ct} />
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-2xl font-bold">{h.why}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[ClipboardCheck, FileCheck2, Banknote, RefreshCcw].map((icon, i) => ({ icon, ...h.props[i] })).map((f) => (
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
        <div className="card flex min-w-0 flex-col justify-between gap-6 bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white sm:p-8 lg:col-span-2">
          <div>
            <h2 className="text-2xl font-bold">{h.sellTitle}</h2>
            <p className="mt-2 max-w-lg text-slate-300">
              {h.sellText}
            </p>
          </div>
          <Link href={href(lang, "/sell")} className="btn w-fit bg-accent-400 text-slate-900 hover:bg-accent-500">
            {h.sellCta} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <InstallAppCard t={t.pwa} />
          <div className="card flex items-start gap-3 p-4 text-sm text-slate-600">
            <ShieldCheck className="size-5 shrink-0 text-emerald-600" aria-hidden />
            {h.privacy}
          </div>
        </div>
      </section>
    </>
  );
}
