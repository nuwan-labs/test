import type { Metadata } from "next";
import { SellWizard } from "./wizard";

export const metadata: Metadata = { title: "Sell or trade in" };

export default function SellPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">Sell or trade in your vehicle</h1>
      <p className="text-sm text-slate-500">Instant price range · free inspection · same-day payment to your bank.</p>
      <SellWizard />
    </div>
  );
}
