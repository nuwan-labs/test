import Link from "next/link";
import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <WifiOff className="mx-auto size-10 text-slate-400" aria-hidden />
      <h1 className="mt-4 text-2xl font-bold">You&apos;re offline</h1>
      <p className="mt-2 text-slate-600">Recently viewed vehicles are still available. We&apos;ll reconnect automatically.</p>
      <Link href="/vehicles" className="btn-primary mt-6">Open saved listings</Link>
    </div>
  );
}
