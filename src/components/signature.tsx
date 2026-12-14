// Ratha × Carbon signature elements: number plates, inspection score tiles, overlines and structured-list rows.

/** Stock / registration number shown as a number plate. `rear` = yellow rear plate. */
export function Plate({ children, rear = false, className = "" }: { children: React.ReactNode; rear?: boolean; className?: string }) {
  return (
    <span lang="en" className={`${rear ? "plate-rear" : "plate"} ${className}`}>
      {children}
    </span>
  );
}

/** Inspection score: square tile, Tea when ≥ 90, Marigold when ≥ 80, Lanka red below. */
export function Stamp({ score, label, className = "", style }: { score: number; label: string; className?: string; style?: React.CSSProperties }) {
  const tone =
    score >= 90 ? "bg-brand-600 text-white" : score >= 80 ? "bg-accent-400 text-brand-950" : "bg-stamp text-white";
  return (
    <span className={`stamp ${tone} ${className}`} style={style} aria-label={`${score}/100 ${label}`}>
      <span className="text-xl font-semibold">{score}</span>
      <span className="mt-1 max-w-12 truncate font-mono text-[9px] uppercase">{label}</span>
    </span>
  );
}

/** Section overline: "01 /" + label rule, Plex Mono. */
export function Eyebrow({ n, children }: { n: number; children?: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span>{String(n).padStart(2, "0")} /</span>
      <span className="h-px w-10 bg-accent-400" aria-hidden />
      {children}
    </p>
  );
}

/** Structured-list row: label | value with a hairline rule. */
export function LedgerRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 border-b border-slate-200 py-2.5 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="min-w-0 font-medium text-ink">{value}</dd>
    </div>
  );
}
