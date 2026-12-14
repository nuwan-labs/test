import type { Metadata } from "next";
import Link from "next/link";
import { Bell, CalendarCheck, Download, FileText, Heart, KeyRound, Trash2 } from "lucide-react";
import { VehicleCard } from "@/components/vehicle-card";
import { InstallAppCard } from "@/components/pwa";
import { publicVehicles } from "@/lib/data";
import { fmt, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { cardText } from "@/i18n/values";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.account.metaTitle };
}

const leaseState = ["done", "done", "current", "todo", "todo"];

export default async function AccountPage() {
  const { lang, t: all } = await getDictionary();
  const t = all.account;
  const saved = publicVehicles.slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center gap-4">
        <div className="grid size-14 place-items-center rounded-full bg-brand-600 text-xl font-semibold text-white">KP</div>
        <div className="mr-auto">
          <h1 className="text-3xl font-light">{fmt(t.hi, { name: "Kasun" })}</h1>
          <p className="text-sm text-slate-500">+94 77 ••• 4412 · {t.verified}</p>
        </div>
        <Link href={href(lang, "/vehicles")} className="btn-secondary">{t.browse}</Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[Heart, Bell, CalendarCheck, FileText].map((i, n) => ({ i, ...t.stats[n] })).map((s) => (
          <div key={s.t} className="card flex items-center gap-3 p-4">
            <s.i className="size-5 text-brand-600" aria-hidden />
            <div><p className="text-xs text-slate-500">{s.t}</p><p className="font-semibold">{s.v}</p></div>
          </div>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t.saved}</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((v) => <VehicleCard key={v.id} v={v} lang={lang} t={cardText(all)} />)}
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="font-semibold">{fmt(t.lease, { id: "LA-3381" })}</h2>
          <ol className="mt-4 space-y-3 text-sm">
            {t.leaseSteps.map((label, n) => [label, leaseState[n]]).map(([label, s]) => (
              <li key={label} className="flex items-center gap-3">
                <span className={`size-3 shrink-0 rounded-full ${s === "done" ? "bg-emerald-500" : s === "current" ? "bg-brand-600 ring-4 ring-brand-100" : "bg-slate-200"}`} />
                <span className={s === "todo" ? "text-slate-400" : ""}>{label}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="card p-5">
          <h2 className="font-semibold">{t.privacy}</h2>
          <p className="mt-1 text-sm text-slate-500">{t.rights}</p>
          <div className="mt-4 grid gap-2">
            <button className="btn-secondary justify-start text-left"><Download className="size-4 shrink-0" aria-hidden /> {t.download}</button>
            <button className="btn-secondary justify-start text-left"><Bell className="size-4 shrink-0" aria-hidden /> {t.consent}</button>
            <button className="btn-secondary justify-start text-left"><KeyRound className="size-4 shrink-0" aria-hidden /> {t.passkeys}</button>
            <button className="btn-secondary justify-start text-left text-rose-700"><Trash2 className="size-4 shrink-0" aria-hidden /> {t.delete}</button>
          </div>
        </section>
      </div>
      <div className="mt-6 max-w-xl"><InstallAppCard t={all.pwa} /></div>
    </div>
  );
}
