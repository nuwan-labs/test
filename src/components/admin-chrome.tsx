"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3, Bell, Boxes, ClipboardList, FileClock, Handshake, Layers, Lock, Menu,
  Search, ShieldCheck, Users, X, ExternalLink,
} from "lucide-react";
import { Logo } from "./brand-mark";
import { branches } from "@/lib/data";

const groups = [
  {
    title: "Operations",
    items: [
      { href: "/admin", label: "Dashboard", icon: BarChart3 },
      { href: "/admin/inventory", label: "Inventory", icon: Boxes },
      { href: "/admin/procurement", label: "Procurement", icon: ClipboardList },
      { href: "/admin/leads", label: "Leads & CRM", icon: Users },
      { href: "/admin/sales", label: "Sales & finance", icon: Handshake },
    ],
  },
  {
    title: "Administration",
    items: [
      { href: "/admin/vehicle-types", label: "Vehicle types", icon: Layers },
      { href: "/admin/users", label: "Users & roles", icon: ShieldCheck },
      { href: "/admin/audit", label: "Audit log", icon: FileClock },
      { href: "/admin/security", label: "Security center", icon: Lock },
    ],
  },
];

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <nav className="space-y-6" aria-label="Admin">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="px-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent-400/80">{g.title}</p>
          <ul className="mt-2 space-y-0.5">
            {g.items.map((i) => {
              const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
              return (
                <li key={i.href}>
                  <Link
                    href={i.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                      active ? "bg-accent-400 text-brand-950" : "text-brand-100/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <i.icon className="size-4.5" aria-hidden />
                    {i.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-brand-950 p-4 lg:flex">
        <Link href="/admin" className="flex items-end gap-2 px-2 py-1"><Logo dark /><span className="mb-0.5 font-mono text-[10px] uppercase tracking-widest text-accent-400">staff</span></Link>
        <div className="mt-8 flex-1 overflow-y-auto"><Nav /></div>
        <Link href="/en" className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-brand-100/60 hover:text-white">
          <ExternalLink className="size-4" aria-hidden /> View public site
        </Link>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button className="absolute inset-0 bg-slate-900/50" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-brand-950 p-4">
            <div className="flex items-center justify-between">
              <Logo dark />
              <button className="p-2 text-slate-400" onClick={() => setOpen(false)} aria-label="Close"><X className="size-5" /></button>
            </div>
            <div className="mt-8"><Nav onNavigate={() => setOpen(false)} /></div>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-paper/90 px-4 backdrop-blur">
          <button className="btn-ghost p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="size-5" /></button>
          <div className="hidden max-w-md flex-1 items-center gap-2 rounded-full border border-slate-200 bg-sheet px-4 py-2 md:flex">
            <Search className="size-4 text-slate-400" aria-hidden />
            <input className="w-full bg-transparent text-sm focus:outline-none" placeholder="Search stock no., reg no., customer, invoice…" aria-label="Global search" />
            <kbd className="rounded border border-slate-300 px-1.5 text-[10px] text-slate-500">⌘K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="sr-only" htmlFor="branch">Branch</label>
            <select id="branch" className="input w-auto py-1.5 text-xs">
              <option>All branches</option>
              {branches.map((b) => <option key={b}>{b}</option>)}
            </select>
            <button className="btn-ghost relative p-2" aria-label="Notifications (3)">
              <Bell className="size-5" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-rose-500" />
            </button>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-xs font-semibold text-white">PJ</span>
              <div className="hidden text-xs leading-tight sm:block">
                <p className="font-semibold">Pawan J.</p>
                <p className="text-slate-500">Super Admin · MFA ✓</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end gap-3">
      <div className="mr-auto">
        <h1 className="text-3xl font-light">{title}</h1>
        {sub && <p className="text-sm text-slate-500">{sub}</p>}
      </div>
      {children}
    </div>
  );
}
