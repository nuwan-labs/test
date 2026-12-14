import Link from "next/link";
import { ArrowRight, BadgeCheck, Search, ShieldCheck } from "lucide-react";
import { VehiclePhoto } from "@/components/vehicle-photo";
import { VehicleCard } from "@/components/vehicle-card";
import { InstallAppCard } from "@/components/pwa";
import { Eyebrow } from "@/components/signature";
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
  const stats = [
    { n: "1,240+", l: h.statSold },
    { n: "4.8", l: h.statRating },
    { n: "5", l: h.statBranches },
  ];

  return (
    <>
      {/* Leadspace */}
      <section className="bg-brand-950 text-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="min-w-0 px-4 pt-12 pb-10 md:pt-20 md:pb-16 md:pr-10">
            <p className="flex items-center gap-2 font-mono text-xs text-accent-300">
              <BadgeCheck className="size-4" aria-hidden /> {h.heroChip}
            </p>
            <h1
              className={`mt-6 leading-[1.1] font-light text-balance ${
                lang === "en" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl"
              }`}
            >
              {h.heroTitle}
              <span className="block font-semibold text-accent-400">{h.heroAccent}</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-slate-300 sm:text-lg">{h.heroText}</p>
            <form action={href(lang, "/vehicles")} className="mt-8 flex max-w-xl" role="search">
              <label htmlFor="q" className="sr-only">{h.searchLabel}</label>
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-500" aria-hidden />
                <input
                  id="q"
                  name="q"
                  placeholder={h.searchPlaceholder}
                  className="h-12 w-full border-0 border-b border-slate-400 bg-white pr-4 pl-12 text-sm text-ink placeholder:text-slate-400 focus:outline-2 focus:-outline-offset-2 focus:outline-accent-400"
                />
              </div>
              <button className="btn-accent min-w-28 shrink-0">
                {h.search} <ArrowRight className="size-4" aria-hidden />
              </button>
            </form>
            <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-white/15">
              {stats.map((s) => (
                <div key={s.l} className="flex flex-col border-r border-white/15 py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                  <dt className="order-2 text-xs text-slate-400">{s.l}</dt>
                  <dd className="text-2xl font-light text-white">{s.n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative hidden grid-cols-2 grid-rows-[3fr_2fr] gap-px bg-brand-900 md:grid">
            <VehiclePhoto id="v-1004" category="car" color="#ecebe6" alt="" preload sizes="(min-width: 768px) 50vw, 1px" className="col-span-2 h-full min-h-64" />
            <VehiclePhoto id="v-2004" category="three-wheeler" color="#1f6b46" alt="" sizes="(min-width: 768px) 25vw, 1px" className="h-full min-h-40" />
            <VehiclePhoto id="v-3002" category="bike" color="#b3262e" alt="" sizes="(min-width: 768px) 25vw, 1px" className="h-full min-h-40" />
          </div>
        </div>
        <div className="road-line" aria-hidden />
      </section>

      {/* Categories: clickable tiles on a 1px grid */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-12">
        <Eyebrow n={1} />
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <h2 className="text-2xl font-normal sm:text-3xl">{h.shopByType}</h2>
          <Link href={href(lang, "/vehicles")} className="flex shrink-0 items-center gap-2 text-sm text-brand-600 hover:underline">
            {h.viewAll} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={c.enabled ? href(lang, `/vehicles?c=${c.id}`) : "/admin/vehicle-types"}
              className={`group flex min-w-0 flex-col bg-sheet transition-colors hover:bg-slate-100 ${c.enabled ? "" : "text-slate-500"}`}
            >
              <VehiclePhoto
                id={categoryPhoto[c.id]}
                category={c.id}
                color="#9aa3ad"
                alt=""
                sizes="(min-width: 1024px) 25vw, 50vw"
                className={`aspect-[16/9] w-full ${c.enabled ? "" : "opacity-60 grayscale"}`}
              />
              <div className="flex flex-1 flex-col p-4">
                <span className="font-mono text-xs text-slate-500">
                  {c.enabled ? String(counts[c.id]).padStart(2, "0") : h.soon}
                </span>
                <p className="mt-1 text-base sm:text-lg">{t.values.category[c.id].plural}</p>
                <p className="mt-1 text-xs text-slate-500">{t.values.category[c.id].blurb}</p>
                <ArrowRight
                  className={`mt-6 ml-auto size-5 ${c.enabled ? "text-brand-600 transition-transform group-hover:translate-x-1" : "text-slate-300"}`}
                  aria-hidden
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <Eyebrow n={2} />
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <h2 className="text-2xl font-normal sm:text-3xl">{h.featured}</h2>
            <p className="mt-1 text-sm text-slate-500">{h.featuredSub}</p>
          </div>
          <Link href={href(lang, "/vehicles")} className="hidden shrink-0 items-center gap-2 text-sm text-brand-600 hover:underline sm:flex">
            {h.browse} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => (
            <VehicleCard key={v.id} v={v} lang={lang} t={ct} />
          ))}
        </div>
      </section>

      {/* Why: four numbered columns on hairlines */}
      <section className="border-y border-slate-200 bg-sheet py-14">
        <div className="mx-auto max-w-7xl px-4">
          <Eyebrow n={3} />
          <h2 className="mt-3 max-w-2xl text-2xl font-normal sm:text-3xl">{h.why}</h2>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
            {h.props.map((f, i) => (
              <li key={f.t} className="border-t border-slate-200 py-6 sm:pr-6 lg:border-t-0 lg:border-l lg:py-0 lg:pl-6">
                <p className="font-mono text-sm text-accent-600">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-6 text-lg">{f.t}</p>
                <p className="mt-2 text-sm text-slate-600">{f.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sell callout band (Marigold) */}
      <section className="bg-accent-400 text-brand-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 md:grid-cols-[2fr_1fr] md:items-end">
          <div className="min-w-0">
            <Eyebrow n={4} />
            <h2 className="mt-3 text-3xl font-light sm:text-4xl">{h.sellTitle}</h2>
            <p className="mt-3 max-w-xl text-brand-900">{h.sellText}</p>
          </div>
          <Link href={href(lang, "/sell")} className="btn w-full bg-brand-950 text-white hover:bg-brand-900 md:w-auto">
            {h.sellCta} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Install + privacy */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 md:grid-cols-2">
        <div className="min-w-0">
          <InstallAppCard t={t.pwa} />
        </div>
        <div className="card flex min-w-0 items-start gap-3 p-6 text-sm text-slate-600">
          <ShieldCheck className="size-5 shrink-0 text-brand-600" aria-hidden />
          {h.privacy}
        </div>
      </section>
    </>
  );
}
