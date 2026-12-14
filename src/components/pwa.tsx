"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, WifiOff, X } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function subscribeOnline(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

/** Registers the service worker and shows an offline banner. Mounted once in the root layout. */
export function PwaRegister({ offlineText }: { offlineText: string }) {
  const online = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => {});
    }
  }, []);

  if (online) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-2 bg-slate-900 px-4 py-2 text-sm text-white"
    >
      <WifiOff className="size-4 shrink-0" aria-hidden /> {offlineText}
    </div>
  );
}

/** Install CTA: native prompt on Android/Chromium, instructions on iOS Safari. */
export function InstallAppCard({ t }: { t: { title: string; ios: string; other: string; install: string; dismiss: string } }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "other" | "installed">("other");

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone;
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only state once on mount
    setPlatform(standalone ? "installed" : isIos ? "ios" : "other");
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (dismissed || platform === "installed") return null;

  return (
    <div className="card relative flex items-start gap-4 p-4">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
        <Download className="size-5" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-slate-900">{t.title}</p>
        <p className="text-sm text-slate-600">
          {platform === "ios" ? t.ios : t.other}
        </p>
        {deferred && (
          <button
            className="btn-primary mt-3"
            onClick={async () => {
              await deferred.prompt();
              setDeferred(null);
            }}
          >
            {t.install}
          </button>
        )}
      </div>
      <button
        aria-label={t.dismiss}
        className="btn-ghost -m-2 p-2"
        onClick={() => setDismissed(true)}
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
