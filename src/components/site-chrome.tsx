"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Car, Check, Globe, Heart, Home, Search, ShieldCheck, Tag, User } from "lucide-react";
import { LOCALE_COOKIE, href, localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2 font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white">
        <Car className="size-4.5" aria-hidden />
      </span>
      <span lang="en" className={dark ? "text-white" : "text-slate-900"}>
        Auto<span className="text-brand-600">Nest</span>
      </span>
    </span>
  );
}

/** Same page in another language: swap the first path segment and remember the choice for a year. */
export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const path = usePathname();
  const rest = path.replace(/^\/[^/]+/, "") || "/";
  return (
    <details className="group relative">
      <summary
        className="btn-ghost cursor-pointer list-none gap-1.5 px-2.5 text-sm [&::-webkit-details-marker]:hidden"
        aria-label={label}
      >
        <Globe className="size-4" aria-hidden />
        <span>{localeNames[lang].short}</span>
      </summary>
      <ul className="card absolute right-0 z-50 mt-1 w-44 p-1 shadow-lg">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={href(l, rest)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              onClick={(e) => {
                document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
                e.currentTarget.closest("details")?.removeAttribute("open");
              }}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-slate-50"
            >
              <span>
                {localeNames[l].native}
                {l !== "en" && <span className="ml-1.5 text-xs text-slate-400" lang="en">{localeNames[l].english}</span>}
              </span>
              {l === lang && <Check className="size-4 text-brand-600" aria-hidden />}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function SiteHeader({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const path = usePathname();
  const nav = [
    { href: href(lang, "/vehicles"), label: t.buy },
    { href: href(lang, "/sell"), label: t.sell },
    { href: href(lang, "/finance"), label: t.finance },
    { href: href(lang, "/architecture"), label: t.blueprint },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:gap-6">
        <Link href={href(lang, "/")} aria-label={t.homeAria}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label={t.mainAria}>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${
                path.startsWith(n.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link href="/admin" className="btn-ghost hidden text-xs xl:inline-flex">
            <ShieldCheck className="size-4" aria-hidden /> {t.staffPortal}
          </Link>
          <LanguageSwitcher lang={lang} label={t.language} />
          <Link href={href(lang, "/account")} className="btn-ghost hidden p-2.5 md:inline-flex" aria-label={t.saved}>
            <Heart className="size-5" />
          </Link>
          <Link href={href(lang, "/login")} className="btn-primary hidden whitespace-nowrap md:inline-flex">
            {t.signIn}
          </Link>
          <Link href={href(lang, "/login")} className="btn-ghost p-2.5 md:hidden" aria-label={t.account}>
            <User className="size-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

/** App-style bottom navigation shown on phones (and in the installed PWA). */
export function MobileTabBar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const path = usePathname();
  const home = href(lang, "/");
  const tabs = [
    { href: home, label: t.tabs.home, icon: Home },
    { href: href(lang, "/vehicles"), label: t.tabs.browse, icon: Search },
    { href: href(lang, "/sell"), label: t.tabs.sell, icon: Tag },
    { href: href(lang, "/finance"), label: t.tabs.finance, icon: Calculator },
    { href: href(lang, "/account"), label: t.tabs.account, icon: User },
  ];
  return (
    <nav
      aria-label={t.appAria}
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map((tab) => {
          const active = tab.href === home ? path === home : path.startsWith(tab.href);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`flex flex-col items-center gap-0.5 px-0.5 pt-2 text-center text-[11px] font-medium leading-tight ${
                  active ? "text-brand-600" : "text-slate-500"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <tab.icon className="size-5" aria-hidden />
                <span className="w-full truncate">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SiteFooter({
  lang,
  t,
  categories,
}: {
  lang: Locale;
  t: Dictionary["footer"];
  categories: Dictionary["values"]["category"];
}) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 pb-24 text-slate-400 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-3 text-sm">{t.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">{t.buy}</p>
          <ul className="space-y-1.5">
            <li><Link href={href(lang, "/vehicles?c=bike")}>{categories.bike.plural}</Link></li>
            <li><Link href={href(lang, "/vehicles?c=three-wheeler")}>{categories["three-wheeler"].plural}</Link></li>
            <li><Link href={href(lang, "/vehicles?c=car")}>{categories.car.plural}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">{t.company}</p>
          <ul className="space-y-1.5">
            <li><Link href={href(lang, "/sell")}>{t.sellYours}</Link></li>
            <li><Link href={href(lang, "/finance")}>{t.leasing}</Link></li>
            <li><Link href={href(lang, "/architecture")}>{t.blueprint}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">{t.trust}</p>
          <ul className="space-y-1.5">
            <li>{t.privacy}</li>
            <li>{t.cookies}</li>
            <li>{t.vuln}</li>
            <li><Link href={href(lang, "/credits")}>{t.credits}</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-slate-800 px-4 py-4 text-center text-xs">{t.disclaimer}</p>
    </footer>
  );
}
