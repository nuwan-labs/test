import Link from "next/link";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";

export default async function NotFound() {
  const { lang, t } = await getDictionary();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="font-mono text-sm text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-light">{t.notFound.title}</h1>
      <p className="mt-2 text-slate-600">{t.notFound.text}</p>
      <Link href={href(lang, "/vehicles")} className="btn-primary mt-6">{t.notFound.cta}</Link>
    </div>
  );
}
