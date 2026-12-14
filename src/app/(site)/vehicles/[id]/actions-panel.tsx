"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, Heart, MessageCircle, Phone, Share2, Wallet } from "lucide-react";

export function ActionsPanel({ title, reserved }: { title: string; reserved: boolean }) {
  const [mode, setMode] = useState<"idle" | "testdrive" | "reserve" | "done">("idle");
  const [fav, setFav] = useState(false);

  if (mode === "done") {
    return (
      <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
        <CheckCircle2 className="mb-2 size-6" aria-hidden />
        Request received. A sales advisor will confirm by SMS within 30 minutes (business hours).
        <button className="mt-3 block font-semibold underline" onClick={() => setMode("idle")}>Back</button>
      </div>
    );
  }

  if (mode === "testdrive" || mode === "reserve") {
    return (
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          setMode("done");
        }}
      >
        <p className="font-semibold">{mode === "testdrive" ? "Book a test drive" : "Reserve with Rs 25,000 deposit"}</p>
        <label className="block"><span className="label">Full name</span><input required className="input" autoComplete="name" /></label>
        <label className="block"><span className="label">Mobile</span><input required className="input" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" pattern="^\+?[0-9 ]{9,15}$" /></label>
        {mode === "testdrive" ? (
          <div className="grid grid-cols-2 gap-2">
            <label><span className="label">Date</span><input required type="date" className="input" /></label>
            <label><span className="label">Time</span>
              <select className="input"><option>09:30</option><option>11:00</option><option>14:00</option><option>16:00</option></select>
            </label>
          </div>
        ) : (
          <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            Fully refundable within 48 h. Paid via PCI-DSS compliant gateway (card / LankaQR) — card data never touches our servers.
          </p>
        )}
        <label className="flex items-start gap-2 text-xs text-slate-600">
          <input required type="checkbox" className="mt-0.5 accent-brand-600" />
          I agree to be contacted about {title} and accept the privacy notice.
        </label>
        <div className="flex gap-2">
          <button type="button" className="btn-secondary flex-1" onClick={() => setMode("idle")}>Cancel</button>
          <button className="btn-primary flex-1">{mode === "testdrive" ? "Request slot" : "Pay deposit"}</button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-2">
      <button className="btn-primary w-full" onClick={() => setMode("testdrive")}>
        <CalendarCheck className="size-4" aria-hidden /> Book test drive
      </button>
      <button className="btn-secondary w-full" disabled={reserved} onClick={() => setMode("reserve")}>
        <Wallet className="size-4" aria-hidden /> {reserved ? "Already reserved — join waitlist" : "Reserve online"}
      </button>
      <div className="grid grid-cols-4 gap-2 pt-1">
        <a className="btn-ghost flex-col gap-1 px-0 text-xs" href="#" aria-label="WhatsApp"><MessageCircle className="size-5 text-emerald-600" />Chat</a>
        <a className="btn-ghost flex-col gap-1 px-0 text-xs" href="#" aria-label="Call"><Phone className="size-5" />Call</a>
        <button className="btn-ghost flex-col gap-1 px-0 text-xs" onClick={() => setFav(!fav)} aria-pressed={fav}>
          <Heart className={`size-5 ${fav ? "fill-rose-500 text-rose-500" : ""}`} />Save
        </button>
        <button className="btn-ghost flex-col gap-1 px-0 text-xs" onClick={() => navigator.share?.({ title, url: location.href }).catch(() => {})}>
          <Share2 className="size-5" />Share
        </button>
      </div>
    </div>
  );
}
