const tone: Record<string, string> = {
  Draft: "bg-slate-100 text-slate-700",
  Inspection: "bg-violet-50 text-violet-700",
  Reconditioning: "bg-amber-50 text-amber-800",
  Listed: "bg-emerald-50 text-emerald-700",
  Reserved: "bg-sky-50 text-sky-700",
  Sold: "bg-slate-900 text-white",
};

export function StatusChip({ s }: { s: string }) {
  return <span className={`chip ${tone[s] ?? "bg-slate-100 text-slate-700"}`}>{s}</span>;
}
