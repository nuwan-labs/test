"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Car, Heart, Home, Search, ShieldCheck, Tag, User } from "lucide-react";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2 font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white">
        <Car className="size-4.5" aria-hidden />
      </span>
      <span className={dark ? "text-white" : "text-slate-900"}>
        Auto<span className="text-brand-600">Nest</span>
      </span>
    </span>
  );
}

const nav = [
  { href: "/vehicles", label: "Buy" },
  { href: "/sell", label: "Sell / Trade-in" },
  { href: "/finance", label: "Finance" },
  { href: "/architecture", label: "Blueprint" },
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4">
        <Link href="/" aria-label="AutoNest home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                path.startsWith(n.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/admin" className="btn-ghost hidden text-xs sm:inline-flex">
            <ShieldCheck className="size-4" aria-hidden /> Staff portal
          </Link>
          <Link href="/account" className="btn-ghost hidden p-2.5 md:inline-flex" aria-label="Saved vehicles">
            <Heart className="size-5" />
          </Link>
          <Link href="/login" className="btn-primary hidden md:inline-flex">
            Sign in
          </Link>
          <Link href="/login" className="btn-ghost p-2.5 md:hidden" aria-label="Account">
            <User className="size-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

const tabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/vehicles", label: "Browse", icon: Search },
  { href: "/sell", label: "Sell", icon: Tag },
  { href: "/finance", label: "Finance", icon: Calculator },
  { href: "/account", label: "Account", icon: User },
];

/** App-style bottom navigation shown on phones (and in the installed PWA). */
export function MobileTabBar() {
  const path = usePathname();
  return (
    <nav
      aria-label="App"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map((t) => {
          const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                className={`flex flex-col items-center gap-0.5 pt-2 text-[11px] font-medium ${
                  active ? "text-brand-600" : "text-slate-500"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <t.icon className="size-5" aria-hidden />
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 pb-24 text-slate-400 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-3 text-sm">
            Certified pre-owned bikes, three-wheelers and cars. 5 branches island-wide.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Buy</p>
          <ul className="space-y-1.5">
            <li><Link href="/vehicles?c=bike">Motorbikes</Link></li>
            <li><Link href="/vehicles?c=three-wheeler">Three-wheelers</Link></li>
            <li><Link href="/vehicles?c=car">Cars</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Company</p>
          <ul className="space-y-1.5">
            <li><Link href="/sell">Sell your vehicle</Link></li>
            <li><Link href="/finance">Leasing &amp; finance</Link></li>
            <li><Link href="/architecture">System blueprint</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Trust &amp; privacy</p>
          <ul className="space-y-1.5">
            <li>Privacy notice (PDPA No. 9 of 2022)</li>
            <li>Cookie preferences</li>
            <li>Report a vulnerability</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-slate-800 py-4 text-center text-xs">
        UI prototype — mock data only. © 2026 AutoNest (placeholder brand).
      </p>
    </footer>
  );
}
