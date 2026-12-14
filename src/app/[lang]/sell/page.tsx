import type { Metadata } from "next";
import { SellWizard } from "./wizard";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.sell.metaTitle };
}

export default async function SellPage() {
  const { t } = await getDictionary();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-light">{t.sell.title}</h1>
      <p className="text-sm text-slate-500">{t.sell.subtitle}</p>
      <SellWizard t={t.sell} values={t.values} currency={t.currency} />
    </div>
  );
}
