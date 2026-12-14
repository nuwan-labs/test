import { Suspense } from "react";
import type { Metadata } from "next";
import { Browser } from "./browser";
import { publicVehicles } from "@/lib/data";
import { getDictionary } from "@/i18n/server";
import { cardText } from "@/i18n/values";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.browse.title };
}

export default async function VehiclesPage() {
  const { lang, t } = await getDictionary();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-light">{t.browse.title}</h1>
      <p className="text-sm text-slate-500">{t.browse.subtitle}</p>
      <Suspense fallback={<div className="mt-6 h-96 animate-pulse rounded-2xl bg-slate-200" />}>
        <Browser all={publicVehicles} lang={lang} t={t.browse} card={cardText(t)} />
      </Suspense>
    </div>
  );
}
