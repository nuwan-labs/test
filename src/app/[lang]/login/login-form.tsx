"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Fingerprint, KeyRound, Lock, ShieldCheck, Smartphone } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function LoginForm({ lang, t }: { lang: Locale; t: Dictionary["login"] }) {
  const router = useRouter();
  const [who, setWho] = useState<"customer" | "staff">("customer");
  const [step, setStep] = useState<"id" | "mfa">("id");
  const [otp, setOtp] = useState("");

  return (
    <div className="card p-6">
      <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-medium" role="tablist">
        {(["customer", "staff"] as const).map((w) => (
          <button key={w} role="tab" aria-selected={who === w}
            onClick={() => { setWho(w); setStep("id"); }}
            className={`rounded-lg py-2 ${who === w ? "bg-white shadow-sm" : "text-slate-500"}`}>
            {w === "customer" ? t.customer : t.staff}
          </button>
        ))}
      </div>

      {step === "id" ? (
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => { e.preventDefault(); setStep("mfa"); }}
        >
          <h1 className="text-2xl font-light">{who === "customer" ? t.welcome : t.staffTitle}</h1>
          {who === "customer" ? (
            <label className="block"><span className="label">{t.mobile}</span>
              <input required className="input" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" />
            </label>
          ) : (
            <>
              <label className="block"><span className="label">{t.email}</span>
                <input required className="input" type="email" autoComplete="username" placeholder="you@ratha.example" />
              </label>
              <label className="block"><span className="label">{t.password}</span>
                <input required className="input" type="password" autoComplete="current-password" minLength={12} />
              </label>
            </>
          )}
          <button className="btn-primary w-full">{who === "customer" ? t.sendOtp : t.next}</button>
          <div className="relative py-2 text-center text-xs text-slate-400">
            <span className="relative z-10 bg-white px-2">{t.or}</span>
            <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
          </div>
          <button type="button" className="btn-secondary w-full" onClick={() => router.push(who === "staff" ? "/admin" : href(lang, "/account"))}>
            <Fingerprint className="size-4" aria-hidden /> {t.passkey}
          </button>
          {who === "customer" && (
            <button type="button" className="btn-secondary w-full">
              <span className="font-semibold text-[#4285f4]">G</span> {t.google}
            </button>
          )}
          {who === "staff" && (
            <button type="button" className="btn-secondary w-full">
              <KeyRound className="size-4 shrink-0" aria-hidden /> {t.sso}
            </button>
          )}
        </form>
      ) : (
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => { e.preventDefault(); router.push(who === "staff" ? "/admin" : href(lang, "/account")); }}
        >
          <div className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
            {who === "staff" ? <ShieldCheck className="size-6" aria-hidden /> : <Smartphone className="size-6" aria-hidden />}
          </div>
          <h1 className="text-2xl font-light">{who === "staff" ? t.mfaTitle : t.otpTitle}</h1>
          <p className="text-sm text-slate-600">
            {who === "staff" ? t.mfaText : t.otpText}
          </p>
          <input
            className="input text-center font-mono text-2xl tracking-[0.5em]"
            inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="\d{6}" required
            value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} aria-label={t.otpAria}
          />
          <button className="btn-primary w-full">{t.verify}</button>
          {who === "staff" && (
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" className="accent-brand-600" /> {t.trust}
            </label>
          )}
          <button type="button" className="btn-ghost w-full text-xs" onClick={() => setStep("id")}>{t.another}</button>
        </form>
      )}

      <p className="mt-6 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        {t.footer}
      </p>
    </div>
  );
}
