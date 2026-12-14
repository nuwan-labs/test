import { Suspense } from "react";
import type { Metadata } from "next";
import { Browser } from "./browser";
import { publicVehicles } from "@/lib/data";

export const metadata: Metadata = { title: "Browse vehicles" };

export default function VehiclesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold">Browse vehicles</h1>
      <p className="text-sm text-slate-500">
        Inspected, documented and ready for test drive at any branch.
      </p>
      <Suspense fallback={<div className="mt-6 h-96 animate-pulse rounded-2xl bg-slate-200" />}>
        <Browser all={publicVehicles} />
      </Suspense>
    </div>
  );
}
