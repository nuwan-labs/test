"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Calculator, Check, Globe, Heart, Home, Search, ShieldCheck, Tag, User } from "lucide-react";
import { Logo, Mark } from "./brand-mark";
import { brand } from "@/lib/brand";
import { LOCALE_COOKIE, href, localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export { Logo } from "./brand-mark";

/** Same page in another language: swap the first path segment and remember the choice for a year. */
export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const path = usePathname();
  const rest = path.replace(/^\/[^/]+/, "") || "/";
  return (
    <details className="group relative">
      <summary
        className="flex h-12 cursor-pointer list-none items-center gap-2 px-3 text-sm text-slate-200 hover:bg-white/10 group-open:bg-white/10 [&::-webkit-details-marker]:hidden"
        aria-label={label}
      >
        <Globe className="size-5" aria-hidden />
        <span>{localeNames[lang].short}</span>
      </summary>
      <ul className="absolute right-0 z-50 w-52 border-t-4 border-accent-400 bg-sheet py-1 text-ink shadow-lg">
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
              className="flex min-h-10 items-center justify-between px-4 py-2 text-sm hover:bg-slate-100"
            >
              <span>
                {localeNames[l].native}
                {l !== "en" && <span className="ml-1.5 text-xs text-slate-500" lang="en">{localeNames[l].english}</span>}
              </span>
              {l === lang && <Check className="size-4 text-brand-600" aria-hidden />}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Carbon UI shell header: 48px, Tea 100, Marigold underline for the current section. */
export function SiteHeader({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const path = usePathname();
  const nav = [
    { href: href(lang, "/vehicles"), label: t.buy },
    { href: href(lang, "/sell"), label: t.sell },
    { href: href(lang, "/finance"), label: t.finance },
    { href: href(lang, "/architecture"), label: t.blueprint },
  ];
  const icon = "grid size-12 place-items-center text-slate-200 hover:bg-white/10";
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-950 text-white">
      <div className="mx-auto flex h-12 max-w-7xl items-stretch">
        <Link href={href(lang, "/")} aria-label={t.homeAria} className="flex items-center px-4 hover:bg-white/10">
          <Logo dark />
        </Link>
        <nav className="hidden items-stretch border-l border-white/10 md:flex" aria-label={t.mainAria}>
          {nav.map((n) => {
            const active = path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center whitespace-nowrap px-4 text-sm ${
                  active
                    ? "bg-white/10 text-white shadow-[inset_0_-3px_0_var(--color-accent-400)]"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-stretch">
          <Link href="/admin" className="hidden items-center gap-2 px-4 text-xs text-slate-300 hover:bg-white/10 hover:text-white xl:flex">
            <ShieldCheck className="size-4" aria-hidden /> {t.staffPortal}
          </Link>
          <LanguageSwitcher lang={lang} label={t.language} />
          <Link href={href(lang, "/account")} className={`${icon} max-md:hidden`} aria-label={t.saved}>
            <Heart className="size-5" aria-hidden />
          </Link>
          <Link
            href={href(lang, "/login")}
            className="hidden items-center gap-6 whitespace-nowrap bg-accent-400 px-4 text-sm text-brand-950 hover:bg-accent-300 md:flex"
          >
            {t.signIn} <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href={href(lang, "/login")} className={`${icon} md:hidden`} aria-label={t.account}>
            <User className="size-5" aria-hidden />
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
    <nav aria-label={t.appAria} className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-950 md:hidden">
      <ul className="grid grid-cols-5">
        {tabs.map((tab) => {
          const active = tab.href === home ? path === home : path.startsWith(tab.href);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`flex flex-col items-center gap-1 px-0.5 pt-2.5 pb-1 text-center text-[11px] leading-tight ${
                  active ? "bg-white/10 text-white shadow-[inset_0_3px_0_var(--color-accent-400)]" : "text-slate-400"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <tab.icon className={`size-5 ${active ? "text-accent-400" : ""}`} aria-hidden />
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
    <footer className="mt-16 bg-brand-950 pb-24 text-slate-300 md:pb-0">
      <div className="road-line" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="size-12" />
            <span lang="en" className="text-5xl font-light text-white">{brand.wordmark}</span>
          </div>
          <p className="mt-3 font-mono text-xs text-accent-400">
            <span lang="si">{brand.native.si}</span> · <span lang="ta">{brand.native.ta}</span> · <span lang="en">ratha</span>
          </p>
          <p className="mt-4 max-w-xs text-sm">{t.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 border-b border-white/10 pb-2 font-mono text-xs text-accent-400">{t.buy}</p>
          <ul className="space-y-2">
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/vehicles?c=bike")}>{categories.bike.plural}</Link></li>
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/vehicles?c=three-wheeler")}>{categories["three-wheeler"].plural}</Link></li>
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/vehicles?c=car")}>{categories.car.plural}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 border-b border-white/10 pb-2 font-mono text-xs text-accent-400">{t.company}</p>
          <ul className="space-y-2">
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/sell")}>{t.sellYours}</Link></li>
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/finance")}>{t.leasing}</Link></li>
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/architecture")}>{t.blueprint}</Link></li>
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/brand")}>{t.brand}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 border-b border-white/10 pb-2 font-mono text-xs text-accent-400">{t.trust}</p>
          <ul className="space-y-2">
            <li>{t.privacy}</li>
            <li>{t.cookies}</li>
            <li>{t.vuln}</li>
            <li><Link className="hover:text-white hover:underline" href={href(lang, "/credits")}>{t.credits}</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">{t.disclaimer}</p>
    </footer>
  );
}
