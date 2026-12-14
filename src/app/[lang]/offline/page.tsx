import Link from "next/link";
import { WifiOff } from "lucide-react";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";

export default async function OfflinePage() {
  const { lang, t } = await getDictionary();
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <WifiOff className="mx-auto size-10 text-slate-400" aria-hidden />
      <h1 className="mt-4 text-3xl font-light">{t.offline.title}</h1>
      <p className="mt-2 text-slate-600">{t.offline.text}</p>
      <Link href={href(lang, "/vehicles")} className="btn-primary mt-6">{t.offline.cta}</Link>
    </div>
  );
}
