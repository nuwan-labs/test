"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Fingerprint, KeyRound, Lock, ShieldCheck, Smartphone } from "lucide-react";

export function LoginForm() {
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
            {w === "customer" ? "Customer" : "Staff"}
          </button>
        ))}
      </div>

      {step === "id" ? (
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => { e.preventDefault(); setStep("mfa"); }}
        >
          <h1 className="text-xl font-bold">{who === "customer" ? "Welcome back" : "Staff sign-in"}</h1>
          {who === "customer" ? (
            <label className="block"><span className="label">Mobile number</span>
              <input required className="input" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" />
            </label>
          ) : (
            <>
              <label className="block"><span className="label">Work email</span>
                <input required className="input" type="email" autoComplete="username" placeholder="you@autonest.lk" />
              </label>
              <label className="block"><span className="label">Password</span>
                <input required className="input" type="password" autoComplete="current-password" minLength={12} />
              </label>
            </>
          )}
          <button className="btn-primary w-full">{who === "customer" ? "Send OTP" : "Continue"}</button>
          <div className="relative py-2 text-center text-xs text-slate-400">
            <span className="relative z-10 bg-white px-2">or</span>
            <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
          </div>
          <button type="button" className="btn-secondary w-full" onClick={() => router.push(who === "staff" ? "/admin" : "/account")}>
            <Fingerprint className="size-4" aria-hidden /> Sign in with a passkey
          </button>
          {who === "customer" && (
            <button type="button" className="btn-secondary w-full">
              <span className="font-bold text-[#4285f4]">G</span> Continue with Google
            </button>
          )}
          {who === "staff" && (
            <button type="button" className="btn-secondary w-full">
              <KeyRound className="size-4" aria-hidden /> Company SSO (Microsoft Entra / Google Workspace)
            </button>
          )}
        </form>
      ) : (
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => { e.preventDefault(); router.push(who === "staff" ? "/admin" : "/account"); }}
        >
          <div className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
            {who === "staff" ? <ShieldCheck className="size-6" aria-hidden /> : <Smartphone className="size-6" aria-hidden />}
          </div>
          <h1 className="text-xl font-bold">{who === "staff" ? "Two-factor verification" : "Enter the 6-digit code"}</h1>
          <p className="text-sm text-slate-600">
            {who === "staff"
              ? "Open your authenticator app. Staff accounts require MFA — enforced by policy."
              : "We sent a code by SMS. It expires in 5 minutes."}
          </p>
          <input
            className="input text-center font-mono text-2xl tracking-[0.5em]"
            inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="\d{6}" required
            value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} aria-label="One-time code"
          />
          <button className="btn-primary w-full">Verify &amp; sign in</button>
          {who === "staff" && (
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" className="accent-brand-600" /> Trust this device for 12 hours (managed devices only)
            </label>
          )}
          <button type="button" className="btn-ghost w-full text-xs" onClick={() => setStep("id")}>Use another method</button>
        </form>
      )}

      <p className="mt-6 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Rate-limited & bot-protected. Sessions are httpOnly, SameSite cookies; new-device sign-ins are notified.
        Prototype: any input continues.
      </p>
    </div>
  );
}
